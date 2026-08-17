"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Scene0AwwwardsHeroProps {
  isReady: boolean;
}

export default function Scene0AwwwardsHero({ isReady }: Scene0AwwwardsHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!isReady) return; // Wait for preloader to finish

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Cinematic slow scale down of the background video
      gsap.fromTo(
        videoRef.current,
        { scale: 1.2, filter: "brightness(0.3) blur(10px)" },
        { scale: 1, filter: "brightness(0.5) blur(0px)", duration: 3, ease: "power3.out" }
      );

      // Massive Typography Reveal (Split text effect simulation)
      if (textRef.current) {
        const chars = Array.from(textRef.current.querySelectorAll('.char'));
        tl.fromTo(
          chars,
          { y: 150, opacity: 0, rotateX: -90 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.5,
            stagger: 0.05,
            ease: "expo.out",
            onComplete: () => {
               // Continuous breathing / zoom in-out animation for the text container
               gsap.to(textRef.current, {
                  scale: 1.05,
                  duration: 4,
                  repeat: -1,
                  yoyo: true,
                  ease: "sine.inOut"
               });
            }
          },
          "-=2" // Start slightly before video finish
        );
      }

      // Subtitle Reveal
      tl.fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=1"
      );

      // Scroll Parallax effect
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 200,
        opacity: 0,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  // Utility to split text into spans for animation
  const splitText = (text: string) => {
    return text.split('').map((char, index) => (
      <span key={index} className="char inline-block origin-bottom leading-none">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Cinematic Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://cdn.pixabay.com/video/2021/08/11/84687-586745145_large.mp4"
      />
      
      {/* Gradient Overlay for extra text pop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#050505]" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full h-full">
        {/* We use inline-block for the h1 to prevent flex-wrapping issues */}
        <h1 
          ref={textRef} 
          className="text-[12vw] md:text-[8vw] font-black text-white tracking-tighter uppercase whitespace-nowrap overflow-hidden perspective-[1000px] leading-none"
        >
          {splitText("OFFICE TRACKER")}
        </h1>
        <p 
          ref={subRef} 
          className="text-xl md:text-3xl text-white/70 font-medium max-w-3xl mt-8 tracking-wide opacity-0"
        >
          The world's most beautiful workspace operating system.
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20">
        <span className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase">Explore</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[scroll-down_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}} />
    </section>
  );
}
