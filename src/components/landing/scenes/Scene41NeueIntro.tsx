"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene41NeueIntro() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text lines staggered reveal
      gsap.fromTo(".neue-text-line", 
        { y: 100, opacity: 0, rotate: 2 },
        {
          y: 0, opacity: 1, rotate: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Building image slide up
      gsap.fromTo(".neue-card-1", 
        { y: 150, opacity: 0, rotate: -2 },
        {
          y: 0, opacity: 1, rotate: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 50%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Postcard slide up with a delay
      gsap.fromTo(".neue-card-2", 
        { y: 200, opacity: 0, rotate: 5 },
        {
          y: 0, opacity: 1, rotate: 1,
          duration: 1.2,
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
    <section ref={containerRef} className="w-full min-h-screen bg-[#111111] text-[#F4F4F4] overflow-hidden font-sans relative pt-6">
      

      <div className="flex flex-col lg:flex-row min-h-screen pt-24">
        
        {/* Left: Typography */}
        <div className="w-full lg:w-[55%] px-4 sm:px-10 lg:pl-12 lg:pr-8 flex flex-col justify-center pb-20">
          <div className="text-[14vw] lg:text-[140px] xl:text-[170px] font-bold leading-[0.82] tracking-[-0.04em]">
            <div className="neue-text-line flex flex-wrap items-baseline">
               <span className="text-[#358E48] mr-4 lg:mr-8">Out</span>
               <span className="text-[#E9E9E9]">with the</span>
            </div>
            <div className="neue-text-line mt-1 lg:mt-3">
               <span className="text-[#6D6D6D]">old,</span>
            </div>
            <div className="neue-text-line mt-1 lg:mt-3 flex flex-wrap items-baseline gap-4 lg:gap-8">
               <span className="text-[#358E48]">in</span>
               <span className="text-[#E9E9E9]">with</span>
            </div>
            <div className="neue-text-line mt-1 lg:mt-3 flex flex-wrap items-baseline">
               <span className="text-[#EFC233] mr-4 lg:mr-8">the</span>
               <span className="flex">
                 <span className="text-[#358E48]">N</span>
                 <span className="text-[#8BC63F]">e</span>
                 <span className="text-[#2F61B8]">u</span>
                 <span className="text-[#E76C2B]">e</span>
                 <span className="text-[#E76C2B]">.</span>
               </span>
            </div>
          </div>
        </div>

        {/* Right: Images and vertical divider */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center items-center gap-10 p-10 relative border-l border-white/20">
           
           {/* Building image */}
           <div className="neue-card-1 w-full max-w-[550px] aspect-[16/10] relative rounded-sm overflow-hidden bg-[#cfcfcf]">
             <img src="https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2000&auto=format&fit=crop" alt="Brutalist Architecture" className="w-full h-full object-cover mix-blend-multiply opacity-90" />
             <div className="absolute top-6 left-6 text-white font-medium text-3xl leading-[1.1] mix-blend-difference tracking-tight">
               Refined,<br/>Reworked,<br/>Reintroduced.
             </div>
           </div>

           {/* Postcard */}
           <div className="neue-card-2 w-full max-w-[550px] aspect-[1.5] bg-[#EBE9E0] rounded-sm shadow-2xl p-6 relative flex flex-col justify-between">
              <div className="absolute top-6 right-6 w-16 h-20 bg-[#6149C6] flex items-center justify-center p-2">
                <div className="w-full h-full border border-black/20 flex flex-wrap items-center justify-center relative">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay"></div>
                   <span className="text-white/50 text-4xl">⌘</span>
                </div>
              </div>
              
              <div className="absolute top-5 left-5 text-[11px] text-[#222]/60 font-sans tracking-wide">P.O. Box 89671</div>
              
              <div className="mt-16 flex flex-col gap-8 pl-8 pr-20 text-[#111]">
                <p className="font-light text-3xl lg:text-4xl" style={{ fontFamily: 'var(--font-caveat, cursive)' }}>
                  I can see<br/>so many accents!
                </p>
                <p className="font-light text-3xl lg:text-4xl" style={{ fontFamily: 'var(--font-caveat, cursive)' }}>
                  You need to come visit me.<br/>I'll show you around!
                </p>
              </div>

              <div className="flex justify-between items-end text-[#111] text-[9px] font-sans font-medium uppercase mt-auto pt-4 border-t border-[#111]/10">
                 <span>Pangram Pangram</span>
                 <span>Neue Montreal</span>
                 <span>Free To Try</span>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
}
