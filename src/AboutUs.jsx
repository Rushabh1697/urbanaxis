import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const VirenMakwanaSection = () => {
  return (
    <section className="py-24 bg-surface-container-lowest border-t border-white/5" id="viren">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-on-surface">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center md:items-start justify-center gap-12 md:gap-20 max-w-5xl mx-auto"
        >
          {/* Portrait */}
          <motion.div variants={fadeIn} className="flex-shrink-0 relative">
            <div className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border border-white/10 shadow-2xl transition-transform duration-700 hover:scale-[1.02] relative z-10 bg-surface-container">
              <img 
                src="/images/virenmakwana.jpeg" 
                alt="Ar. Viren Makwana" 
                className="w-full h-full object-cover md:grayscale md:opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop"; 
                }}
              />
            </div>
            <div className="absolute inset-0 rounded-full border border-white/5 scale-110 -z-10 pointer-events-none"></div>
            <div className="absolute inset-0 rounded-full border border-white/[0.03] scale-125 -z-10 pointer-events-none"></div>
          </motion.div>

          {/* Details */}
          <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl">
            <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-on-surface mb-2 tracking-wide font-light">
              Viren Makwana
            </h2>
            <span className="font-label-sm text-sm uppercase tracking-[0.4em] text-secondary block mb-6 font-semibold">
              Principal Architect
            </span>
            <p className="font-body-md text-on-surface-variant leading-relaxed text-base md:text-lg font-light mb-8">
              An architecturally driven professional with refined expertise across residential and institutional typologies. Dedicated to meticulous spatial proportion, comprehensive construction documentation, and rigorous consultant synchronization. Adept at navigating intricate compliance frameworks to guarantee effortless translation from initial sketch to enduring built form.
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5 text-left">
              <div>
                <span className="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary/80 block mb-2">Core Focus</span>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Residential Master Planning, Volumetric Composition & Site Execution.
                </p>
              </div>
              <div>
                <span className="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary/80 block mb-2">Philosophy</span>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Order, material restraint, and enduring spatial permanence.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SameerPashteSection = () => {
  const tools = ["AutoCAD", "SketchUp", "Lumion", "Enscape", "UDCPR Liaisoning", "3D Computational Modeling"];

  return (
    <section className="py-24 bg-surface-container-lowest border-t border-white/5" id="sameer">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-on-surface">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row-reverse items-center md:items-start justify-center gap-12 md:gap-20 max-w-5xl mx-auto"
        >
          {/* Portrait */}
          <motion.div variants={fadeIn} className="flex-shrink-0 relative">
            <div className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border border-white/10 shadow-2xl transition-transform duration-700 hover:scale-[1.02] relative z-10 bg-surface-container">
              <img 
                src="/images/sameer-pashte.jpg" 
                alt="Ar. Sameer Pashte" 
                className="w-full h-full object-cover md:grayscale md:opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1544839655-15fa3cdd3a4b?q=80&w=800&auto=format&fit=crop"; 
                }}
              />
            </div>
            <div className="absolute inset-0 rounded-full border border-white/5 scale-110 -z-10 pointer-events-none"></div>
            <div className="absolute inset-0 rounded-full border border-white/[0.03] scale-125 -z-10 pointer-events-none"></div>
          </motion.div>

          {/* Details */}
          <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start text-center md:text-left max-w-2xl">
            <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-on-surface mb-2 tracking-wide font-light">
              Sameer Pashte
            </h2>
            <span className="font-label-sm text-sm uppercase tracking-[0.4em] text-secondary block mb-6 font-semibold">
              Principal Architect
            </span>
            <p className="font-body-md text-on-surface-variant leading-relaxed text-base md:text-lg font-light mb-6">
              Architecture graduate from Lokmanya Tilak Institute of Architecture and Design Studies. Combines deep technical proficiency in municipal sanction drawings and UDCPR guidelines with contemporary spatial visualization. Focused on housing, urban workshops, and crafting buildings with tactile permanence.
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5 text-left mb-8">
              <div>
                <span className="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary/80 block mb-2">Education & Practice</span>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  B.Arch, LTADS Navi Mumbai. Background in drafting, municipal liaisoning, and UDCPR compliance.
                </p>
              </div>
              <div>
                <span className="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary/80 block mb-2">Location</span>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Mumbai Metropolitan Region & Thane, Maharashtra.
                </p>
              </div>
            </div>

            {/* Technical Toolkit */}
            <div className="w-full text-left">
              <span className="font-label-sm text-xs uppercase tracking-[0.25em] text-secondary/70 block mb-3">
                Disciplines & Technical Tools
              </span>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, idx) => (
                  <span 
                    key={idx} 
                    className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-sm bg-surface-container border border-white/5 text-on-surface-variant/80 font-mono"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const StudioPhilosophy = () => {
  const pillars = [
    {
      title: "Volumetric Intent",
      desc: "Every void is considered as intentionally as the solid envelope. We sculpt natural air currents and sunlight to create spaces that breathe."
    },
    {
      title: "Material Permanence",
      desc: "Selecting authentic materials—exposed concrete, tactile lime plaster, solid timber, stone—that weather gracefully with age."
    },
    {
      title: "Regulatory Precision",
      desc: "Mastery over municipal sanctioning and Unified Development Control and Promotion Regulations (UDCPR) to protect the purity of the design."
    }
  ];

  return (
    <section className="py-24 bg-surface border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 text-on-surface">
        <div className="max-w-2xl mb-16">
          <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary block mb-4">
            Studio Methodology
          </span>
          <h3 className="font-headline-lg text-3xl md:text-4xl text-on-surface font-light">
            Architecture at the intersection of discipline and quietude.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, index) => (
            <div key={index} className="p-8 border border-white/5 bg-surface-container-lowest/50 rounded-sm">
              <span className="font-mono text-xs text-secondary/60 mb-6 block">0{index + 1}</span>
              <h4 className="text-xl font-medium text-on-surface mb-4">{pillar.title}</h4>
              <p className="text-on-surface-variant text-sm font-light leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUs = () => {
  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section className="py-24 bg-surface-container-lowest text-center border-b border-white/5 relative z-10">
        <span className="font-label-sm text-xs uppercase tracking-[0.4em] text-secondary block mb-4">
          Leadership & Principles
        </span>
        <h1 className="text-4xl md:text-6xl font-headline-md tracking-[0.15em] text-on-surface uppercase font-light">
          About Us
        </h1>
        <div className="w-16 h-[1px] bg-secondary mx-auto mt-8 opacity-70"></div>
      </section>

      <VirenMakwanaSection />
      <SameerPashteSection />
      <StudioPhilosophy />
    </div>
  );
};

export default AboutUs;