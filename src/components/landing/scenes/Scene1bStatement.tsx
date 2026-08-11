"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene1bStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // Background Parallax
      gsap.fromTo(bgRef.current, 
        { scale: 1.1, yPercent: -5 },
        { 
          scale: 1, 
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );

      // Letter Reveal Left
      gsap.fromTo(".char-left",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.03,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );

      // Letter Reveal Right
      gsap.fromTo(".char-right",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.03,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 40%",
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text: string, side: 'left' | 'right') => {
    return text.split('').map((char, i) => (
      <span key={i} className={`inline-block char-${side}`} style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
        {char}
      </span>
    ));
  };

  return (
    <div ref={containerRef} className="w-full h-screen relative overflow-hidden bg-[#0a0a0a]">
      
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center opacity-40 mix-blend-luminosity"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?q=80&w=2938&auto=format&fit=crop')` }}
      />
      
      {/* Vignette / Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90 pointer-events-none" />

      {/* Typography Container */}
      <div className="relative w-full h-full flex flex-col justify-between px-8 md:px-16 lg:px-24 pt-16 pb-32 z-10">
        
        {/* Top Left Text */}
        <div className="self-start mt-0">
          <div className="overflow-hidden py-2">
            <h2 className="text-[9vw] leading-none font-black text-white uppercase tracking-tighter whitespace-nowrap">
              {splitText("EVERY COMPANY", "left")}
            </h2>
          </div>
          <div className="overflow-hidden py-2">
            <h2 className="text-[9vw] leading-none font-black text-white uppercase tracking-tighter whitespace-nowrap">
              {splitText("IS DIFFERENT.", "left")}
            </h2>
          </div>
        </div>

        {/* Bottom Right Text */}
        <div className="self-end mb-12 text-right flex flex-col items-end">
          <div className="overflow-hidden py-2">
            <h2 className="text-[9vw] leading-none font-black text-white uppercase tracking-tighter whitespace-nowrap">
              {splitText("WE ALWAYS", "right")}
            </h2>
          </div>
          <div className="overflow-hidden py-2">
            <h2 className="text-[9vw] leading-none font-black text-white uppercase tracking-tighter whitespace-nowrap">
              {splitText("STAY IN", "right")}
            </h2>
          </div>
          <div className="overflow-hidden py-2">
            <h2 className="text-[9vw] leading-none font-black text-white uppercase tracking-tighter whitespace-nowrap">
              {splitText("TUNE.", "right")}
            </h2>
          </div>
        </div>

      </div>

    </div>
  );
}
