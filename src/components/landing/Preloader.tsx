"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const ringRef = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a simulated loading object
      const loaderState = { val: 0 };
      
      const tl = gsap.timeline({
        onComplete: () => {
          // Final exit animation: slide the preloader up out of view
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 1.2,
            ease: "expo.inOut",
            onComplete: onComplete
          });
          // Also push the text down a bit as it exits
          gsap.to(counterRef.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.in"
          });
        }
      });

      // Animate the simulated progress value
      tl.to(loaderState, {
        val: 100,
        duration: 2.5, // 2.5 seconds to load
        ease: "power4.inOut",
        onUpdate: () => {
          setProgress(Math.round(loaderState.val));
        }
      });

      // Animate the geometric rings infinitely
      gsap.to(ringRef.current, {
        rotation: 360,
        scale: 1.2,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      gsap.to(ring2Ref.current, {
        rotation: -360,
        scale: 0.8,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden font-sans"
    >
      {/* Geometric background animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div ref={ringRef} className="w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] border-[1px] border-white rounded-full absolute" />
        <div ref={ring2Ref} className="w-[100vw] h-[100vw] md:w-[60vw] md:h-[60vw] border-[1px] border-white/50 rounded-full absolute border-dashed" />
      </div>

      {/* Background grain or texture can go here */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')] bg-repeat" />

      <div ref={counterRef} className="flex flex-col items-center justify-center relative z-10">
        <h1 className="text-[20vw] md:text-[15vw] font-black tracking-tighter leading-none mix-blend-difference tabular-nums">
          {progress}<span className="text-[10vw] md:text-[8vw] text-white/50">%</span>
        </h1>
        <p className="text-sm md:text-base tracking-[0.4em] uppercase text-white/50 mt-4 animate-pulse">
          Initializing System
        </p>
      </div>
    </div>
  );
}
