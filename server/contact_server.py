"""Lightweight HTTP contact endpoint relaying portfolio inquiries over Gmail SMTP."""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass
from datetime import datetime, timezone
from email.message import EmailMessage
from email.utils import formataddr
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import smtplib
import ssl
import threading
import time
from typing import Any

EMAIL_RE = re.compile(r"^[^@\s<>()\[\]\\,;:\"]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$")
MAX_BODY_BYTES = 32 * 1024


def load_env_file(path: Path) -> None:
    """Populate missing environment variables from a simple KEY=VALUE file."""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


@dataclass(frozen=True)
class MailerConfig:
    host: str
    port: int
    smtp_host: str
    smtp_port: int
    smtp_user: str
    smtp_pass: str
    mail_to: str
    submissions_log: Path
    rate_limit_max: int
    rate_limit_window_sec: int

    @classmethod
    def from_env(cls) -> "MailerConfig":
        return cls(
            host=os.environ.get("BIND_HOST", "127.0.0.1"),
            port=int(os.environ.get("PORT", "8787")),
            smtp_host=os.environ.get("SMTP_HOST", "smtp.gmail.com"),
            smtp_port=int(os.environ.get("SMTP_PORT", "587")),
            smtp_user=os.environ.get("SMTP_USER", "").strip(),
            smtp_pass=os.environ.get("SMTP_PASS", "").strip().replace(" ", ""),
            mail_to=os.environ.get("MAIL_TO", "alberdjuniawanpasunda@gmail.com").strip(),
            submissions_log=Path(
                os.environ.get("SUBMISSIONS_LOG", "/var/lib/porto-contact/submissions.jsonl")
            ),
            rate_limit_max=int(os.environ.get("RATE_LIMIT_MAX", "5")),
            rate_limit_window_sec=int(os.environ.get("RATE_LIMIT_WINDOW_SEC", "600")),
        )

    @property
    def smtp_ready(self) -> bool:
        return bool(self.smtp_user and self.smtp_pass and self.mail_to)


class SlidingRateLimiter:
    """Thread-safe per-IP sliding window rate limiter."""

    def __init__(self, limit: int, window_sec: int) -> None:
        self.limit = limit
        self.window_sec = window_sec
        self._hits: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def allow(self, key: str) -> bool:
        now = time.monotonic()
        cutoff = now - self.window_sec
        with self._lock:
            bucket = self._hits.setdefault(key, deque())
            while bucket and bucket[0] < cutoff:
                bucket.popleft()
            if len(bucket) >= self.limit:
                return False
            bucket.append(now)
            return True


def _clean_single_line(raw: Any, max_len: int) -> str:
    if not isinstance(raw, str):
        return ""
    return re.sub(r"[\r\n]+", " ", raw).strip()[:max_len]


def validate_payload(data: Any) -> tuple[dict[str, str] | None, str | None, bool]:
    """Validate incoming JSON body; returns (payload, error_message, is_spam_honeypot)."""
    if not isinstance(data, dict):
        return None, "Request body must be a JSON object.", False

    # Hidden honeypot traps automated form bots without bothering humans.
    if isinstance(data.get("website"), str) and data["website"].strip():
        return None, None, True

    name = _clean_single_line(data.get("name"), 120)
    email = _clean_single_line(data.get("email"), 160)
    subject = _clean_single_line(data.get("subject"), 200)
    raw_message = data.get("message")
    message = raw_message.strip() if isinstance(raw_message, str) else ""

    if len(name) < 2:
        return None, "Please enter your name.", False
    if not EMAIL_RE.match(email):
        return None, "Please enter a valid email address.", False
    if len(message) < 5 or len(message) > 4000:
        return None, "Message must be between 5 and 4000 characters.", False

    return {
        "name": name,
        "email": email,
        "subject": subject or f"Portfolio inquiry from {name}",
        "message": message,
    }, None, False


def build_email_message(cfg: MailerConfig, payload: dict[str, str]) -> EmailMessage:
    """Create a plain-text MIME email with verified Reply-To header."""
    msg = EmailMessage()
    msg["From"] = formataddr(("Portfolio Contact", cfg.smtp_user))
    msg["To"] = cfg.mail_to
    msg["Reply-To"] = formataddr((payload["name"], payload["email"]))
    msg["Subject"] = f"[Portfolio] {payload['subject']}"

    sent_at = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
    body = (
        f"New message from alberdjuniawan.bccdev.id\n"
        f"{'-' * 44}\n"
        f"Name    : {payload['name']}\n"
        f"Email   : {payload['email']}\n"
        f"Subject : {payload['subject']}\n"
        f"Sent at : {sent_at}\n"
        f"{'-' * 44}\n\n"
        f"{payload['message']}\n"
    )
    msg.set_content(body)
    return msg


