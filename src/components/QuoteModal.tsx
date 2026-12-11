import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { BRAND_INFO } from '../data/sriJayamData';
import { BrandLogo } from './BrandLogo';

interface QuoteModalProps {
  open: boolean;
  initialScope?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ open, initialScope = '', onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [plotLocation, setPlotLocation] = useState('Edappadi, Salem');
  const [notes, setNotes] = useState(initialScope);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Sri Jayam Builders!\nName: ${name || 'Client'}\nPhone: ${phone || 'Not provided'}\nPlot Location: ${plotLocation}\nProject Details: ${notes || initialScope || 'New Home Construction'}`;
    window.open(
      `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-[#0F3D34]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[2rem] bg-white text-[#121816] border border-[#0F3D34]/15 shadow-2xl p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F7F6F1] border border-[#0F3D34]/15 flex items-center justify-center text-[#0F3D34] hover:bg-[#0F3D34] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <BrandLogo variant="dark" compact />
            <h3 className="mt-4 font-display text-3xl font-extrabold uppercase text-[#0F3D34]">
              Book a Free Site Visit
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              Share your plot details — we&apos;ll prepare a custom Vastu layout &amp; per sq.ft quote.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#F7F6F1] border border-[#0F3D34]/15 p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#0F3D34] mx-auto" />
                <div className="mt-3 font-display font-bold text-[#0F3D34]">
                  WhatsApp Inquiry Opened!
                </div>
                <p className="mt-1 text-xs text-neutral-600">
                  You can also call us directly anytime at{' '}
                  <span className="font-bold text-[#0F3D34]">{BRAND_INFO.phone}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-4 rounded-full bg-[#0F3D34] text-white px-5 py-2 text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#0F3D34] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Karthik Raja"
                    className="w-full rounded-xl bg-[#F7F6F1] border border-[#0F3D34]/15 px-4 py-2.5 text-sm text-[#121816] focus:outline-none focus:border-[#0F3D34]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F3D34] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl bg-[#F7F6F1] border border-[#0F3D34]/15 px-4 py-2.5 text-sm text-[#121816] focus:outline-none focus:border-[#0F3D34]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F3D34] mb-1">
                      Plot Location
                    </label>
                    <input
                      type="text"
                      value={plotLocation}
                      onChange={(e) => setPlotLocation(e.target.value)}
                      placeholder="Edappadi, Salem"
                      className="w-full rounded-xl bg-[#F7F6F1] border border-[#0F3D34]/15 px-4 py-2.5 text-sm text-[#121816] focus:outline-none focus:border-[#0F3D34]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F3D34] mb-1">
                    Project Scope / Area (sq.ft)
                  </label>
                  <textarea
                    rows={3}
                    value={notes || initialScope}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., 1,500 sq.ft Duplex home in Standard package (₹2,200/sq.ft)"
                    className="w-full rounded-xl bg-[#F7F6F1] border border-[#0F3D34]/15 px-4 py-2.5 text-sm text-[#121816] focus:outline-none focus:border-[#0F3D34]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0F3D34] hover:bg-[#134E43] text-white px-5 py-3 text-sm font-bold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7F6F1] border border-[#0F3D34]/20 text-[#0F3D34] px-5 py-3 text-sm font-semibold hover:bg-[#E6F0E9] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#134E43]" />
                    <span>{BRAND_INFO.phone}</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
