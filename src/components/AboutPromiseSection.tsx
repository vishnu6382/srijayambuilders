import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, ShieldCheck, IndianRupee, HardHat } from 'lucide-react';
import {
  ABOUT_PILLARS,
  JOURNEY_STEPS,
  SERVICES,
  VISION_MISSION,
  VISUAL_SERVICES,
  WE_TAKE_UP,
  WHY_CHOOSE_US,
} from '../data/sriJayamData';

interface AboutPromiseSectionProps {
  onOpenQuote: (preselectedType?: string) => void;
}

const CHOOSE_ICONS = [ShieldCheck, IndianRupee, Layers, Compass];

const TRUSTED_BRANDS = [
  'UltraTech & Ramco Cement',
  'Tata, JSW & Agni TMT Steel',
  'Finolex & V-Guard Cables',
  'Supreme & Ashirvad CPVC',
  'Jaquar & Kajaria Sanitary',
  'Asian Royale & Apex Ultima',
  'Ghana Teak & UPVC Glazing',
];

export const AboutPromiseSection: React.FC<AboutPromiseSectionProps> = ({ onOpenQuote }) => {
  const [activeVisualIdx, setActiveVisualIdx] = useState(0);
  const activeVisual = VISUAL_SERVICES[activeVisualIdx] ?? VISUAL_SERVICES[0];

  return (
    <div className="text-[#121816]">
      {/* Soft Mint Engineering Trust Bar */}
      <div className="bg-[#E6F0E9] border-b border-[#0F3D34]/12 py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <div className="border-l-2 border-[#C8A96A] pl-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#134E43] font-bold">
              Turnkey Packages
            </div>
            <div className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0F3D34]">
              From ₹1,999<span className="text-xs font-normal text-[#134E43]">/sq.ft</span>
            </div>
          </div>
          <div className="border-l-2 border-[#0F3D34]/35 pl-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#134E43] font-bold">
              Quality Control
            </div>
            <div className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0F3D34]">
              10 Stages<span className="text-xs font-normal text-[#134E43]"> Inspected</span>
            </div>
          </div>
          <div className="border-l-2 border-[#0F3D34]/35 pl-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#134E43] font-bold">
              Design Standard
            </div>
            <div className="mt-0.5 font-display text-2xl sm:text-3xl font-extrabold text-[#0F3D34]">
              100% Vastu<span className="text-xs font-normal text-[#134E43]"> + CAD Plans</span>
            </div>
          </div>
          <div className="flex items-center justify-start lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenQuote('New Home Construction')}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3D34] hover:bg-[#134E43] text-white px-5 py-3 text-xs font-semibold transition-colors cursor-pointer shadow-sm"
            >
              <HardHat className="w-4 h-4 text-[#C8A96A]" />
              <span>Book Site Visit · Salem</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Who We Are (Crisp White Contrast Band) */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-white border-b border-[#0F3D34]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
                Who We Are · Edappadi, Salem
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816] leading-[1.02]">
                Built for strength. Designed for life.
              </h2>
              <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                At Sri Jayam Builders, we don&apos;t just construct buildings; we shape dreams and create spaces
                that reflect your vision.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#0F3D34]/12 pt-6">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#0F3D34] font-bold">
                    Our Vision
                  </div>
                  <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
                    {VISION_MISSION.vision}
                  </p>
                </div>
                <div className="border-t border-[#0F3D34]/10 pt-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#0F3D34] font-bold">
                    Our Mission
                  </div>
                  <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
                    {VISION_MISSION.mission}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
                {ABOUT_PILLARS.map((pillar, idx) => (
                  <motion.div
                    key={pillar.number}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="py-7 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 group"
                  >
                    <span className="font-mono-tech text-sm font-bold text-[#0F3D34] shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#121816] group-hover:text-[#0F3D34] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-14">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#134E43] font-bold mb-6">
                  Construction Standards &amp; Promise
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                  {WHY_CHOOSE_US.map((item, idx) => {
                    const Icon = CHOOSE_ICONS[idx % CHOOSE_ICONS.length];
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: idx * 0.07 }}
                        className="border-l-2 border-[#C8A96A] pl-5"
                      >
                        <div className="flex items-center gap-2.5 text-[#0F3D34]">
                          <Icon className="w-4 h-4" />
                          <span className="font-mono-tech text-[11px] uppercase tracking-wider font-bold">
                            {item.metric}
                          </span>
                        </div>
                        <div className="mt-2 font-display text-lg font-bold text-[#121816]">
                          {item.title}
                        </div>
                        <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-14 pt-8 border-t border-[#0F3D34]/10">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-neutral-500 mb-5">
                  Project Execution Workflow
                </div>
                <div className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                  <div className="hidden sm:block absolute left-4 right-4 top-3.5 h-[2px] bg-[#0F3D34]/12 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full bg-gradient-to-r from-[#0F3D34] to-[#C8A96A]"
                    />
                  </div>
                  {JOURNEY_STEPS.map((step, idx) => (
                    <div key={step} className="relative z-10 flex sm:flex-col items-center gap-2.5 sm:gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#0F3D34] text-white font-mono-tech text-[11px] font-bold flex items-center justify-center shadow-sm border border-[#C8A96A]/40">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-[#121816] whitespace-nowrap">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Material Brands Strip */}
      <div className="bg-[#F7F6F1] border-b border-[#0F3D34]/10 py-4 overflow-hidden">
        <div className="flex w-max gap-8 animate-[marquee_30s_linear_infinite]">
          {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F3D34]">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* OUR SERVICES — Rich Deep Emerald Interactive Visual Stage (Zero 3-Col Box Grid!) */}
      <section id="services" className="py-20 sm:py-28 px-4 sm:px-8 bg-[#0F3D34] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#C8A96A] font-bold">
                What We Do · Complete Construction Capabilities
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-white leading-[1.03]">
                Our services, start to finish.
              </h2>
            </div>
            <p className="text-sm text-white/75 max-w-md">
              Building Construction, Real Estate, Interior Design, Structural Design, Architectural
              Works &amp; Land Survey — hover or tap any discipline below.
            </p>
          </div>

          {/* Mobile Quick Service Tabs */}
          <div className="lg:hidden flex overflow-x-auto gap-2 pb-4 mb-4 no-scrollbar">
            {VISUAL_SERVICES.map((svc, idx) => {
              const active = activeVisualIdx === idx;
              return (
                <button
                  key={svc.number}
                  type="button"
                  onClick={() => setActiveVisualIdx(idx)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8A96A] text-[#0F3D34]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {svc.number} · {svc.title}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Desktop Interactive Hairline List (No Card Boxes!) */}
            <div className="hidden lg:block lg:col-span-5 divide-y divide-white/12 border-t border-b border-white/12">
              {VISUAL_SERVICES.map((svc, idx) => {
                const isActive = activeVisualIdx === idx;
                return (
                  <button
                    key={svc.number}
                    type="button"
                    onMouseEnter={() => setActiveVisualIdx(idx)}
                    onClick={() => setActiveVisualIdx(idx)}
                    className="w-full text-left py-5 px-2 flex items-center justify-between gap-4 group cursor-pointer transition-colors"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono-tech text-xs font-bold transition-colors ${
                          isActive ? 'text-[#C8A96A]' : 'text-white/45 group-hover:text-white'
                        }`}
                      >
                        {svc.number}
                      </span>
                      <div>
                        <div
                          className={`font-display text-2xl font-bold transition-transform duration-300 ${
                            isActive
                              ? 'text-[#C8A96A] translate-x-2'
                              : 'text-white group-hover:translate-x-1'
                          }`}
                        >
                          {svc.title}
                        </div>
                        <div className="text-xs text-white/60 mt-0.5">{svc.subtitle}</div>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? 'text-[#C8A96A] translate-x-0.5 -translate-y-0.5'
                          : 'text-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Animated Visual Stage (Non-Boxy Full-Bleed Mask Reveal Photography!) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVisual.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.35)] border border-white/15">
                    <motion.img
                      key={activeVisual.image}
                      src={activeVisual.image}
                      alt={activeVisual.title}
                      initial={{ scale: 1.07 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="hidden sm:block absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(15,61,52,0) 48%, rgba(9,36,31,0.88) 100%)',
                      }}
                    />
                    <div className="hidden sm:flex absolute inset-x-5 bottom-5 flex-wrap items-end justify-between gap-3">
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#C8A96A] font-bold">
                          {activeVisual.number} · {activeVisual.subtitle}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                          {activeVisual.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(activeVisual.title)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A96A] hover:bg-white text-[#0F3D34] px-4 py-2 text-xs font-bold transition-colors cursor-pointer shadow-lg"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile clean title & CTA below photo so photo stays 100% unobstructed */}
                  <div className="sm:hidden flex items-start justify-between gap-3 pt-1">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A96A] font-bold">
                        {activeVisual.number} · {activeVisual.subtitle}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold uppercase text-white mt-0.5">
                        {activeVisual.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(activeVisual.title)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#C8A96A] text-[#0F3D34] px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                    <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                      {activeVisual.description}
                    </p>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      {activeVisual.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/20 bg-white/8 px-3 py-1 text-[11px] font-mono-tech text-[#E6F0E9]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Complete Support & Specializations Strip */}
          <div className="mt-16 pt-8 border-t border-white/15">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#C8A96A] font-bold">
                Also Included Under One Roof
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICES.filter((s) =>
                  ['Approval Plan', 'Renovation', 'Consulting', 'Loan Facility'].includes(s.title)
                ).map((extra) => (
                  <button
                    key={extra.number}
                    type="button"
                    onClick={() => onOpenQuote(extra.title)}
                    className="rounded-full bg-white/10 hover:bg-[#C8A96A] hover:text-[#0F3D34] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    {extra.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden pt-2">
              <div className="flex w-max gap-3 animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
                {[...WE_TAKE_UP, ...WE_TAKE_UP].map((item, idx) => (
                  <button
                    key={`${item}-${idx}`}
                    type="button"
                    onClick={() => onOpenQuote(item)}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white hover:text-[#0F3D34] border border-white/15 px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
