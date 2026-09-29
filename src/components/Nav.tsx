import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState, type MouseEvent } from 'react';
import { FaBars, FaDownload, FaXmark } from 'react-icons/fa6';
import { navLinks, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(['top', ...navLinks.map(l => l.id)]);
  useMotionValueEvent(scrollY, 'change', y => setScrolled(y > 16));

  // Collapsing the mobile menu cancels an in-flight anchor scroll, so close first and scroll once it's gone
  const pendingTarget = useRef<string | null>(null);
  const navigate = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!open) return;
    e.preventDefault();
    pendingTarget.current = id;
    setOpen(false);
  };
  const scrollToPending = () => {
    const id = pendingTarget.current;
    pendingTarget.current = null;
    if (!id) return;
    document.getElementById(id)?.scrollIntoView(); // honours CSS scroll-behavior (smooth unless reduced motion)
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/75 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 font-display font-bold" onClick={e => navigate(e, 'top')}>
          <span className="grid size-9 place-items-center rounded-xl border border-line-strong bg-surface text-sm text-accent">MA</span>
          <span className="hidden sm:block">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 backdrop-blur md:flex">
          {navLinks.map(link => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-surface-2 ring-1 ring-line"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={profile.resume} download className="btn-primary hidden !py-2.5 sm:inline-flex">
            Resume <FaDownload className="text-xs" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface/70 text-fg md:hidden"
          >
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      <AnimatePresence onExitComplete={scrollToPending}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 pb-5 pt-1">
              {navLinks.map(link => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={e => navigate(e, link.id)}
                    className="block rounded-xl px-4 py-3 font-display text-lg font-semibold text-fg hover:bg-surface-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 px-1">
                <a href={profile.resume} download className="btn-primary w-full">
                  Download resume <FaDownload className="text-xs" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
