import React from 'react';
import SectionLink from './SectionLink';

const Footer = ({ onNavigate, onOpenLegal, onOpenConsultation }) => {
  return (
    <footer id="contact" data-nav="contact" className="bg-surface-container-lowest text-on-surface w-full pt-16 md:pt-24 pb-8 px-6 md:px-14 lg:px-20 relative z-20 overflow-hidden font-sans border-t border-white/5">
      <div className="max-w-[1560px] mx-auto w-full flex flex-col justify-between">
        
        {/* Top Navigation Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-4 items-start pb-12">
          {/* Column 1 */}
          <div className="md:col-span-5 flex flex-col items-start">
            <SectionLink 
              to="narrative" 
              onNavigate={onNavigate}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Narrative
            </SectionLink>
            <div className="flex items-center gap-8 mt-5 text-base sm:text-lg font-bold">
              <SectionLink to="about" onNavigate={onNavigate} className="text-on-surface-variant hover:text-secondary transition-colors underline-offset-4 hover:underline">
                About us
              </SectionLink>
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
            <SectionLink 
              to="practice" 
              onNavigate={onNavigate}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Practice
            </SectionLink>
          </div>

          {/* Column 3 */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end">
            <SectionLink 
              to="about" 
              onNavigate={onNavigate}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight hover:text-secondary transition-colors text-on-surface"
            >
              Atelier
            </SectionLink>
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

export default Footer;
