import React, { useState } from 'react';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_INFO } from '../data/sriJayamData';

const NAV_LINKS = [
  { label: 'Process', href: '#hero-scrub' },
  { label: 'Services', href: '#services' },
  { label: '3D Villa', href: '#villa-3d' },
  { label: 'Stages', href: '#stages' },
  { label: 'Packages', href: '#packages' },
  { label: 'Checklist', href: '#before-you-build' },
];

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#0F3D34]/10 shadow-[0_4px_20px_rgba(15,61,52,0.04)]">
      <nav className="max-w-7xl mx-auto h-14 px-4 sm:px-6 flex items-center justify-between gap-4">
        <a
          href="#hero-scrub"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero-scrub');
          }}
          className="shrink-0"
        >
          <BrandLogo variant="dark" compact />
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="text-[13px] font-semibold text-[#121816]/75 hover:text-[#0F3D34] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#0F3D34]/15 bg-[#F7F6F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0F3D34] hover:border-[#0F3D34]/45 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#134E43]" />
            <span>{BRAND_INFO.phone}</span>
          </a>

          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D34] hover:bg-[#134E43] text-white px-4 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer shadow-sm"
          >
            <span>Get Estimate</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A96A]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full text-[#0F3D34] hover:bg-[#E6F0E9] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0F3D34]/10 bg-white px-4 py-3 flex flex-col gap-1 shadow-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-[#121816] hover:bg-[#F7F6F1]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
            className="mt-2 px-4 py-2.5 rounded-xl bg-[#0F3D34] text-white text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#C8A96A]" />
            Call {BRAND_INFO.phone}
          </a>
        </div>
      )}
    </header>
  );
};
