"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene1cImageReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=250%", // 2.5 screens of scrolling
          pin: true,
          scrub: 1, // Smooth scrubbing
        }
      });

      // 1. Expand the image container to full screen
      tl.to(imageContainerRef.current, {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      // 2. Parallax zoom out the image itself for a cinematic feel
      tl.to(imageRef.current, {
        scale: 1,
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      // 3. Fade in dark overlay
      tl.to(overlayRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: "power2.inOut"
      }, 0.5);

      // 4. Fade and slide up the typography
      tl.to(textRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out"
      }, 0.6);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full">
      <section ref={containerRef} className="h-screen w-full bg-transparent relative overflow-hidden flex items-center justify-center border-y border-white/5">
      
      {/* Centered Image Container that starts small */}
      <div 
        ref={imageContainerRef} 
        className="relative overflow-hidden flex items-center justify-center border border-white/10"
        style={{
          width: "30vw",
          height: "40vh",
          borderRadius: "40px"
        }}
      >
        <img 
          ref={imageRef}
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560&auto=format&fit=crop" 
          alt="Modern Abstract Office Architecture" 
          className="absolute inset-0 w-full h-full object-cover"
          style={{ scale: 1.5 }}
        />
        
        {/* Dark gradient overlay that fades in */}
        <div 
          ref={overlayRef}
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0a0a0a]/90 opacity-0 pointer-events-none" 
        />
      </div>

      {/* Typography that reveals after expansion */}
      <div 
        ref={textRef} 
        className="absolute bottom-[15%] left-0 w-full z-10 text-center px-4 max-w-5xl mx-auto opacity-0 translate-y-24 pointer-events-none"
      >
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter mb-4 sm:mb-6 leading-none">
          A seamless experience.
        </h2>
        <p className="text-lg sm:text-xl md:text-3xl text-white/70 font-medium">
          Designed for humans, engineered for performance.
        </p>
      </div>

      </section>
    </div>
  );
}