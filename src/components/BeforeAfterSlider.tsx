import React, { useRef, useState } from 'react';
import { MoveHorizontal, ArrowUpRight, Box } from 'lucide-react';

interface BeforeAfterSliderProps {
  onOpenQuote: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ onOpenQuote }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section id="before-after" className="relative bg-[#F7F6F1] py-20 sm:py-24 px-4 sm:px-8 border-b border-[#0F3D34]/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block font-mono-tech text-[10px] tracking-[0.28em] uppercase bg-[#E6F0E9] text-[#0F3D34] border border-[#0F3D34]/15 px-3 py-1 rounded-full font-bold">
              Before / After Transformation
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#121816] leading-[1.03]">
              From bare RCC structure to your finished dream home.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#villa-3d"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#villa-3d')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F6F1] hover:bg-[#E6F0E9] border border-[#0F3D34]/15 text-[#0F3D34] px-4 py-2 text-xs font-semibold transition-colors"
            >
              <Box className="w-3.5 h-3.5 text-[#134E43]" />
              <span>Inspect in 3D</span>
            </a>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D34] hover:bg-[#134E43] text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Get Free Estimate</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A96A]" />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setDragging(true);
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="relative w-full aspect-[4/3] sm:aspect-video rounded-2xl sm:rounded-3xl overflow-hidden border border-[#0F3D34]/12 shadow-[0_24px_70px_rgba(15,61,52,0.10)] select-none touch-none cursor-ew-resize bg-white"
        >
          <img
            src="/after-villa.jpg"
            alt="Finished modern 3-story villa by Sri Jayam Builders"
            className="absolute inset-0 w-full h-full object-cover sm:object-contain pointer-events-none"
            draggable={false}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src="/before-structure.jpg"
              alt="Bare RCC concrete and brick construction stage"
              className="w-full h-full object-cover sm:object-contain"
              draggable={false}
            />
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_24px_rgba(0,0,0,0.45)]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#0F3D34] border-2 border-[#0F3D34] shadow-2xl flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-3 z-20">
            <span className="rounded-full bg-white/94 backdrop-blur-md px-3 py-1 text-[10px] font-mono-tech uppercase tracking-wider text-[#121816] border border-[#0F3D34]/15 shadow-sm">
              Before · Raw RCC &amp; Brick
            </span>
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 z-20">
            <span className="rounded-full bg-[#0F3D34] px-3 py-1 text-[10px] font-mono-tech uppercase tracking-wider text-white shadow-sm">
              After · Turnkey Villa
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 text-xs text-neutral-600">
          <span className="font-mono-tech uppercase tracking-wider">Drag image or slide</span>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(splitPct)}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Compare before and after construction stage"
            className="w-48 accent-[#0F3D34] cursor-pointer"
          />
          <span className="font-mono-tech text-[#0F3D34] font-bold">
            {Math.round(splitPct)}%
          </span>
        </div>
      </div>
    </section>
  );
};
