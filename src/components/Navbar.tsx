import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS, PROFILE, PROFILE_IMAGE_PATH } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const link of NAV_LINKS) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#09080C]/90 shadow-[0_10px_34px_rgba(0,0,0,0.5)]'
          : 'bg-[#09080C]/55'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        {/* Subtle circular rainbow-ring avatar + single-line Brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF5E7E] via-[#FFB347] to-[#A855F7] p-[1.5px]">
            <img
              src={PROFILE_IMAGE_PATH}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover object-[46%_18%]"
            />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-[#FAF7F2]">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop smooth-scroll nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347] rounded ${
                  isActive ? 'rainbow-text font-semibold' : 'text-[#C8C2CC] hover:text-[#FAF7F2]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="rainbow-hairline absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button (unboxed circular icon) */}
        <div className="flex shrink-0 items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#FAF7F2] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB347]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle rainbow bottom hairline when scrolled */}
      <div
        aria-hidden="true"
        className={`rainbow-rule-fade h-px w-full transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="bg-[#0B0910]/96 px-5 pb-5 pt-3 md:hidden"
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`border-b border-white/[0.06] py-3 text-sm font-medium transition-colors last:border-b-0 ${
                      isActive
                        ? 'rainbow-text font-semibold'
                        : 'text-[#C8C2CC] hover:text-[#FAF7F2]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