def send_via_smtp(cfg: MailerConfig, msg: EmailMessage) -> None:
    """Deliver email message through STARTTLS (587) or implicit SSL (465)."""
    tls_ctx = ssl.create_default_context()
    if cfg.smtp_port == 465:
        with smtplib.SMTP_SSL(cfg.smtp_host, cfg.smtp_port, timeout=12, context=tls_ctx) as smtp:
            smtp.login(cfg.smtp_user, cfg.smtp_pass)
            smtp.send_message(msg)
        return

    with smtplib.SMTP(cfg.smtp_host, cfg.smtp_port, timeout=12) as smtp:
        smtp.ehlo()
        smtp.starttls(context=tls_ctx)
        smtp.ehlo()
        smtp.login(cfg.smtp_user, cfg.smtp_pass)
        smtp.send_message(msg)


def create_handler(cfg: MailerConfig, limiter: SlidingRateLimiter):
    log_lock = threading.Lock()

    def record_submission(payload: dict[str, str], client_ip: str, delivered: bool, detail: str = "") -> None:
        entry = {
            "ts": datetime.now(timezone.utc).isoformat(),
            "ip": client_ip,
            "delivered": delivered,
            "detail": detail,
            **payload,
        }
        try:
            with log_lock:
                cfg.submissions_log.parent.mkdir(parents=True, exist_ok=True)
                with cfg.submissions_log.open("a", encoding="utf-8") as fh:
                    fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
        except OSError:
            pass

    class ContactHandler(BaseHTTPRequestHandler):
        server_version = "PortoContact/1.0"

        def log_message(self, format: str, *args: Any) -> None:
            return

        def _client_ip(self) -> str:
            forwarded = self.headers.get("X-Real-IP") or self.headers.get("X-Forwarded-For", "")
            return forwarded.split(",")[0].strip() or self.client_address[0]

        def _send_json(self, status: int, body: dict[str, Any]) -> None:
            encoded = json.dumps(body).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(encoded)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(encoded)

        def do_GET(self) -> None:
            if self.path.rstrip("/") == "/api/health":
                self._send_json(HTTPStatus.OK, {"ok": True, "smtpConfigured": cfg.smtp_ready})
                return
            self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "message": "Not found."})

        def do_POST(self) -> None:
            if self.path.rstrip("/") != "/api/contact":
                self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "message": "Not found."})
                return

            client_ip = self._client_ip()
            if not limiter.allow(client_ip):
                self._send_json(
                    HTTPStatus.TOO_MANY_REQUESTS,
                    {"ok": False, "message": "Too many messages sent recently. Please try again later."},
                )
                return

            try:
                content_len = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": "Invalid Content-Length."})
                return

            if content_len <= 0 or content_len > MAX_BODY_BYTES:
                self._send_json(
                    HTTPStatus.REQUEST_ENTITY_TOO_LARGE,
                    {"ok": False, "message": "Request payload too large."},
                )
                return

            try:
                raw_data = self.rfile.read(content_len)
                parsed = json.loads(raw_data.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError):
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": "Invalid JSON payload."})
                return

            payload, error_msg, is_spam = validate_payload(parsed)
            if is_spam:
                self._send_json(HTTPStatus.OK, {"ok": True, "message": "Message received."})
                return
            if error_msg or payload is None:
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "message": error_msg})
                return

            if not cfg.smtp_ready:
                record_submission(payload, client_ip, False, "SMTP_NOT_CONFIGURED")
                self._send_json(
                    HTTPStatus.SERVICE_UNAVAILABLE,
                    {
                        "ok": False,
                        "code": "SMTP_NOT_CONFIGURED",
                        "message": "SMTP relay is not configured yet on the server. Use direct email below.",
                    },
                )
                return

            try:
                email_msg = build_email_message(cfg, payload)
                send_via_smtp(cfg, email_msg)
                record_submission(payload, client_ip, True)
                self._send_json(
                    HTTPStatus.OK,
                    {"ok": True, "message": "Message delivered cleanly to Alberd's inbox."},
                )
            except (smtplib.SMTPException, OSError) as exc:
                record_submission(payload, client_ip, False, str(exc))
                self._send_json(
                    HTTPStatus.BAD_GATEWAY,
                    {
                        "ok": False,
                        "code": "SMTP_DELIVERY_FAILED",
                        "message": "Email relay failed temporarily. You can open your email app instead.",
                    },
                )

    return ContactHandler


def main() -> None:
    env_path = Path(os.environ.get("PORTO_ENV_FILE", "/etc/porto-contact.env"))
    load_env_file(env_path)
    cfg = MailerConfig.from_env()
    limiter = SlidingRateLimiter(cfg.rate_limit_max, cfg.rate_limit_window_sec)
    server = ThreadingHTTPServer((cfg.host, cfg.port), create_handler(cfg, limiter))
    print(f"porto-contact listening on http://{cfg.host}:{cfg.port} (smtp_ready={cfg.smtp_ready})", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
