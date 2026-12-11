import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND_INFO, HERO_STAGES } from '../data/sriJayamData';
import { BrandLogo } from './BrandLogo';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 130;

function frameUrl(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0');
  return `/frames/frame_${num}.webp`;
}

interface ScrollHeroProps {
  onOpenQuote: () => void;
}

export const ScrollHero: React.FC<ScrollHeroProps> = ({ onOpenQuote }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapsRef = useRef<(ImageBitmap | HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetProgressRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  const [progress, setProgress] = useState(0);
  // Auto-play by default on mobile so touch scrolling stays 100% natural with zero scroll-trap
  const [autoPlay, setAutoPlay] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const drawFrame = (frameIndexFloat: number, force = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const desiredIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(frameIndexFloat)));
    if (!force && lastDrawnFrameRef.current === desiredIdx) return;

    let source = bitmapsRef.current[desiredIdx];
    if (!source) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        if (desiredIdx - offset >= 0 && bitmapsRef.current[desiredIdx - offset]) {
          source = bitmapsRef.current[desiredIdx - offset];
          break;
        }
        if (desiredIdx + offset < TOTAL_FRAMES && bitmapsRef.current[desiredIdx + offset]) {
          source = bitmapsRef.current[desiredIdx + offset];
          break;
        }
      }
    }

    if (!source) return;

    const srcW = source instanceof ImageBitmap ? source.width : source.naturalWidth;
    const srcH = source instanceof ImageBitmap ? source.height : source.naturalHeight;
    if (!srcW || !srcH) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
    const offsetY = drawH > targetH ? (targetH - drawH) * 0.22 : (targetH - drawH) / 2;

    ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = desiredIdx;
  };

  useEffect(() => {
    let cancelled = false;

    const loadSingle = async (idx: number) => {
      if (cancelled) return;
      const url = frameUrl(idx);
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
        Math.min(TOTAL_FRAMES - 1, Math.round((i / 13) * (TOTAL_FRAMES - 1)))
      ).filter((idx) => idx !== 0);
      await Promise.all(keyframes.map(loadSingle));

      const rest: number[] = [];
      for (let i = 1; i < TOTAL_FRAMES; i += 1) {
        if (!keyframes.includes(i)) rest.push(i);
      }

      const batchSize = 18;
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

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isDesktop = window.innerWidth >= 768;
    let st: ScrollTrigger | null = null;

    if (isDesktop) {
      st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          if (!autoPlay) {
            targetProgressRef.current = self.progress;
            setProgress(self.progress);
          }
        },
      });
    }

    const handleResize = () => drawFrame(currentFrameRef.current, true);
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (autoPlay) {
        const next = (targetProgressRef.current + dt / 9.2) % 1;
        targetProgressRef.current = next;
        setProgress(next);
      }

      const desiredFrame = targetProgressRef.current * (TOTAL_FRAMES - 1);
      const alpha = 1 - Math.exp(-15 * dt);
      currentFrameRef.current += (desiredFrame - currentFrameRef.current) * alpha;
      drawFrame(currentFrameRef.current);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      st?.kill();
    };
  }, [autoPlay]);

  const activeStageIndex = Math.min(
    HERO_STAGES.length - 1,
    Math.max(
      0,
      HERO_STAGES.findIndex((s) => progress >= s.range[0] && progress <= s.range[1])
    )
  );
  const activeStage = HERO_STAGES[activeStageIndex];

  const handleStageTap = (seekProgress: number) => {
    if (window.innerWidth < 768) {
      setAutoPlay(false);
      targetProgressRef.current = seekProgress;
      setProgress(seekProgress);
      return;
    }
    setAutoPlay(false);
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const top = section.offsetTop + scrollable * seekProgress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    /* On mobile: natural single-screen flow (zero sticky scroll trap!). On desktop: 360vh scroll-scrub cinema */
    <section id="hero-scrub" ref={sectionRef} className="relative md:h-[360vh] bg-white">
      <div className="md:sticky md:top-0 md:h-[100dvh] w-full pt-14 flex flex-col md:block overflow-hidden bg-white">
        {/* ================= MOBILE EDITORIAL HEADER ================= */}
        <div className="md:hidden px-4 pt-4 pb-3.5 bg-white">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase tracking-wider text-[#134E43] font-bold">
              <MapPin className="w-3 h-3 text-[#C8A96A]" />
              {BRAND_INFO.shortLocation}
            </span>
            <span className="font-mono-tech text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E6F0E9] text-[#0F3D34]">
              From ₹1,999/sq.ft
            </span>
          </div>
          <h1 className="mt-2 font-display text-[28px] font-extrabold uppercase text-[#0F3D34] leading-[1.04]">
            {BRAND_INFO.tagline}
          </h1>
          <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">
            {BRAND_INFO.subTagline} · Vastu-planned homes &amp; turnkey builds.
          </p>
        </div>

        {/* ================= VILLA TIME-LAPSE CANVAS (Crisp 4:3 on mobile, 100% full screen on desktop) ================= */}
        <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full">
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

        {/* ================= MOBILE STAGE SWITCHER & CTA (No Sticky Lock!) ================= */}
        <div className="md:hidden bg-[#F7F6F1] border-t border-b border-[#0F3D34]/12 px-4 py-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono-tech text-[10px] font-bold bg-[#0F3D34] text-[#C8A96A] px-2 py-0.5 rounded-full">
                {activeStage.code}
              </span>
              <span className="font-display text-sm font-bold uppercase text-[#0F3D34] truncate">
                {activeStage.title}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white border border-[#0F3D34]/15 px-3 py-1 text-[11px] font-semibold text-[#0F3D34] cursor-pointer"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current text-[#134E43]" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {HERO_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageTap(stage.seekProgress)}
                  className={`py-1.5 px-1 rounded-xl text-center transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#0F3D34] text-white border-[#0F3D34]'
                      : 'bg-white text-[#121816]/75 border-[#0F3D34]/10'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] font-bold">{stage.code}</div>
                  <div className="text-[10px] font-medium truncate">
                    {stage.title.split(' ')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenQuote}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F3D34] text-white py-3 text-xs font-bold shadow-sm cursor-pointer"
          >
            <span>Get Free Site Estimate</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A96A]" />
          </button>
        </div>
      </div>
    </section>
  );
};
