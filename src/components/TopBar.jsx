import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionLink from './SectionLink';
import logo from '../assets/logo.png';

const LINKS = [
  { id: 'narrative', label: 'Narrative' },
  { id: 'practice', label: 'Practice' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

/** Which link matches the section currently crossing the lower third of the screen. */
function useActiveSection() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible[entry.isIntersecting ? 'add' : 'delete'](entry.target));
        const [first] = visible;
        setActive(first?.dataset.nav ?? null);
      },
      { rootMargin: '-65% 0px -34% 0px' },
    );
    document.querySelectorAll('[data-nav]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
}

const TopBar = ({ onNavigate, onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = (id) =>
    `luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-500 ${
      active === id ? 'text-secondary' : 'text-on-surface/70 hover:text-on-surface'
    }`;

  const go = (id) => {
    setIsMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full h-[72px] z-50 px-6 md:px-10 flex justify-between items-center border-b transition-all duration-500 ${
          isScrolled ? 'bg-surface-container-lowest/95 backdrop-blur-xl border-white/5' : 'bg-transparent border-transparent'
        }`}
      >
        <SectionLink to="top" onNavigate={go} className="inline-block w-36 lg:w-40">
          <img src={logo} alt="Urban Axis Studio" className="w-full h-auto object-contain drop-shadow-md opacity-90" />
        </SectionLink>

        <nav aria-label="Main" className="hidden md:flex items-center gap-6 lg:gap-10">
          {LINKS.map(({ id, label }) => (
            <SectionLink
              key={id}
              to={id}
              onNavigate={go}
              className={linkClass(id)}
              aria-current={active === id ? 'true' : undefined}
            >
              {label}
            </SectionLink>
          ))}
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-5 py-2.5 border border-secondary/50 font-label-sm text-xs uppercase tracking-[0.2em] text-secondary hover:bg-secondary hover:text-surface transition-colors rounded-sm"
          >
            Inquire
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="md:hidden text-on-surface p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-secondary"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            data-lenis-prevent
            className="fixed inset-0 z-40 bg-surface-container-lowest flex flex-col items-center justify-center pt-20 md:hidden h-[100dvh] overflow-y-auto"
          >
            <motion.nav
              aria-label="Mobile"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
              }}
              className="flex flex-col gap-8 items-center text-center pb-20"
            >
              {[{ id: 'top', label: 'Home' }, ...LINKS].map(({ id, label }) => (
                <motion.div key={id} variants={item}>
                  <SectionLink to={id} onNavigate={go} className={linkClass(id)}>
                    {label}
                  </SectionLink>
                </motion.div>
              ))}
              <motion.div variants={item}>
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] text-secondary hover:text-on-surface transition-colors duration-500 mt-4 block"
                >
                  Initiate Consultation
                </button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TopBar;
