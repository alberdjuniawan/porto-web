import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { OWNER_PROFILE } from '../data/projects';
import { useActiveSection, useScrollProgress, type ThemeMode } from '../hooks/useMotion';

const NAV_LINKS = [
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'case-study', href: '#case-study', label: 'Case Study' },
  { id: 'repositories', href: '#repositories', label: 'Repositories' },
  { id: 'capabilities', href: '#capabilities', label: 'Capabilities' },
];

const SECTION_IDS = ['top', 'experience', 'case-study', 'repositories', 'capabilities', 'contact'];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useScrollProgress();
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-line)] bg-[var(--bg-page)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--cobalt-accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <a
          href="#top"
          className="inline-flex min-h-11 items-center rounded-sm px-1 font-mono text-sm font-medium tracking-tight text-[var(--text-main)] transition-colors duration-150 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
        >
          {OWNER_PROFILE.handle}
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2 rounded-sm ${
                      isActive
                        ? 'text-[var(--cobalt-ink)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1.5 left-0 right-0 h-[2px] origin-left bg-[var(--cobalt-accent)] transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to Midnight Cobalt theme' : 'Switch to Light theme'}
              aria-pressed={theme === 'dark'}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 text-[var(--text-main)] transition-colors duration-150 hover:border-[var(--cobalt-accent)] hover:text-[var(--cobalt-ink)] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-md bg-[var(--cobalt-accent)] px-4 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--cobalt-hover)] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to Midnight Cobalt theme' : 'Switch to Light theme'}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-main)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {/* Scroll-linked Cobalt reading rail */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-[var(--cobalt-accent)] transition-transform duration-100 ease-out motion-reduce:hidden"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-[var(--border-line)] bg-[var(--bg-card)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-sm text-sm font-medium text-[var(--text-main)] hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-[var(--border-line)] pt-3">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center rounded-md bg-[var(--cobalt-accent)] px-5 text-sm font-medium text-white hover:bg-[var(--cobalt-hover)]"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
