"use client";

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PublicNavbar from "@/components/public/PublicNavbar";
import SceneContainer from '@/components/landing/SceneContainer';
import Preloader from '@/components/landing/Preloader';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TourPage() {
  const lenisRef = useRef<Lenis | null>(null);
  const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);

  useEffect(() => {
    // Only initialize Lenis after the fast preloader finishes to avoid hydration/pin errors
    if (!isPreloaderComplete) {
      document.body.style.overflow = 'hidden';
      return;
    }

    document.body.style.overflow = ''; // Reset

    const lenis = new Lenis({
      duration: 1.5, // Increased for a smoother, softer feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Classic smooth easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    // Synchronize Lenis scrolling with GSAP's ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, [isPreloaderComplete]);

  return (
    <div className="bg-[#F2F2F2] min-h-screen text-slate-900 overflow-clip">
      {!isPreloaderComplete && (
        <Preloader onComplete={() => setIsPreloaderComplete(true)} />
      )}

      <div 
        className="fixed top-0 left-0 w-full z-[100] transition-opacity duration-700"
        style={{ opacity: isPreloaderComplete ? 1 : 0 }}
      >
        <PublicNavbar />
      </div>

      <main className="w-full">
        <SceneContainer isReady={isPreloaderComplete} />
      </main>
    </div>
  );
}
