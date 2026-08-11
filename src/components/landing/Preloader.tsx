"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Building2 } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Just a very fast fade out after a tiny delay to allow components to mount
      const tl = gsap.timeline({
        delay: 0.2, // Tiny delay just to ensure DOM is ready
        onComplete: () => onComplete(),
      });

      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#F2F2F2] text-slate-900 overflow-hidden font-sans"
    >
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-12 h-12 bg-[#1A1A1A] text-white rounded-xl flex items-center justify-center shadow-lg">
          <Building2 className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-black tracking-tight uppercase">
          Office Tracker
        </h1>
      </div>
    </div>
  );
}
