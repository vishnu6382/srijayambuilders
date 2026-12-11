import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND_INFO, HERO_STAGES } from '../data/sriJayamData';
import { BrandLogo } from './BrandLogo';

const DESKTOP_FRAMES = 130;
const MOBILE_FRAMES = 80;

function frameUrl(index: number, isMobile: boolean): string {
  const max = isMobile ? MOBILE_FRAMES : DESKTOP_FRAMES;
  const folder = isMobile ? 'frames-mobile' : 'frames';
  const num = String(Math.min(max, Math.max(1, index + 1))).padStart(3, '0');
  return `/${folder}/frame_${num}.webp`;
}

interface ScrollHeroProps {
  onOpenQuote: () => void;
}

export const ScrollHero: React.FC<ScrollHeroProps> = ({ onOpenQuote }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isMobileRef = useRef(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const totalFrames = isMobileRef.current ? MOBILE_FRAMES : DESKTOP_FRAMES;

  const bitmapsRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(
    new Array(DESKTOP_FRAMES).fill(null)
  );
  const targetProgressRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const autoPlayRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    autoPlayRef.current = autoPlay;
  }, [autoPlay]);

  const drawFrame = (frameIndexFloat: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const count = isMobileRef.current ? MOBILE_FRAMES : DESKTOP_FRAMES;
    const desiredIdx = Math.min(count - 1, Math.max(0, Math.round(frameIndexFloat)));
    if (!force && lastDrawnFrameRef.current === desiredIdx) return;

    let source = bitmapsRef.current[desiredIdx];
    if (!source) {
      for (let offset = 1; offset < count; offset += 1) {
        if (desiredIdx - offset >= 0 && bitmapsRef.current[desiredIdx - offset]) {
          source = bitmapsRef.current[desiredIdx - offset];
          break;
        }
        if (desiredIdx + offset < count && bitmapsRef.current[desiredIdx + offset]) {
          source = bitmapsRef.current[desiredIdx + offset];
          break;
        }
      }
    }

    if (!source) return;

    const srcW = source instanceof ImageBitmap ? source.width : source.naturalWidth;
    const srcH = source instanceof ImageBitmap ? source.height : source.naturalHeight;
    if (!srcW || !srcH) return;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobileRef.current ? 1.75 : 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const targetW = Math.max(1, Math.floor(rect.width * dpr));
    const targetH = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);

    // Edge-to-edge cover centered cleanly on the 3-story villa
    const scale = Math.max(targetW / srcW, targetH / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const offsetX = (targetW - drawW) / 2;
    const offsetY = drawH > targetH ? (targetH - drawH) * 0.28 : (targetH - drawH) / 2;

    ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = desiredIdx;
  };

  useEffect(() => {
    let cancelled = false;
    const mobile = isMobileRef.current;
    const count = mobile ? MOBILE_FRAMES : DESKTOP_FRAMES;

    const loadSingle = async (idx: number) => {
      if (cancelled) return;
      const url = frameUrl(idx, mobile);
      try {
        const res = await fetch(url);
        const blob = await res.blob();
        if (cancelled) return;
        const bitmap = await createImageBitmap(blob);
        if (cancelled) {
          bitmap.close();
          return;
        }
        bitmapsRef.current[idx] = bitmap;
        if (idx === 0) {
          drawFrame(0, true);
        }
      } catch {
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.src = url;
          img.onload = () => {
            bitmapsRef.current[idx] = img;
            if (idx === 0) drawFrame(0, true);
            resolve();
          };
          img.onerror = () => resolve();
        });
      }
    };

    const run = async () => {
      await loadSingle(0);
      const keyframes = Array.from({ length: 14 }, (_, i) =>
        Math.min(count - 1, Math.round((i / 13) * (count - 1)))
      ).filter((idx) => idx !== 0);
      await Promise.all(keyframes.map(loadSingle));

      const rest: number[] = [];
      for (let i = 1; i < count; i += 1) {
        if (!keyframes.includes(i)) rest.push(i);
      }

      const batchSize = mobile ? 20 : 18;
      for (let i = 0; i < rest.length; i += batchSize) {
        if (cancelled) break;
        await Promise.all(rest.slice(i, i + batchSize).map(loadSingle));
      }
    };

    run();
    return () => {
      cancelled = true;
      bitmapsRef.current.forEach((bmp) => {
        if (bmp && 'close' in bmp) {
          bmp.close();
        }
      });
    };
  }, []);

  // Direct 60/120fps rAF native scroll reader — buttery smooth on mobile touchscreens & desktop
  useEffect(() => {
    const handleResize = () => drawFrame(currentFrameRef.current, true);
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportedPct = -1;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (autoPlayRef.current) {
        targetProgressRef.current = (targetProgressRef.current + dt / 8.5) % 1;
      } else if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
        const scrollRatio = Math.min(1, Math.max(0, -rect.top / scrollable));
        targetProgressRef.current = scrollRatio;
      }

      const pctInt = Math.round(targetProgressRef.current * 100);
      if (pctInt !== lastReportedPct) {
        lastReportedPct = pctInt;
        setProgress(targetProgressRef.current);
      }

      const desiredFrame = targetProgressRef.current * (totalFrames - 1);
      const alpha = 1 - Math.exp(-18 * dt);
      currentFrameRef.current += (desiredFrame - currentFrameRef.current) * alpha;
      drawFrame(currentFrameRef.current);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [totalFrames]);

  const activeStageIndex = Math.min(
    HERO_STAGES.length - 1,
    Math.max(
      0,
      HERO_STAGES.findIndex((s) => progress >= s.range[0] && progress <= s.range[1])
    )
  );
  const activeStage = HERO_STAGES[activeStageIndex];

  const handleStageTap = (seekProgress: number) => {
    setAutoPlay(false);
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const top = section.offsetTop + scrollable * seekProgress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      id="hero-scrub"
      ref={sectionRef}
      className="relative h-[235svh] md:h-[360vh] bg-white"
    >
      <div className="sticky top-14 h-[calc(100svh-56px)] w-full flex flex-col md:block overflow-hidden bg-white">
        {/* ================= MOBILE COMPACT HEADER ================= */}
        <div className="md:hidden shrink-0 px-4 pt-2.5 pb-2.5 bg-white border-b border-[#0F3D34]/10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase tracking-wider text-[#134E43] font-bold">
              <MapPin className="w-3 h-3 text-[#C8A96A]" />
              {BRAND_INFO.shortLocation}
            </span>
            <span className="font-mono-tech text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E6F0E9] text-[#0F3D34]">
              From ₹1,999/sq.ft
            </span>
          </div>
          <h1 className="mt-1 font-display text-[22px] font-extrabold uppercase text-[#0F3D34] leading-[1.06]">
            {BRAND_INFO.tagline}
          </h1>
          {/* Live Scroll Progress Rail on Mobile */}
          <div className="mt-2 h-[3px] w-full bg-[#0F3D34]/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#0F3D34] to-[#C8A96A]"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
        </div>

        {/* ================= FULL-WIDTH VILLA SCROLL-SCRUB CANVAS ================= */}
        <div className="relative flex-1 min-h-0 md:w-full md:h-full">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block"
            aria-label="Full-screen construction time-lapse of Sri Jayam Builders modern villa"
          />

          {/* Desktop Top-Sky Brand Crest */}
          <div className="hidden md:flex absolute top-3 inset-x-6 z-20 items-start justify-between pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/88 backdrop-blur-md border border-[#0F3D34]/12 px-3.5 py-1.5 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#C8A96A]" />
              <span className="font-mono-tech text-[11px] font-semibold text-[#0F3D34]">
                {BRAND_INFO.shortLocation}
              </span>
            </div>

            <div className="pointer-events-auto flex flex-col items-center text-center rounded-2xl bg-white/86 backdrop-blur-md border border-[#0F3D34]/12 px-7 py-2.5 shadow-[0_10px_35px_rgba(15,61,52,0.10)]">
              <BrandLogo variant="dark" compact />
              <h1 className="mt-1 font-display text-xl lg:text-2xl font-extrabold uppercase tracking-tight text-[#0F3D34] leading-none">
                {BRAND_INFO.tagline}
              </h1>
              <div className="mt-1 font-mono-tech text-[9.5px] uppercase tracking-[0.22em] text-[#134E43] font-semibold">
                {BRAND_INFO.subTagline}
              </div>
            </div>

            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#0F3D34]/92 backdrop-blur-md border border-white/15 px-3.5 py-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]" />
              <span className="font-mono-tech text-[11px] font-bold text-white">
                Packages from ₹1,999/sq.ft
              </span>
            </div>
          </div>

          {/* Desktop Bottom Actions */}
          <div className="hidden md:flex absolute inset-x-6 bottom-4 z-20 items-center justify-between pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-white/92 backdrop-blur-md border border-[#0F3D34]/12 px-4 py-2 shadow-lg">
              <span className="font-mono-tech text-[10px] font-bold bg-[#0F3D34] text-[#C8A96A] px-2 py-0.5 rounded-full">
                {activeStage.code}
              </span>
              <span className="text-xs font-bold uppercase tracking-wide text-[#0F3D34]">
                {activeStage.title}
              </span>
              <span className="text-[#0F3D34]/25">|</span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#134E43]">
                <ArrowDown className="w-3 h-3 animate-bounce text-[#C8A96A]" />
                Scroll
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-2.5 mr-14">
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/94 hover:bg-[#E6F0E9] backdrop-blur-md border border-[#0F3D34]/15 px-4 py-2 text-xs font-bold text-[#0F3D34] shadow-lg transition-colors cursor-pointer"
              >
                {autoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause Build</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-[#134E43]" />
                    <span>Play Time-Lapse</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3D34] hover:bg-[#134E43] text-white px-5 py-2 text-xs font-bold shadow-lg transition-colors cursor-pointer"
              >
                <span>Get Free Estimate</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A96A]" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= MOBILE LIVE STAGE & CONTROLS DOCK ================= */}
        <div className="md:hidden shrink-0 bg-[#F7F6F1] border-t border-[#0F3D34]/12 px-4 py-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono-tech text-[10px] font-bold bg-[#0F3D34] text-[#C8A96A] px-2 py-0.5 rounded-full">
                {activeStage.code}
              </span>
              <span className="font-display text-sm font-bold uppercase text-[#0F3D34] truncate">
                {activeStage.title}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase text-[#134E43] font-semibold shrink-0">
              <ArrowDown className="w-3 h-3 animate-bounce text-[#C8A96A]" />
              Scroll
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {HERO_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageTap(stage.seekProgress)}
                  className={`py-1.5 px-1 rounded-lg text-center transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#0F3D34] text-white border-[#0F3D34]'
                      : 'bg-white text-[#121816]/75 border-[#0F3D34]/10'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] font-bold">{stage.code}</div>
                  <div className="text-[9.5px] font-medium truncate">
                    {stage.title.split(' ')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenQuote}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F3D34] text-white py-2.5 text-xs font-bold shadow-sm cursor-pointer"
            >
              <span>Get Free Site Estimate</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A96A]" />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white border border-[#0F3D34]/15 px-3.5 py-2.5 text-xs font-semibold text-[#0F3D34] cursor-pointer"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-[#134E43]" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
