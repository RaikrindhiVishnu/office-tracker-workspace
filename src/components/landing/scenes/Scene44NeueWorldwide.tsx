"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene44NeueWorldwide() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text scale and fade in
      gsap.fromTo(".neue-worldwide-text",
        { scale: 0.8, opacity: 0, rotate: 2 },
        {
          scale: 1, opacity: 1, rotate: -2,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Bottom block slide up
      gsap.fromTo(".neue-worldwide-block",
        { y: 100, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 40%",
            toggleActions: "play reverse play reverse"
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full relative overflow-hidden bg-[#70C6D8] flex flex-col pt-32 pb-16">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>

      <div className="relative z-10 flex items-center justify-center px-4 sm:px-10 lg:px-20">
        <h2 className="neue-worldwide-text text-[#FA4500] text-[18vw] leading-[0.8] font-bold tracking-[-0.04em] text-center w-full transform -rotate-2">
          Already in Use,<br />Worldwide!
        </h2>
      </div>
    </section>
  );
}
