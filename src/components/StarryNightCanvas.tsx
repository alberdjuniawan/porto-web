import { useEffect, useRef, useState } from 'react';
import { useCanHover, usePrefersReducedMotion } from '../hooks/useMotion';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D u_tex;
  uniform vec2 u_res;
  uniform vec2 u_texRes;
  uniform vec2 u_mouse;
  uniform float u_time;
  uniform float u_scroll;
  uniform float u_hover;

  varying vec2 v_uv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 texRes, float scrollNorm) {
    float screenAspect = res.x / max(res.y, 1.0);
    float texAspect = texRes.x / max(texRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > texAspect) {
      scale.y = texAspect / screenAspect;
    } else {
      scale.x = screenAspect / texAspect;
    }
    vec2 centered = (uv - 0.5) * scale + 0.5;
    float maxShift = max(0.0, (1.0 - scale.y) * 0.5);
    float verticalPan = mix(-maxShift * 0.65, maxShift * 0.08, clamp(scrollNorm, 0.0, 1.0));
    centered.y = clamp(centered.y + verticalPan, 0.002, 0.998);
    centered.x = clamp(centered.x, 0.002, 0.998);
    return centered;
  }

  void main() {
    vec2 baseUv = coverUv(v_uv, u_res, u_texRes, u_scroll);
    vec4 rawTex = texture2D(u_tex, baseUv);

    float luma = dot(rawTex.rgb, vec3(0.299, 0.587, 0.114));
    float warmth = clamp(rawTex.r * 0.75 + rawTex.g * 0.60 - rawTex.b * 0.85, 0.0, 1.0);
    float skyPresence = clamp((rawTex.b - rawTex.r * 0.55) * 1.45, 0.0, 1.0);
    float upperSkyWeight = smoothstep(0.95, 0.16, baseUv.y);

    // Subtle ambient sky drift
    float swirlWaveA = sin(baseUv.x * 16.0 + baseUv.y * 10.0 - u_time * 0.85);
    float swirlWaveB = cos(baseUv.x * 11.0 - baseUv.y * 14.0 + u_time * 0.65);
    vec2 ambientOffset = vec2(swirlWaveA, swirlWaveB) * 0.0018 * skyPresence * upperSkyWeight;

    // Realistic rotational vortex around cursor on hover
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 delta = (v_uv - u_mouse) * aspect;
    float dist = length(delta);

    float hoverSpot = exp(-dist * dist * 8.5) * u_hover;
    float vortexFalloff = exp(-dist * dist * 10.5) * u_hover;

    // Gentle, subtle rotational swirl (never harsh or spiky when mouse stutters)
    float twistAngle = (0.14 + 0.025 * sin(dist * 10.0 - u_time * 1.8)) * vortexFalloff;
    float cosA = cos(twistAngle);
    float sinA = sin(twistAngle);
    vec2 rotatedDelta = vec2(
      delta.x * cosA - delta.y * sinA,
      delta.x * sinA + delta.y * cosA
    );
    vec2 vortexDisplacement = (rotatedDelta - delta) / aspect;

    vec2 finalUv = clamp(baseUv + ambientOffset + vortexDisplacement, 0.002, 0.998);
    vec4 col = texture2D(u_tex, finalUv);

    // Impasto oil ridge relief illuminated softly inside the swirling hover lens
    vec2 px = vec2(1.4 / u_texRes.x, 1.4 / u_texRes.y);
    float lumaR = dot(texture2D(u_tex, finalUv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lumaD = dot(texture2D(u_tex, finalUv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114));
    float impastoRidge = clamp((abs(col.r - lumaR) + abs(col.g - lumaD)) * 5.2, 0.0, 1.0);

    // Starlight & moon glow extracted directly from painting pixels
    float paintedStarMask = smoothstep(0.42, 0.84, luma) * smoothstep(0.04, 0.36, warmth + luma * 0.24);
    float organicShimmer = 0.65
      + 0.22 * sin(u_time * 1.35 + finalUv.x * 21.0 + finalUv.y * 13.0)
      + 0.13 * cos(u_time * 0.9 - finalUv.x * 14.0 + finalUv.y * 19.0);

    vec3 starGlow = vec3(1.0, 0.91, 0.66) * paintedStarMask * (0.24 * organicShimmer + 0.42 * hoverSpot);
    vec3 ridgeHighlight = mix(vec3(0.48, 0.72, 1.0), vec3(0.98, 0.89, 0.64), warmth + 0.25)
      * impastoRidge * hoverSpot * 0.38;

    vec3 painting = col.rgb * (0.58 + 0.22 * hoverSpot) + starGlow + ridgeHighlight;

    // Balanced contrast: open yet never washed-out at Top/Bottom, deeper midnight in the Middle
    float midBell = sin(clamp(u_scroll, 0.0, 1.0) * 3.14159265);
    float scrollShade = mix(0.25, 0.64, midBell);
    float bottomVignette = smoothstep(0.28, 0.98, v_uv.y) * 0.22;
    vec3 nightTint = vec3(0.02, 0.045, 0.12);
    vec3 graded = mix(painting, nightTint, clamp(scrollShade + bottomVignette - hoverSpot * 0.26, 0.10, 0.76));

    gl_FragColor = vec4(graded, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

const STARRY_LQIP_DATA_URI =
  'data:image/webp;base64,UklGRiIBAABXRUJQVlA4IBYBAABQCACdASowACYAPs1Wn0unpKKhsdZsAPAZiUAVyfvwHV5m+l9gmn8DMAUs+OvtIU/+kcYX1bk+edzIvfhXZd5CFQax56I/nIe9JlAA/t1ukbMC7uvbLzMH2itbEGOt4y99oQmK/Djj0PqdpaCB2LpBHMOY3jkp50yaNr3EOgN87FI0RveVIJTJpo5P+uzNpCkUjnQaNcVhyyXrVa7/qmrTDSOWFim0F67z5tU9PYPy6GzA+WvHbBRxIimg9fNzoGpStiyQ8zqAr0lsRZakBn34eIPueUuNedl3G/5L1aZtXkQoBr/Ltnnnvk4FSxyrgi2ImyJcsYSznMlOYaqJ1SO7XysEZnU+IA0xZaa9WHuh2NPQNi3YAA==';

export function StarryNightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();
  const [fallbackActive, setFallbackActive] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const useLightBackdrop = fallbackActive || reduced || !canHover;

  useEffect(() => {
    if (reduced || !canHover) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackActive(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackActive(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackActive(true);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTexRes = gl.getUniformLocation(program, 'u_texRes');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uHover = gl.getUniformLocation(program, 'u_hover');

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([6, 12, 29, 255]),
    );

    let texW = 2048;
    let texH = 1622;
    let textureReady = false;

    const img = new Image();
    img.src = '/images/starry-night.webp';
    img.onload = () => {
      texW = img.naturalWidth || 1440;
      texH = img.naturalHeight || 1140;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      textureReady = true;
      draw(0, 0.016);
      setCanvasReady(true);
    };
    img.onerror = () => {
      setFallbackActive(true);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      if (textureReady) {
        draw(0, 0.016);
      }
    };
    resize();

    let targetX = 0.62;
    let targetY = 0.32;
    let midX = 0.62;
    let midY = 0.32;
    let currentX = 0.62;
    let currentY = 0.32;
    let targetHover = 0.3;
    let currentHover = 0.3;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX / Math.max(window.innerWidth, 1);
      targetY = e.clientY / Math.max(window.innerHeight, 1);
      targetHover = 0.92;
    };

    const onPointerLeave = () => {
      targetHover = 0.25;
    };

    let lastNow = performance.now();

    const draw = (t: number, dt: number) => {
      if (!textureReady) return;
      // Two-stage low-pass inertia so jittery mouse movement feels slow, viscous, and oil-like
      const stage1 = 1 - Math.exp(-3.4 * dt);
      const stage2 = 1 - Math.exp(-2.8 * dt);
      const hoverFactor = 1 - Math.exp(-2.2 * dt);

      midX += (targetX - midX) * stage1;
      midY += (targetY - midY) * stage1;
      currentX += (midX - currentX) * stage2;
      currentY += (midY - currentY) * stage2;
      currentHover += (targetHover - currentHover) * hoverFactor;

      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uTexRes, texW, texH);
      gl.uniform2f(uMouse, currentX, currentY);
      gl.uniform1f(uTime, reduced ? 0 : t);
      gl.uniform1f(uScroll, scrollNorm);
      gl.uniform1f(uHover, reduced ? 0.25 : currentHover);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    const start = performance.now();

    if (!reduced) {
      const loop = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
        lastNow = now;
        if (!document.hidden) {
          draw((now - start) * 0.001, dt);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduced, canHover]);

  if (useLightBackdrop) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 -top-24 inset-x-0 z-0 h-[calc(100lvh+12rem)] overflow-hidden bg-[#050a18] [transform:translate3d(0,0,0)]"
      >
        <img
          src={STARRY_LQIP_DATA_URI}
          alt=""
          className="absolute inset-0 h-full w-full scale-105 object-cover object-top opacity-60 blur-xl"
        />
        <img
          src="/images/starry-night.webp"
          alt=""
          decoding="sync"
          fetchPriority="high"
          className="relative h-full w-full object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a18]/32 via-[#050a18]/72 to-[#050a18]/36" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050a18]">
      {!canvasReady && (
        <div className="absolute inset-0">
          <img
            src={STARRY_LQIP_DATA_URI}
            alt=""
            className="h-full w-full scale-105 object-cover opacity-70 blur-2xl"
          />
          <div className="absolute inset-0 bg-[#050a18]/45" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-300 ${canvasReady ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
