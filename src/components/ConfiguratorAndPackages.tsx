import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ArrowUpRight, Calculator, Check } from 'lucide-react';
import {
  BRAND_INFO,
  PACKAGES,
  PACKAGE_SPECS,
  type PackageSpecRow,
} from '../data/sriJayamData';

const BUILD_TYPES = [
  { id: 'new-home', num: '01', label: 'New Independent Home / Villa', note: 'Custom architectural plan, Vastu & turnkey build' },
  { id: 'renovation', num: '02', label: 'Home Renovation & Extension', note: 'Structural upgrades, extra floor & modern facade' },
  { id: 'commercial', num: '03', label: 'Commercial Building / Complex', note: 'Shops, showrooms & multi-use commercial spaces' },
  { id: 'interior', num: '04', label: 'Modular Kitchen & Vastu Interiors', note: 'Custom joinery, lighting & interior finishes' },
];

const SPEC_CATEGORIES: Array<'All' | PackageSpecRow['category']> = [
  'All',
  'Structure',
  'MEP & Bath',
  'Finishes',
  'Doors & Joinery',
];

interface ConfiguratorAndPackagesProps {
  onOpenQuote: (preselectedType?: string) => void;
}

export const ConfiguratorAndPackages: React.FC<ConfiguratorAndPackagesProps> = ({
  onOpenQuote,
}) => {
  const [buildType, setBuildType] = useState(BUILD_TYPES[0]);
  const [selectedPkgId, setSelectedPkgId] = useState<'basic' | 'standard' | 'premium'>('standard');
  const [sqft, setSqft] = useState(1500);
  const [specCategory, setSpecCategory] = useState<'All' | PackageSpecRow['category']>('All');
  const [diffOnly, setDiffOnly] = useState(false);

  const selectedPkg = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[1],
    [selectedPkgId]
  );

  const totalCost = sqft * selectedPkg.pricePerSqFt;
  const formattedLakhs = (totalCost / 100000).toFixed(2);

  const filteredSpecs = useMemo(() => {
    return PACKAGE_SPECS.filter((row) => {
      if (specCategory !== 'All' && row.category !== specCategory) return false;
      if (diffOnly && row.basic === row.standard && row.standard === row.premium) return false;
      return true;
    });
  }, [specCategory, diffOnly]);

  const whatsappHref = useMemo(() => {
    const msg = `Hello Sri Jayam Builders! I'm interested in "${buildType.label}" (${sqft.toLocaleString('en-IN')} sq.ft) with the ${selectedPkg.name} package (₹${selectedPkg.pricePerSqFt.toLocaleString('en-IN')}/sq.ft — approx. ₹${formattedLakhs} Lakhs). Please share a detailed estimate.`;
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [buildType.label, sqft, selectedPkg, formattedLakhs]);

  return (
    <section id="packages" className="bg-white text-[#121816] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#0F3D34]/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
            Construction Budget Calculator
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase text-[#121816] leading-[1.02]">
            Plan your build &amp; estimate cost.
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-wider text-neutral-500 mb-3 font-semibold">
                  01. Select Project Type
                </div>
                <div className="divide-y divide-[#0F3D34]/10 border-t border-b border-[#0F3D34]/10">
                  {BUILD_TYPES.map((item) => {
                    const active = buildType.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setBuildType(item)}
                        className="w-full text-left py-4 px-2 flex items-center justify-between gap-4 cursor-pointer group transition-colors"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono-tech text-xs font-bold ${
                              active ? 'text-[#0F3D34]' : 'text-neutral-400'
                            }`}
                          >
                            {item.num}
                          </span>
                          <div>
                            <div
                              className={`font-display text-lg font-bold transition-transform ${
                                active ? 'text-[#0F3D34] translate-x-1.5' : 'text-[#121816] group-hover:translate-x-1'
                              }`}
                            >
                              {item.label}
                            </div>
                            <div className="text-xs text-neutral-500 mt-0.5">{item.note}</div>
                          </div>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                            active
                              ? 'bg-[#0F3D34] border-[#0F3D34] text-white'
                              : 'border-[#0F3D34]/20 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-neutral-600 font-semibold">
                    02. Built-up Area (sq.ft)
                  </span>
                  <span className="font-mono-tech text-3xl font-bold text-[#0F3D34]">
                    {sqft.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-neutral-500">sq.ft</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={600}
                  max={5000}
                  step={50}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  aria-label="Built-up area in square feet"
                  className="w-full accent-[#0F3D34] cursor-pointer"
                />
                <div className="mt-2 flex justify-between text-[11px] font-mono-tech text-neutral-500">
                  <span>600 sq.ft</span>
                  <span>1,500 sq.ft</span>
                  <span>3,000 sq.ft</span>
                  <span>5,000 sq.ft</span>
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-xs uppercase tracking-wider text-neutral-500 mb-3 font-semibold">
                  03. Choose Construction Package
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl bg-[#F7F6F1] p-1.5 border border-[#0F3D34]/12">
                  {PACKAGES.map((pkg) => {
                    const active = pkg.id === selectedPkgId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`relative text-left rounded-xl p-4 transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-[#121816] hover:text-[#0F3D34]'
                        }`}
                      >
                        {active && (
                          <motion.div
                            layoutId="active-pkg-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-[#0F3D34] shadow-md"
                          />
                        )}
                        <div className="relative z-10">
                          <div
                            className={`font-mono-tech text-[10px] uppercase tracking-wider font-semibold ${
                              active ? 'text-[#C8A96A]' : 'text-[#134E43]'
                            }`}
                          >
                            {pkg.badge}
                          </div>
                          <div className="mt-1 font-display text-lg font-bold">{pkg.name}</div>
                          <div className="mt-0.5 font-mono-tech text-lg font-bold">
                            ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}
                            <span
                              className={`text-[11px] font-normal ml-1 ${
                                active ? 'text-white/80' : 'text-neutral-500'
                              }`}
                            >
                              /sq.ft
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Estimate Card: Deep Emerald #0F3D34 with Warm Brass Highlight */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] bg-[#0F3D34] text-white p-7 sm:p-8 shadow-[0_24px_60px_rgba(15,61,52,0.18)]">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#C8A96A] font-bold">
                    Estimated Project Scope
                  </span>
                  <Calculator className="w-4 h-4 text-[#C8A96A]" />
                </div>

                <div className="mt-5 space-y-3.5 text-sm">
                  <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-white/70">Project Type</span>
                    <span className="font-semibold text-white text-right">{buildType.label}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-white/70">Built-up Area</span>
                    <span className="font-mono-tech font-bold text-[#C8A96A]">
                      {sqft.toLocaleString('en-IN')} sq.ft
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-white/70">Selected Tier</span>
                    <span className="font-semibold text-white">
                      {selectedPkg.name} (₹{selectedPkg.pricePerSqFt.toLocaleString('en-IN')}/sq.ft)
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-white/70">Location</span>
                    <span className="font-semibold">{BRAND_INFO.shortLocation}</span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-white text-[#121816] p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#134E43] font-bold">
                    Estimated Construction Cost
                  </div>
                  <motion.div
                    key={formattedLakhs}
                    initial={{ opacity: 0.5, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 font-display text-4xl sm:text-5xl font-extrabold text-[#0F3D34]"
                  >
                    ₹{formattedLakhs} Lakhs
                  </motion.div>
                  <div className="mt-1 font-mono-tech text-[11px] text-neutral-600">
                    Exact total: ₹{totalCost.toLocaleString('en-IN')} · Customizable brands
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8A96A] hover:bg-white text-[#0F3D34] px-5 py-3.5 text-sm font-bold transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Estimate on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(
                        `${buildType.label} — ${sqft} sq.ft (${selectedPkg.name} ₹${selectedPkg.pricePerSqFt}/sq.ft)`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white/12 hover:bg-white/20 text-white px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Book Free Site Visit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Package Matrix (Crisp White Table, Soft Mint/Cream Header — Low Green Footprint!) */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#134E43] font-bold">
                Choose Your Plan · Complete Brand Transparency
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121816]">
                Our packages, material by material.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SPEC_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSpecCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    specCategory === cat
                      ? 'bg-[#0F3D34] text-white'
                      : 'bg-[#F7F6F1] text-[#121816] border border-[#0F3D34]/12 hover:border-[#0F3D34]'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setDiffOnly((v) => !v)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  diffOnly
                    ? 'bg-[#C8A96A] text-[#121816] border-[#C8A96A]'
                    : 'bg-white text-[#0F3D34] border-[#0F3D34]/30'
                }`}
              >
                {diffOnly ? 'Showing Upgrades Only' : 'Highlight Differences'}
              </button>
            </div>
          </div>

          {/* Mobile Clean Single-Tier Spec List (Zero horizontal table scroll on mobile!) */}
          <div className="md:hidden space-y-4">
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#F7F6F1] p-1.5 border border-[#0F3D34]/12">
              {PACKAGES.map((pkg) => {
                const active = pkg.id === selectedPkgId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`rounded-xl py-2.5 px-2 text-center transition-colors cursor-pointer ${
                      active ? 'bg-[#0F3D34] text-white shadow-sm' : 'text-[#121816]'
                    }`}
                  >
                    <div className="font-display text-xs font-bold">{pkg.name}</div>
                    <div className="font-mono-tech text-[11px] font-bold mt-0.5">
                      ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border border-[#0F3D34]/12 divide-y divide-[#0F3D34]/10">
              {filteredSpecs.map((row) => (
                <div key={row.item} className="p-3.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F3D34]">{row.item}</span>
                    <span className="font-mono-tech text-[9px] uppercase text-neutral-400">
                      {row.category}
                    </span>
                  </div>
                  <div className="text-xs text-[#121816] font-medium">
                    {selectedPkgId === 'basic'
                      ? row.basic
                      : selectedPkgId === 'standard'
                      ? row.standard
                      : row.premium}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Full 3-Column Comparison Matrix */}
          <div className="hidden md:block rounded-3xl bg-white border border-[#0F3D34]/12 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#0F3D34]/12 bg-[#F7F6F1] text-[#121816]">
                    <th className="py-5 px-6 text-xs font-mono-tech uppercase tracking-wider text-neutral-500 w-[22%]">
                      Specification
                    </th>
                    {PACKAGES.map((pkg) => (
                      <th key={pkg.id} className="py-5 px-5 w-[26%]">
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#134E43] font-bold">
                          {pkg.badge}
                        </div>
                        <div className="font-display text-lg font-bold text-[#0F3D34]">{pkg.name}</div>
                        <div className="font-mono-tech text-sm font-bold text-[#121816]">
                          ₹{pkg.pricePerSqFt.toLocaleString('en-IN')}{' '}
                          <span className="text-xs font-normal text-neutral-500">per sq.ft</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F3D34]/10 text-sm">
                  {filteredSpecs.map((row) => (
                    <tr key={row.item} className="hover:bg-[#F7F6F1]/80 transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-[#121816]">
                        <div>{row.item}</div>
                        <div className="font-mono-tech text-[10px] text-neutral-500 uppercase">
                          {row.category}
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-xs sm:text-sm text-neutral-600">
                        {row.basic}
                      </td>
                      <td className="py-3.5 px-5 text-xs sm:text-sm text-[#121816] font-semibold bg-[#E6F0E9]/35">
                        {row.standard}
                      </td>
                      <td className="py-3.5 px-5 text-xs sm:text-sm text-[#0F3D34] font-semibold">
                        {row.premium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
