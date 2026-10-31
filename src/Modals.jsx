import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, FileText, ArrowRight } from 'lucide-react';

export const LegalModal = ({ isOpen, onClose, initialTab = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-2xl bg-surface-container-lowest border border-white/10 rounded-sm shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between">
            <div className="flex gap-6">
              <button
                onClick={() => setActiveTab('privacy')}
                className={`font-label-sm text-xs uppercase tracking-[0.2em] pb-1 transition-colors relative ${
                  activeTab === 'privacy' ? 'text-secondary font-semibold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
              >
                Privacy Policy
                {activeTab === 'privacy' && (
                  <motion.div layoutId="legalUnderline" className="absolute bottom-0 left-0 right-0 h-[1px] bg-secondary" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('terms')}
                className={`font-label-sm text-xs uppercase tracking-[0.2em] pb-1 transition-colors relative ${
                  activeTab === 'terms' ? 'text-secondary font-semibold' : 'text-on-surface-variant/60 hover:text-on-surface'
                }`}
              >
                Terms of Service
                {activeTab === 'terms' && (
                  <motion.div layoutId="legalUnderline" className="absolute bottom-0 left-0 right-0 h-[1px] bg-secondary" />
                )}
              </button>
            </div>

            <button 
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface p-1 transition-colors"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-on-surface-variant text-sm font-light leading-relaxed">
            {activeTab === 'privacy' ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">1. Studio Privacy Commitment</h4>
                  <p>
                    URBANAXIS STUDIO respects your personal privacy. We do not employ third-party tracking pixels, invasive cookies, or advertising telemetry on our website.
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">2. Information Collection</h4>
                  <p>
                    When you contact our studio via email, telephone, or direct consultation inquiries, we collect only the project specifications, contact names, and site parameters that you voluntarily provide to assess your architectural brief.
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">3. Confidentiality of Architectural Briefs</h4>
                  <p>
                    All property locations, cadastral surveys, financial ranges, and architectural drawings shared with URBANAXIS STUDIO are treated with strict professional confidentiality and are never sold or distributed to third parties.
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">4. Contact & Inquiries</h4>
                  <p>
                    For inquiries concerning your personal information or to request deletion of correspondence, contact us directly at <span className="text-secondary font-mono">arbanaxis26@gmail.com</span>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">1. Intellectual Property & Drawings</h4>
                  <p>
                    All blueprints, schematics, 3D visualizations, structural concepts, and written narratives on this site or produced by URBANAXIS STUDIO are the intellectual property of URBANAXIS STUDIO and are protected by applicable copyright laws.
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">2. Scope of Engagement</h4>
                  <p>
                    Website content is provided for informational and architectural portfolio representation. Official architectural commissions, structural consultancies, and site administration require an executed formal Agreement of Professional Services.
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">3. Regulatory & Municipal Compliance</h4>
                  <p>
                    Municipal sanction drawings and approvals are subject to the competent local planning authorities (e.g., MMRDA, TMC, KDMC, NMMC) and the prevailing Unified Development Control and Promotion Regulations (UDCPR).
                  </p>
                </div>

                <div>
                  <h4 className="text-base text-on-surface font-medium mb-2">4. Limitation of Liability</h4>
                  <p>
                    Renderings and illustrative models depict architectural vision and may be refined during technical structural engineering, sanctioning, and on-site material procurement.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 md:p-8 border-t border-white/5 flex justify-end bg-surface-container-low/40">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-white/10 hover:border-secondary text-xs uppercase tracking-widest text-on-surface transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export const ConsultationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    typology: 'Residential Architecture',
    location: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Architectural Inquiry: ${formData.typology} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Project Typology: ${formData.typology}\n` +
      `Project Location: ${formData.location}\n\n` +
      `Project Brief:\n${formData.message}`
    );

    // Open default mail client
    window.location.href = `mailto:arbanaxis26@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-xl bg-surface-container-lowest border border-white/10 rounded-sm shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-[0.3em] text-secondary block mb-1">
                Initiate Dialogue
              </span>
              <h3 className="font-headline-md text-2xl text-on-surface font-light">
                Architectural Consultation
              </h3>
            </div>
            <button 
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface p-1 transition-colors"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="p-8 md:p-12 text-center space-y-4">
              <span className="font-label-sm text-xs uppercase tracking-[0.3em] text-secondary block">
                Inquiry Prepared
              </span>
              <h4 className="text-2xl text-on-surface font-light">Thank You</h4>
              <p className="text-on-surface-variant text-sm font-light max-w-md mx-auto leading-relaxed">
                Your email client has been prepared with your architectural parameters. We look forward to exploring your site and brief.
              </p>
              <button
                onClick={() => { setSubmitted(false); onClose(); }}
                className="mt-6 px-8 py-3 border border-secondary text-xs uppercase tracking-widest text-secondary hover:bg-secondary hover:text-surface transition-colors"
              >
                Return to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 md:p-8 overflow-y-auto space-y-5 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                    Project Typology
                  </label>
                  <select
                    value={formData.typology}
                    onChange={(e) => setFormData({ ...formData, typology: e.target.value })}
                    className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm"
                  >
                    <option value="Residential Architecture">Residential Architecture</option>
                    <option value="Commercial & Mixed-Use">Commercial & Mixed-Use</option>
                    <option value="Interior Architecture">Interior Architecture</option>
                    <option value="Municipal UDCPR Liaisoning">Municipal UDCPR Liaisoning</option>
                    <option value="Master Planning">Master Planning</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                  Project Location / City
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-on-surface-variant/80 mb-2">
                  Project Brief & Spatial Intent
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-surface-container border border-white/10 px-4 py-2.5 text-sm text-on-surface focus:outline-none focus:border-secondary transition-colors rounded-sm resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-2.5 bg-secondary text-surface text-xs uppercase tracking-widest font-semibold hover:bg-secondary/90 transition-colors rounded-sm flex items-center gap-2"
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
