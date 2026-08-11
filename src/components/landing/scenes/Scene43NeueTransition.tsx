"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene43NeueTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.fromTo(".neue-bg-img", 
        { scale: 1.2, yPercent: -10 },
        { 
          scale: 1, 
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );

      // Text stagger animation
      gsap.fromTo(".neue-transition-elem",
        { y: 100, opacity: 0, rotate: 2 },
        {
          y: 0, opacity: 1, rotate: 0,
          stagger: 0.1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play reverse play reverse"
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full min-h-screen relative flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-[#576A68]">
      <div className="absolute inset-0 overflow-hidden">
         <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" alt="Office space" className="neue-bg-img w-full h-full object-cover mix-blend-overlay opacity-50" />
      </div>
      
      <div className="relative z-10 text-white flex flex-col items-center max-w-[1000px] gap-8">
         <h4 className="neue-transition-elem font-bold text-[20px] tracking-tight text-[#EFC233]">The Vision</h4>
         
         <div className="text-[12vw] md:text-[100px] lg:text-[130px] leading-[0.9] font-bold tracking-tight">
            <div className="neue-transition-elem">From Chaos</div>
            <div className="neue-transition-elem">to Clarity</div>
         </div>
         
         <p className="neue-transition-elem text-[22px] md:text-[26px] leading-[1.2] font-medium max-w-[850px] mt-4 text-white/95 text-justify lg:text-center tracking-tight" style={{ textJustify: 'inter-word' }}>
            Office Tracker is a powerful platform where modern productivity meets intuitive design. Built for teams of all sizes, it is known for its robust features, seamless integrations, and real-time insights. The platform blends simplicity and power effortlessly, from tracking daily tasks to managing enterprise-wide projects. Customization is at the core, but standard workflows and best practices are built right in, giving your team a world-class operating system.
         </p>
         
         <h4 className="neue-transition-elem font-light text-[20px] mt-6 text-white/80">Transform your workflow</h4>
      </div>
    </section>
  );
}
