import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ScrollHero } from './components/ScrollHero';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { Villa3DExplorer } from './components/Villa3DExplorer';
import { AboutPromiseSection } from './components/AboutPromiseSection';
import { BlueprintStagesSection } from './components/BlueprintStagesSection';
import { ConfiguratorAndPackages } from './components/ConfiguratorAndPackages';
import { ChecklistFaqFooter } from './components/ChecklistFaqFooter';
import { QuoteModal } from './components/QuoteModal';
import { BRAND_INFO } from './data/sriJayamData';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteScope, setQuoteScope] = useState('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Use Lenis smooth wheel ONLY on desktop pointer devices; keep native 120Hz touch scroll on mobile
    const isDesktopPointer = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (!isDesktopPointer) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const openQuote = useCallback((scope?: string) => {
    setQuoteScope(scope ?? '');
    setQuoteModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#121816]">
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0F3D34] via-[#134E43] to-[#C8A96A] z-[60] pointer-events-none"
      />

      <Navbar onOpenQuote={() => openQuote('New Home Construction')} />

      <main>
        <ScrollHero onOpenQuote={() => openQuote('New Home Construction')} />
        <BeforeAfterSlider onOpenQuote={() => openQuote('New Home Construction')} />
        <AboutPromiseSection onOpenQuote={openQuote} />
        <Villa3DExplorer />
        <BlueprintStagesSection />
        <ConfiguratorAndPackages onOpenQuote={openQuote} />
        <ChecklistFaqFooter onOpenQuote={openQuote} />
      </main>

      <QuoteModal
        open={quoteModalOpen}
        initialScope={quoteScope}
        onClose={() => setQuoteModalOpen(false)}
      />

      {/* Floating WhatsApp & Back-to-Top Quick Actions */}
      <div className="fixed right-3 sm:right-4 bottom-4 sm:bottom-10 z-40 flex flex-col items-center gap-2">
        <a
          href={`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
            'Hello Sri Jayam Builders! I would like to discuss my construction project.'
          )}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#134E43] hover:bg-[#0F3D34] text-white border border-white/25 shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8A96A]" />
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#E6F0E9] text-[#0F3D34] border border-[#0F3D34]/20 shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default App;
