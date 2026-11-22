import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OWNER_PROFILE } from '../data/projects';

const NAV_LINKS = [
  { href: '#case-study', label: 'Case Study' },
  { href: '#repositories', label: 'Repositories' },
  { href: '#capabilities', label: 'Capabilities' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-[#FAFAFA]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-zinc-950 transition-colors duration-150 hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 rounded-sm"
        >
          {OWNER_PROFILE.handle}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-zinc-700 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="rounded-md bg-[#4D7C0F] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-zinc-300 bg-white p-2 text-zinc-800 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1.5 text-sm font-medium text-zinc-800 hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-zinc-200">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-block rounded-md bg-[#4D7C0F] px-4 py-2 text-sm font-medium text-white hover:bg-[#3F6212]"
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
