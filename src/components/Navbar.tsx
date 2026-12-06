import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { ProfileData } from '../data/projects';
import { useActiveSection } from '../hooks/useMotion';
import { ORGANIC_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'work', href: '#work', label: 'Work' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'toolkit', href: '#toolkit', label: 'Toolkit' },
];

const SECTION_IDS = ['top', 'work', 'about', 'experience', 'toolkit', 'contact'];

interface NavbarProps {
  profile: ProfileData;
}

export function Navbar({ profile }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });
  const activeId = useActiveSection(SECTION_IDS);
  const currentPillId = hoveredNav ?? (NAV_LINKS.some((l) => l.id === activeId) ? activeId : null);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="fixed left-1/2 top-3 z-40 w-[min(90vw,1560px,calc(100%-1rem))] -translate-x-1/2 sm:top-4 sm:w-[min(90vw,1560px,calc(100%-3rem))] lg:w-[min(90vw,1560px,calc(100%-5rem))]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f4e3a4] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050a18]"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="relative overflow-hidden rounded-lg border border-[var(--border-celestial)] bg-[#060d22]/88 px-3 py-2 shadow-[0_18px_50px_-14px_rgba(2,5,15,0.9)] backdrop-blur-md sm:px-4"
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label={`${profile.displayName} home`}
            className="group inline-flex min-h-10 items-center gap-2.5 rounded-md px-1.5 py-1 transition-opacity hover:opacity-90"
          >
            <motion.img
              src="/images/brand-logo.png"
              alt="AJ Logo"
              whileHover={{ rotate: [-3, 4, 0] }}
              transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              className="h-7 w-auto object-contain drop-shadow-[0_0_10px_rgba(244,227,164,0.28)]"
            />
            <span className="truncate text-xs font-semibold tracking-tight text-[#f8fafc] sm:text-sm">
              {profile.shortName}
            </span>
          </a>

          <ul
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = currentPillId === link.id;
              const isActive = activeId === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onMouseEnter={() => setHoveredNav(link.id)}
                    className={`group relative inline-flex min-h-9 items-center rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isHighlighted ? 'text-[#f4e3a4]' : 'text-[#cbd5e1]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="nav-jelly-pill"
                        aria-hidden="true"
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 26,
                          mass: 0.75,
                        }}
                        className="absolute inset-0 rounded-md border border-[#f4e3a4]/30 bg-[#12224d]/80"
                      />
                    )}
                    <span className="nav-roll-wrap relative z-10">
                      <span className="nav-roll-inner">
                        <span>{link.label}</span>
                        <span aria-hidden="true" className="text-[#f4e3a4]">
                          {link.label}
                        </span>
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="btn-l2r btn-l2r-gold hidden min-h-9 items-center rounded-md px-4 text-xs font-semibold sm:inline-flex"
            >
              Say hello
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md border border-[var(--border-celestial)] bg-[#0b1533]/80 text-[#f8fafc] md:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-3 right-3 h-[1.5px] overflow-hidden bg-transparent"
        >
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-[#7eb3f7] via-[#f4e3a4] to-[#f6c453] motion-reduce:hidden"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="mt-2 overflow-hidden rounded-lg border border-[var(--border-celestial)] bg-[#060d22]/96 px-4 py-3 shadow-2xl backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.href}
                  initial={{ x: -8, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.2, delay: idx * 0.04, ease: ORGANIC_EASE }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-[#f8fafc] transition-colors hover:bg-[#12224d]/70 hover:text-[#f4e3a4]"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-l2r btn-l2r-gold inline-flex min-h-11 w-full items-center justify-center rounded-md px-5 text-sm font-semibold"
                >
                  Say hello
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
