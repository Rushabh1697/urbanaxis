import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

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

const buttonClass =
  'group inline-block relative px-8 py-4 md:px-12 md:py-5 overflow-hidden border border-secondary/40 bg-surface-container-high/30 backdrop-blur-md transition-all hover:border-secondary shadow-lg';
const ButtonFill = () => (
  <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
);

const Hero = ({ onNavigate }) => {
  const jump = (id) => (event) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="relative h-screen w-full flex flex-col justify-end items-center overflow-hidden pb-16 md:pb-24">
      <HeroBackground />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
        className="relative z-10 text-center max-w-5xl px-margin-mobile flex flex-col items-center pointer-events-none"
      >
        <h1 className="font-headline-md text-lg md:text-2xl text-on-surface/95 italic tracking-wide mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          <span className="sr-only">URBANAXIS STUDIO: </span>
          Architecture of Quiet Intent
        </h1>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pointer-events-auto">
          <MagneticButton text="About Us" href="/#about" onClick={jump('about')} className={buttonClass}>
            <ButtonFill />
          </MagneticButton>
          <MagneticButton text="Contact" href="/#contact" onClick={jump('contact')} className={buttonClass}>
            <ButtonFill />
          </MagneticButton>
        </div>
      </motion.div>
    </header>
  );
};

export default Hero;
