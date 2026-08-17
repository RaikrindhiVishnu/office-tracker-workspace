"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, ShieldCheck, History, Sparkles, Smartphone, Fingerprint } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene31BentoGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation (fade up once)
      gsap.fromTo(".bento-header", 
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out"
        }
      );

      // World-class scrub animation for each bento item
      const items = gsap.utils.toArray<HTMLElement>(".bento-item");
      items.forEach((item) => {
        gsap.fromTo(item, 
          { 
            y: 100, 
            opacity: 0.1, 
            scale: 0.9,
            filter: "blur(12px)" 
          },
          {
            scrollTrigger: {
              trigger: item,
              start: "top 95%", // starts animating when top of item hits 95% of viewport
              end: "center 60%", // finishes when center of item hits 60% of viewport
              scrub: 1.5, // beautifully smooth 1.5s lag
            },
            y: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            ease: "power2.out"
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-black py-32 px-8 lg:px-16 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#111111]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 bento-header">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Beautiful, flexible modules <br className="hidden md:block"/>
            <span className="text-white relative inline-block">
              at your fingertips.
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.00034 6.8123C42.8804 2.82522 135.253 -1.82916 198.397 7.02706" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[400px] gap-6">
          
          {/* Card 1: Team Collaboration (Large - spans 2 cols) */}
          <div className="bento-item md:col-span-2 md:row-span-1 rounded-[2rem] overflow-hidden relative group hover:border-white/30 transition-all duration-700 shadow-2xl">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop')" }} />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
             <div className="absolute inset-0 bg-indigo-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />
             <div className="p-6 md:p-10 h-full flex flex-col relative z-20 justify-end">
                <div className="mt-auto bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-[1.5rem] shadow-2xl">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-black shadow-lg">01</span>
                     <h3 className="text-3xl font-black text-white tracking-tight">Seamless Collaboration</h3>
                   </div>
                   <p className="text-white/90 text-lg max-w-lg font-medium leading-relaxed">Connect your entire workforce instantly. Share reports, assign tasks, and communicate in real-time without leaving the platform.</p>
                </div>
             </div>
          </div>

          {/* Card 2: Privacy (Small - 1 col) */}
          <div className="bento-item md:col-span-1 md:row-span-1 rounded-[2rem] overflow-hidden relative group hover:border-white/30 transition-all duration-700 shadow-2xl">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2940&auto=format&fit=crop')" }} />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
             <div className="absolute inset-0 bg-emerald-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />
             <div className="p-6 md:p-10 h-full flex flex-col relative z-20 justify-end">
                <div className="mt-auto bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-[1.5rem] shadow-2xl">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-black shadow-lg">02</span>
                     <h3 className="text-2xl font-black text-white tracking-tight">Bank-Grade Privacy</h3>
                   </div>
                   <p className="text-white/90 font-medium">Your data stays yours. End-to-end encryption ensures total privacy.</p>
                </div>
             </div>
          </div>

          {/* Card 3: Audit Logs (Small - 1 col) */}
          <div className="bento-item md:col-span-1 md:row-span-1 rounded-[2rem] overflow-hidden relative group hover:border-white/30 transition-all duration-700 shadow-2xl">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618044733300-9472054094ee?q=80&w=2942&auto=format&fit=crop')" }} />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
             <div className="absolute inset-0 bg-rose-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />
             <div className="p-6 md:p-10 h-full flex flex-col relative z-20 justify-end">
                <div className="mt-auto bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-[1.5rem] shadow-2xl">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-black shadow-lg">03</span>
                     <h3 className="text-2xl font-black text-white tracking-tight">Version History</h3>
                   </div>
                   <p className="text-white/90 font-medium">Never lose a change. Track exactly who modified what.</p>
                </div>
             </div>
          </div>

          {/* Card 4: AI & Mobile (Large - spans 2 cols) */}
          <div className="bento-item md:col-span-2 md:row-span-1 rounded-[2rem] overflow-hidden relative group hover:border-white/30 transition-all duration-700 shadow-2xl">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2940&auto=format&fit=crop')" }} />
             <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
             <div className="absolute inset-0 bg-purple-600/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700" />
             
             <div className="p-6 md:p-10 h-full flex flex-col md:flex-row items-end justify-between gap-10 relative z-20">
                <div className="w-full bg-black/60 backdrop-blur-xl border border-white/20 p-8 rounded-[1.5rem] shadow-2xl">
                   <div className="flex items-center gap-3 mb-4">
                     <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-black shadow-lg">04</span>
                     <h3 className="text-3xl font-black text-white tracking-tight">Always in Sync</h3>
                   </div>
                   <p className="text-white/90 text-lg mb-6 max-w-md font-medium leading-relaxed">Access your entire workspace from your desktop or phone. Real-time syncing guarantees you have the latest data wherever you go.</p>
                   
                   <div className="flex flex-wrap items-center gap-4">
                     <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-white font-bold text-sm hover:bg-white/20 transition-colors cursor-pointer shadow-lg">
                       <Smartphone className="w-4 h-4" /> iOS App
                     </div>
                     <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-full text-white font-bold text-sm hover:bg-white/20 transition-colors cursor-pointer shadow-lg">
                       <Fingerprint className="w-4 h-4" /> Face ID
                     </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
