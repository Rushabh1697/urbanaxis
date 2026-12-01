import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ReactLenis, useLenis } from 'lenis/react';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import GlobalLoader from './components/GlobalLoader';
import { useScrollToSection } from './components/useScrollToSection';
import HouseStory from './story/HouseStory';
import { LegalModal, ConsultationModal } from './Modals';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Addresses from the earlier multi-page site, and the section that replaced each.
const OLD_PAGES = { '/narrative': 'narrative', '/practice': 'practice', '/about': 'about' };

/** Keeps ScrollTrigger in step with Lenis smooth scrolling. */
const ScrollSync = () => {
  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
};

/** Opens the page at the right section for old page addresses and /#section links. */
const useInitialSection = (scrollTo) => {
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return undefined;
    const path = window.location.pathname.replace(/\/+$/, '');
    const id = OLD_PAGES[path] ?? window.location.hash.slice(1);
    if (!id) return undefined;
    // Wait a moment for layout and smooth scrolling to be ready.
    const timer = setTimeout(() => {
      done.current = true;
      ScrollTrigger.refresh();
      scrollTo(id, { immediate: true });
    }, 400);
    return () => clearTimeout(timer);
  }, [scrollTo]);
};

function Page() {
  const [legalModal, setLegalModal] = useState({ isOpen: false, tab: 'privacy' });
  const [consultationOpen, setConsultationOpen] = useState(false);
  const scrollTo = useScrollToSection();
  useInitialSection(scrollTo);

  const openLegal = (tab = 'privacy') => setLegalModal({ isOpen: true, tab });
  const closeLegal = () => setLegalModal({ isOpen: false, tab: 'privacy' });
  const openConsultation = () => setConsultationOpen(true);
  const closeConsultation = () => setConsultationOpen(false);

  return (
    <>
      <GlobalLoader />
      <ScrollSync />
      <TopBar onNavigate={scrollTo} onOpenConsultation={openConsultation} />
      <main className="w-full">
        <Hero onNavigate={scrollTo} />
        <HouseStory onOpenConsultation={openConsultation} />
      </main>
      <Footer onNavigate={scrollTo} onOpenLegal={openLegal} onOpenConsultation={openConsultation} />

      {/* Global Modals */}
      <LegalModal
        // Remounts per tab, so "Terms of Service" opens on the terms.
        key={legalModal.tab}
        isOpen={legalModal.isOpen}
        onClose={closeLegal}
        initialTab={legalModal.tab}
      />
      <ConsultationModal isOpen={consultationOpen} onClose={closeConsultation} />
    </>
  );
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}>
      <Page />
    </ReactLenis>
  );
}
