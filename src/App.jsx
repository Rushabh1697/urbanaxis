import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ReactLenis, useLenis } from 'lenis/react';
import AboutUs from './AboutUs';
import { LegalModal, ConsultationModal } from './Modals';
import logo from './assets/logo.png';

const Agentation = import.meta.env.DEV
  ? lazy(() => import('agentation').then((m) => ({ default: m.Agentation })))
  : null;

gsap.registerPlugin(ScrollTrigger);

const HeroBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden">
    <picture>
      <source media="(max-width: 767px)" srcSet="/images/potraitbackground.jpeg" />
      <img 
        src="/images/background.jpeg" 
        alt="URBANAXIS Studio Architecture" 
        className="w-full h-full object-cover object-center select-none" 
      />
    </picture>
    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/30 pointer-events-none" />
  </div>
);

const MagneticButton = ({ text, className, href, to, onClick, children }) => {
  const ref = React.useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    if (!ref.current) return;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const Component = to ? Link : href ? 'a' : 'button';
  const props = to ? { to } : href ? { href } : {};

  return (
    <Component
      {...props}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      className={`${className} transform transition-transform duration-200 ease-out`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    >
      <span className="relative z-10 font-label-sm text-xs md:text-sm uppercase tracking-[0.25em] text-on-surface group-hover:text-surface transition-colors duration-500 font-semibold">
        {text}
      </span>
      {children}
    </Component>
  );
};

const Navbar = ({ onOpenConsultation, onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const getLinkClass = (path) => {
    return `luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${
      isActive(path) ? 'text-secondary' : 'text-on-surface/70 hover:text-on-surface'
    }`;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <nav className="fixed left-0 top-0 h-screen w-[280px] z-50 bg-surface-container-lowest/90 backdrop-blur-xl border-r border-white/5 py-12 px-10 flex-col justify-between hidden md:flex">
        <div className="flex-none mb-16">
          <Link to="/" className="inline-block w-48">
            <img src={logo} alt="Urban Axis Studio" className="w-full h-auto object-contain drop-shadow-md opacity-90" />
          </Link>
        </div>
        <div className="flex-1 flex flex-col gap-10 items-start justify-center">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/narrative" className={getLinkClass('/narrative')}>Narrative</Link>
          <Link to="/practice" className={getLinkClass('/practice')}>Practice</Link>
          <Link to="/about" className={`${getLinkClass('/about')} whitespace-nowrap`}>About Us</Link>
        </div>
        <div className="flex-none mt-16 flex flex-col gap-5">
          <a 
            href="#contact" 
            onClick={onContactClick} 
            className="luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] text-on-surface/70 hover:text-on-surface transition-colors duration-500 text-left block"
          >
            Contact
          </a>
          <button 
            onClick={onOpenConsultation} 
            className="luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] text-secondary hover:text-on-surface transition-colors duration-500 text-left block"
          >
            Inquire
          </button>
        </div>
      </nav>

      {/* Mobile Topbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-5 px-6 flex md:hidden justify-between items-center ${isScrolled ? 'bg-surface-container-lowest/95 backdrop-blur-xl border-b border-white/5' : 'bg-transparent border-transparent'}`}>
        <Link to="/" className="inline-block w-36">
          <img src={logo} alt="Urban Axis Studio" className="w-full h-auto object-contain drop-shadow-md opacity-90" />
        </Link>
        <button onClick={toggleMobileMenu} className="text-on-surface p-2 focus:outline-none z-50" aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-surface-container-lowest flex flex-col items-center justify-center pt-20 md:hidden h-[100dvh] overflow-y-auto"
          >
            <motion.div 
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
              }}
              className="flex flex-col gap-8 items-center text-center pb-20"
            >
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link to="/" className={getLinkClass('/')}>Home</Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link to="/narrative" className={getLinkClass('/narrative')}>Narrative</Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link to="/practice" className={getLinkClass('/practice')}>Practice</Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <Link to="/about" className={getLinkClass('/about')}>About Us</Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <a 
                  href="#contact"
                  onClick={(e) => { setIsMobileMenuOpen(false); onContactClick(e); }}
                  className="luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] text-on-surface/80 hover:text-on-surface transition-colors duration-500 mt-2 block"
                >
                  Contact
                </a>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); onOpenConsultation(); }} 
                  className="luxury-hover font-label-sm text-xs uppercase tracking-[0.2em] text-secondary hover:text-on-surface transition-colors duration-500 mt-4 block"
                >
                  Initiate Consultation
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Footer = ({ onOpenLegal, onOpenConsultation }) => {
  return (
    <footer id="contact" className="bg-surface-container-lowest text-on-surface w-full pt-16 md:pt-24 pb-8 px-6 md:px-14 lg:px-20 relative z-20 overflow-hidden font-sans border-t border-white/5">
      <div className="max-w-[1560px] mx-auto w-full flex flex-col justify-between">
        
        {/* Top Navigation Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-4 items-start pb-12">
          {/* Column 1 */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link 
              to="/narrative" 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Narrative
            </Link>
            <div className="flex items-center gap-8 mt-5 text-base sm:text-lg font-bold">
              <Link to="/about" className="text-on-surface-variant hover:text-secondary transition-colors underline-offset-4 hover:underline">
                About us
              </Link>
              <button 
                onClick={onOpenConsultation} 
                className="text-on-surface-variant hover:text-secondary transition-colors underline-offset-4 hover:underline"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Column 2 */}
          <div className="md:col-span-4 flex flex-col items-start md:items-center">
            <Link 
              to="/practice" 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Practice
            </Link>
          </div>

          {/* Column 3 */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end">
            <Link 
              to="/about" 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Atelier
            </Link>
          </div>
        </div>

        {/* Middle Tagline & Social Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-10 pb-6">
          <div className="max-w-xl">
            <h4 className="font-extrabold text-base sm:text-lg text-on-surface tracking-tight mb-1">
              Architecture of quiet intent.
            </h4>
            <p className="text-xs sm:text-sm text-on-surface-variant/80 font-light leading-relaxed">
              © URBANAXIS STUDIO. Building spaces of spatial permanence and architectural discipline along the Mumbai Metropolitan Region.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a 
              href="https://www.instagram.com/urbanaxisstudio?igsh=MXJhNGRncTFuc2R1eQ==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-black text-xs sm:text-sm tracking-widest uppercase hover:text-secondary transition-colors text-on-surface"
            >
              INSTAGRAM
            </a>
          </div>
        </div>

        {/* Massive Monumental Graphic Wordmark with Geometric Header */}
        <div className="pt-6 pb-2 w-full select-none" aria-label="urbanaxis">
          <span className="sr-only">urbanaxis</span>
          <svg 
            viewBox="0 0 1000 220" 
            className="w-full h-auto block select-none overflow-visible" 
            preserveAspectRatio="xMinYMid meet"
            role="img"
            aria-hidden="true"
          >
            {/* Architectural Geometry Tokens in Brand Gold */}
            <circle cx="20" cy="20" r="14" fill="#e9c176" />
            <polygon points="59,6 77,6 87,16 87,24 77,34 59,34 49,24 49,16" fill="#e9c176" />
            <polygon points="106,8 130,8 138,20 130,32 106,32 98,20" fill="#e9c176" />
            <rect x="150" y="6" width="28" height="28" fill="#e9c176" />
            <rect x="195" y="14" width="805" height="12" fill="#e9c176" />

            {/* Precision Wordmark: Natural typography scale without lateral glyph distortion */}
            <text 
              x="0" 
              y="205" 
              fontSize="195" 
              fontWeight="900" 
              fontFamily="'Archivo', sans-serif" 
              letterSpacing="-0.02em"
              fill="#e5e2dd"
              className="lowercase select-none font-black"
            >
              urbanaxis
            </text>
          </svg>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-6 border-t border-white/5 text-[11px] sm:text-xs text-on-surface-variant/60 font-medium">
          <p>
            Site designed and developed for URBANAXIS STUDIO: Architecture of Permanence
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onOpenLegal('privacy')} 
              className="hover:text-secondary underline-offset-4 hover:underline transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              onClick={() => onOpenLegal('terms')} 
              className="hover:text-secondary underline-offset-4 hover:underline transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

const Home = ({ onOpenConsultation, onContactClick }) => (
  <>
    {/* Hero Section */}
    <header className="relative h-screen w-full flex flex-col justify-end items-center overflow-hidden pb-16 md:pb-24">
      <HeroBackground />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        className="relative z-10 text-center max-w-5xl px-margin-mobile flex flex-col items-center pointer-events-none"
      >
        <p className="font-headline-md text-lg md:text-2xl text-on-surface/95 italic tracking-wide mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          Architecture of Quiet Intent
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pointer-events-auto">
          <MagneticButton text="About Us" to="/about" className="group inline-block relative px-8 py-4 md:px-12 md:py-5 overflow-hidden border border-secondary/40 bg-surface-container-high/30 backdrop-blur-md transition-all hover:border-secondary shadow-lg">
            <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
          </MagneticButton>
          <MagneticButton text="Contact" onClick={onContactClick} className="group inline-block relative px-8 py-4 md:px-12 md:py-5 overflow-hidden border border-secondary/40 bg-surface-container-high/30 backdrop-blur-md transition-all hover:border-secondary shadow-lg">
            <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
          </MagneticButton>
        </div>
      </motion.div>
    </header>

    {/* Studio Introduction Section */}
    <section className="py-24 md:py-36 bg-surface border-t border-white/5 relative z-10">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop text-center">
        <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary block mb-6">
          Atelier of Architecture
        </span>
        <h2 className="font-headline-md text-2xl md:text-4xl lg:text-5xl text-on-surface font-light max-w-3xl mx-auto leading-tight mb-8">
          Creating spaces of quiet permanence, volumetric clarity, and enduring stillness.
        </h2>
        <p className="font-body-md text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed font-light mb-12">
          Based across the Mumbai Metropolitan Region, URBANAXIS STUDIO crafts bespoke residential, institutional, and spatial environments rooted in climatic discipline and honest materiality.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 text-xs uppercase tracking-[0.25em]">
          <Link to="/practice" className="luxury-hover text-secondary hover:text-on-surface transition-colors inline-block pb-1">
            Our Practice →
          </Link>
          <span className="text-white/20">•</span>
          <Link to="/about" className="luxury-hover text-on-surface-variant hover:text-on-surface transition-colors inline-block pb-1">
            About The Founders →
          </Link>
          <span className="text-white/20">•</span>
          <button onClick={onOpenConsultation} className="luxury-hover text-secondary hover:text-on-surface transition-colors inline-block pb-1">
            Initiate Consultation →
          </button>
        </div>
      </div>
    </section>
  </>
);

const Practice = ({ onOpenConsultation }) => (
  <div className="pt-24 gsap-lazy">
    <section className="py-20 md:py-32 bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center mb-28">
          <div className="md:col-span-5 flex flex-col">
            <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary mb-8">
              Our Practice
            </span>
            <h2 className="font-headline-lg text-3xl md:text-5xl mb-8 leading-[1.15] text-on-surface font-light">
              Spatial Poetics for Contemporary Living.
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant mb-10 leading-relaxed font-light">
              We believe in the resonance of architectural volume. Our studio is dedicated to the pursuit of spatial permanence—creating environments that bridge structural discipline with the quiet poetry of lived experience.
            </p>
            <div>
              <button 
                onClick={onOpenConsultation}
                className="px-8 py-3.5 border border-secondary/50 text-xs uppercase tracking-widest text-secondary hover:bg-secondary hover:text-surface transition-colors rounded-sm"
              >
                Inquire About a Project
              </button>
            </div>
          </div>
          <div className="md:col-start-7 md:col-span-6 relative group overflow-hidden rounded-sm border border-white/5 bg-surface-container">
            <img 
              alt="URBANAXIS Studio Architectural Space" 
              className="w-full h-[500px] md:h-[650px] object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-[10000ms] ease-linear group-hover:scale-110" 
              src="/images/banglore-main.jpg" 
            />
          </div>
        </div>

        {/* Studio Pillars & Scope */}
        <div className="pt-20 border-t border-white/5">
          <div className="max-w-2xl mb-16">
            <span className="font-label-sm text-xs uppercase tracking-[0.3em] text-secondary block mb-4">
              Scope of Architecture
            </span>
            <h3 className="font-headline-md text-2xl md:text-4xl text-on-surface font-light">
              Disciplined execution from concept to sanction to site.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 bg-surface-container-lowest/60 border border-white/5 rounded-sm">
              <span className="font-mono text-xs text-secondary/70 block mb-6">01</span>
              <h4 className="text-xl font-medium text-on-surface mb-3">Residential Architecture</h4>
              <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                Bespoke private villas, weekend retreats, and multi-family residences tuned to natural cross-ventilation, climatic orientation, and quiet family sanctuary.
              </p>
            </div>

            <div className="p-8 bg-surface-container-lowest/60 border border-white/5 rounded-sm">
              <span className="font-mono text-xs text-secondary/70 block mb-6">02</span>
              <h4 className="text-xl font-medium text-on-surface mb-3">Commercial & Institutional</h4>
              <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                Workshops, boutique commercial highrises, and civic venues designed with functional clarity, enduring materials, and human scale.
              </p>
            </div>

            <div className="p-8 bg-surface-container-lowest/60 border border-white/5 rounded-sm">
              <span className="font-mono text-xs text-secondary/70 block mb-6">03</span>
              <h4 className="text-xl font-medium text-on-surface mb-3">UDCPR & Municipal Liaisoning</h4>
              <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                Deep expertise in Maharashtra Unified Development Control Regulations, municipal drafting, and sanctioning coordination across MMR, KDMC, and TMC.
              </p>
            </div>

            <div className="p-8 bg-surface-container-lowest/60 border border-white/5 rounded-sm">
              <span className="font-mono text-xs text-secondary/70 block mb-6">04</span>
              <h4 className="text-xl font-medium text-on-surface mb-3">Interior Architecture</h4>
              <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                Spatial reconfiguration, bespoke joinery, acoustic balance, and customized lighting plans that harmonize seamlessly with the building envelope.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const Narrative = () => (
  <div className="pt-24 gsap-lazy">
    <section className="py-20 md:py-32 bg-surface relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Core Manifesto Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-28">
          <span className="font-label-sm text-xs uppercase tracking-[0.5em] text-secondary mb-8">
            The Narrative
          </span>
          <h2 className="font-headline-lg text-3xl md:text-5xl italic text-on-surface/90 leading-tight mb-12">
            "The spatial quality of a room is its most profound conversation with the human spirit."
          </h2>
          <div className="h-24 w-[1px] bg-gradient-to-b from-secondary/50 to-transparent mb-12"></div>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant leading-relaxed font-light">
            In an era of relentless visual noise and disposable trends, URBANAXIS STUDIO crafts an architecture of deliberate stillness. We seek permanence over novelty, raw authenticity over surface veneer, and volumetric silence over ornamental clutter.
          </p>
        </div>

        {/* Narrative Chapters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-white/5">
          <div className="space-y-4">
            <span className="font-mono text-xs text-secondary/70 uppercase tracking-widest block">Chapter 01</span>
            <h3 className="text-2xl text-on-surface font-light">The Resonance of Void</h3>
            <p className="text-sm text-on-surface-variant font-light leading-relaxed">
              We treat unoccupied space not as empty leftover volume, but as the central protagonist of the experience. How air circulates, how shadows stretch along unadorned surfaces, and how room transitions decelerate human hurriedness.
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-mono text-xs text-secondary/70 uppercase tracking-widest block">Chapter 02</span>
            <h3 className="text-2xl text-on-surface font-light">Tectonic Honesty</h3>
            <p className="text-sm text-on-surface-variant font-light leading-relaxed">
              Materials must confess their true nature. Concrete retains the grain of formwork; lime plaster breathes with ambient moisture; brass acquires the patina of contact; and native stone stays anchored to the geologic memory of the site.
            </p>
          </div>

          <div className="space-y-4">
            <span className="font-mono text-xs text-secondary/70 uppercase tracking-widest block">Chapter 03</span>
            <h3 className="text-2xl text-on-surface font-light">Sculpted Light</h3>
            <p className="text-sm text-on-surface-variant font-light leading-relaxed">
              Sunlight is our primary structural material. By choreographing deep-set reveals, clerestory slits, and rhythmic louvers, daylight animates the interior from dawn to twilight without generating thermal discomfort.
            </p>
          </div>
        </div>

        {/* Atmospheric Quote Card */}
        <div className="mt-28 p-10 md:p-16 bg-surface-container-lowest/80 border border-white/5 rounded-sm max-w-4xl mx-auto text-center">
          <p className="font-headline-md text-xl md:text-2xl text-on-surface font-light italic leading-relaxed mb-6">
            "True luxury in contemporary architecture is not excess of finish, but the presence of proportion, stillness, and enduring daylight."
          </p>
          <span className="text-xs uppercase tracking-[0.3em] text-secondary font-semibold">
            URBANAXIS Studio Manifesto
          </span>
        </div>
      </div>
    </section>
  </div>
);

const GlobalLoader = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const lenis = useLenis();

  // Scroll to top on route change
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, lenis]);

  // Loading screen logic (only on initial site mount)
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 5000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div 
          key="global-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-surface flex items-center justify-center pointer-events-none p-4"
        >
          <motion.video 
            src="/images/loadingscreen.mp4" 
            autoPlay
            muted
            playsInline
            onEnded={() => setIsLoading(false)}
            className="w-48 h-48 md:w-64 md:h-64 lg:w-96 lg:h-96 object-contain mix-blend-lighten" 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const LazyGSAPAnimator = () => {
  const location = useLocation();

  // Keep ScrollTrigger synchronized with Lenis smooth scrolling
  useLenis(() => {
    ScrollTrigger.update();
  });

  useGSAP(() => {
    const elements = gsap.utils.toArray('.gsap-lazy');
    elements.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
    
    // Refresh ScrollTrigger after route mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
};

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="w-full"
    style={{ transform: 'none' }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = ({ onOpenConsultation, onContactClick }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home onOpenConsultation={onOpenConsultation} onContactClick={onContactClick} /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutUs /></PageTransition>} />
        <Route path="/practice" element={<PageTransition><Practice onOpenConsultation={onOpenConsultation} /></PageTransition>} />
        <Route path="/narrative" element={<PageTransition><Narrative /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function AppContent() {
  const [legalModal, setLegalModal] = useState({ isOpen: false, tab: 'privacy' });
  const [consultationOpen, setConsultationOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();

  const openLegal = (tab = 'privacy') => setLegalModal({ isOpen: true, tab });
  const closeLegal = () => setLegalModal({ isOpen: false, tab: 'privacy' });
  const openConsultation = () => setConsultationOpen(true);
  const closeConsultation = () => setConsultationOpen(false);

  const handleContactClick = (e) => {
    if (e) e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (lenis) {
          lenis.scrollTo('#contact', { duration: 1.2 });
        } else {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 350);
    } else {
      if (lenis) {
        lenis.scrollTo('#contact', { duration: 1.2 });
      } else {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <GlobalLoader />
      <LazyGSAPAnimator />
      <div className="flex min-h-screen w-full">
        <Navbar onOpenConsultation={openConsultation} onContactClick={handleContactClick} />
        <div className="min-w-0 flex-1 md:ml-[280px] flex flex-col min-h-screen">
          <main className="flex-1 w-full">
            <AnimatedRoutes onOpenConsultation={openConsultation} onContactClick={handleContactClick} />
          </main>
          <Footer onOpenLegal={openLegal} onOpenConsultation={openConsultation} />
        </div>
      </div>

      {/* Global Modals */}
      <LegalModal 
        isOpen={legalModal.isOpen} 
        onClose={closeLegal} 
        initialTab={legalModal.tab} 
      />
      <ConsultationModal 
        isOpen={consultationOpen} 
        onClose={closeConsultation} 
      />
    </>
  );
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}>
      <Router>
        <AppContent />
      </Router>
      {import.meta.env.DEV && Agentation && (
        <Suspense fallback={null}>
          <Agentation />
        </Suspense>
      )}
    </ReactLenis>
  );
}
