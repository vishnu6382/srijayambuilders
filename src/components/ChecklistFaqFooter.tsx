import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, FileCheck2, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BRAND_INFO, DOCUMENTS_NEEDED, FAQS } from '../data/sriJayamData';
import { BrandLogo } from './BrandLogo';

interface ChecklistFaqFooterProps {
  onOpenQuote: (preselectedType?: string) => void;
}

export const ChecklistFaqFooter: React.FC<ChecklistFaqFooterProps> = ({ onOpenQuote }) => {
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({
    'Sale deed of the land': true,
    'Patta / Chitta': true,
  });
  const [openFaq, setOpenFaq] = useState<string>('01');

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const completedCount = DOCUMENTS_NEEDED.filter((d) => checkedDocs[d]).length;
  const readinessPct = Math.round((completedCount / DOCUMENTS_NEEDED.length) * 100);

  return (
    <>
      <section
        id="before-you-build"
        className="bg-[#E6F0E9]/65 text-[#121816] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#0F3D34]/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
              Good To Know · Before You Build
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816] leading-[1.04]">
              Documents usually needed.
            </h2>
            <p className="mt-3 text-sm text-neutral-600">
              A little preparation saves time and money. Tick the documents you already have ready.
            </p>

            <div className="mt-7">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#0F3D34] font-semibold">
                  <FileCheck2 className="w-4 h-4 text-[#C8A96A]" />
                  Readiness Progress
                </span>
                <span className="font-mono-tech text-xs font-bold text-[#0F3D34]">
                  {completedCount} / {DOCUMENTS_NEEDED.length} ({readinessPct}%)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#0F3D34]/10 overflow-hidden mb-5">
                <motion.div
                  animate={{ width: `${readinessPct}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-gradient-to-r from-[#0F3D34] to-[#C8A96A]"
                />
              </div>

              <div className="divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
                {DOCUMENTS_NEEDED.map((doc) => {
                  const checked = !!checkedDocs[doc];
                  return (
                    <button
                      key={doc}
                      type="button"
                      onClick={() => toggleDoc(doc)}
                      className="w-full text-left py-3.5 px-2 flex items-center justify-between gap-3 transition-colors cursor-pointer group"
                    >
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          checked ? 'text-[#0F3D34]' : 'text-[#121816]/80 group-hover:text-[#0F3D34]'
                        }`}
                      >
                        {doc}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#0F3D34] border-[#0F3D34] text-white'
                            : 'border-[#0F3D34]/25 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-neutral-500">
                * The exact list may differ by local body and bank. Our team guides you through
                every approval &amp; loan step.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
              Common Questions
            </span>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816] leading-[1.04]">
              Clear answers before day one.
            </h2>

            <div className="mt-8 divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.number;
                return (
                  <div key={faq.number}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? '' : faq.number)}
                      className="w-full text-left py-5 px-2 flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono-tech text-xs font-bold text-[#C8A96A]">
                          {faq.number}
                        </span>
                        <span
                          className={`font-display font-bold text-lg transition-colors ${
                            isOpen ? 'text-[#0F3D34]' : 'text-[#121816] group-hover:text-[#0F3D34]'
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#0F3D34]' : 'text-black/45'
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pl-11 pr-4 text-sm text-neutral-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Emerald Footer Card with Warm Brass Accents */}
      <footer id="contact" className="bg-[#F7F6F1] text-[#121816] pt-20 pb-12 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-[2.25rem] bg-[#0F3D34] text-white p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_28px_80px_rgba(15,61,52,0.22)]">
            <div className="lg:col-span-7">
              <BrandLogo variant="light" />
              <h2 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-white leading-[1.02]">
                Let&apos;s build your home.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/80 max-w-xl">
                {BRAND_INFO.highlights.join(' · ')} — Trusted residential &amp; commercial builders
                in {BRAND_INFO.address}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8A96A] hover:bg-white text-[#0F3D34] px-6 py-3 text-sm font-bold transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BRAND_INFO.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello Sri Jayam Builders! I would like to discuss building my dream home.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#E6F0E9] text-[#0F3D34] px-6 py-3 text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenQuote('New Home Construction')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:bg-white/12 text-white px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Schedule Site Visit</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 border-b border-white/15 pb-4 hover:opacity-85 transition-opacity"
              >
                <Phone className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/65">
                    Phone
                  </div>
                  <div className="mt-0.5 font-display text-xl font-bold text-white">
                    {BRAND_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-start gap-4 border-b border-white/15 pb-4 hover:opacity-85 transition-opacity"
              >
                <Mail className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/65">
                    Email
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-semibold text-white break-all">
                    {BRAND_INFO.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 pt-1">
                <MapPin className="w-5 h-5 text-[#C8A96A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/65">
                    Address
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                    {BRAND_INFO.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
            <span>© {new Date().getFullYear()} Sri Jayam Builders · Edappadi, Salem.</span>
            <span className="font-mono-tech uppercase tracking-wider font-semibold text-[#0F3D34]">
              Affordable Pricing · Best Design · Premium Quality
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
