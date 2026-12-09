import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

import { RouteId } from './data/siteData';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SignatureSection } from './components/SignatureSection';
import { DualTrackSection } from './components/DualTrackSection';
import { HelmetsGallery } from './components/HelmetsGallery';
import { SocialsAndPartners } from './components/SocialsAndPartners';
import { Footer } from './components/Footer';
import { OnTrackPage } from './pages/OnTrackPage';
import { OffTrackPage } from './pages/OffTrackPage';

gsap.registerPlugin(ScrollTrigger);

const ROUTE_TITLES: Record<RouteId, string> = {
  home: 'LANDO NORRIS',
  'on-track': 'ON TRACK',
  'off-track': 'OFF TRACK'
};

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [route, setRoute] = useState<RouteId>('home');
  const [transitioning, setTransitioning] = useState<RouteId | null>(null);
  const [isDarkHeader, setIsDarkHeader] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced to GSAP ticker & ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Adaptive header contrast based on underlying dark immersive sections
  useEffect(() => {
    const checkHeaderTheme = () => {
      const darkSections = document.querySelectorAll<HTMLElement>('[data-header-theme="dark"]');
      let overDark = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 68 && rect.bottom >= 68) {
          overDark = true;
        }
      });
      setIsDarkHeader(overDark);
    };

    checkHeaderTheme();
    window.addEventListener('scroll', checkHeaderTheme, { passive: true });
    return () => window.removeEventListener('scroll', checkHeaderTheme);
  }, [route]);

  const handleNavigate = (targetRoute: RouteId, hash?: string) => {
    if (targetRoute === route && hash) {
      const targetEl = document.getElementById(hash);
      if (targetEl && lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, { offset: -20 });
      }
      return;
    }

    if (targetRoute === route && !hash) {
      lenisRef.current?.scrollTo(0);
      return;
    }

    setTransitioning(targetRoute);
    window.setTimeout(() => {
      setRoute(targetRoute);
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();

      if (hash) {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el && lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -20 });
          }
        }, 120);
      }

      window.setTimeout(() => {
        setTransitioning(null);
      }, 320);
    }, 420);
  };

  return (
    <>
      <CustomCursor />

      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        isDarkHeader={isDarkHeader}
      />

      {/* Lime Curtain Page Transition */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            className="page-wipe"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{
              clipPath: 'inset(0% 0% 0% 0%)',
              transition: { duration: 0.42, ease: [0.65, 0.05, 0, 1] }
            }}
            exit={{
              clipPath: 'inset(0% 0% 100% 0%)',
              transition: { duration: 0.48, ease: [0.65, 0.05, 0, 1] }
            }}
          >
            <span className="page-wipe__label">{ROUTE_TITLES[transitioning]}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {route === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <SignatureSection />
            <DualTrackSection onNavigate={handleNavigate} />
            <HelmetsGallery />
            <SocialsAndPartners />
          </>
        )}

        {route === 'on-track' && <OnTrackPage />}

        {route === 'off-track' && <OffTrackPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </>
  );
};

export default App;
