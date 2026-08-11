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
      // Robust fade up animation for the grid items using fromTo
      gsap.fromTo(".bento-item", 
        { y: 100, opacity: 0 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%", // Trigger slightly later so it definitely catches
          },
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out"
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-black py-32 px-8 lg:px-16 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#111111]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 bento-item">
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
          <div className="bento-item md:col-span-2 md:row-span-1 bg-[#111111]/5 rounded-3xl border border-white/10 overflow-hidden relative group hover:border-white/30 transition-all duration-500 hover:bg-[#111111]/10">
             <div className="p-10 h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center relative">
                   {/* Abstract visual for collaboration */}
                   <div className="w-[300px] h-[150px] bg-black/50 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center gap-4 relative z-10 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                     <div className="w-16 h-16 rounded-full bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200')] bg-cover border border-white/30 grayscale hover:grayscale-0 transition-all duration-500" />
                     <div className="w-20 h-20 rounded-full bg-[url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200')] bg-cover border border-white/50 z-10 scale-110 grayscale hover:grayscale-0 transition-all duration-500" />
                     <div className="w-16 h-16 rounded-full bg-[url('https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200')] bg-cover border border-white/30 grayscale hover:grayscale-0 transition-all duration-500" />
                   </div>
                </div>
                <div className="mt-auto relative z-20">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white text-xs font-mono">01</span>
                     <h3 className="text-2xl font-bold text-white flex items-center gap-2"><Users className="w-5 h-5 text-white/70"/> Seamless Collaboration</h3>
                   </div>
                   <p className="text-white/60 text-lg max-w-md">Connect your entire workforce instantly. Share reports, assign tasks, and communicate in real-time without leaving the platform.</p>
                </div>
             </div>
          </div>

          {/* Card 2: Privacy (Small - 1 col) */}
          <div className="bento-item md:col-span-1 md:row-span-1 bg-[#111111]/5 rounded-3xl border border-white/10 overflow-hidden relative group hover:border-white/30 transition-all duration-500 hover:bg-[#111111]/10">
             <div className="p-10 h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center">
                   <div className="w-32 h-32 bg-black border border-white/20 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <ShieldCheck className="w-16 h-16 text-white" />
                   </div>
                </div>
                <div className="mt-auto">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white text-xs font-mono">02</span>
                     <h3 className="text-2xl font-bold text-white">Bank-Grade Privacy</h3>
                   </div>
                   <p className="text-white/60">Your data stays yours. End-to-end encryption ensures total privacy.</p>
                </div>
             </div>
          </div>

          {/* Card 3: Audit Logs (Small - 1 col) */}
          <div className="bento-item md:col-span-1 md:row-span-1 bg-[#111111]/5 rounded-3xl border border-white/10 overflow-hidden relative group hover:border-white/30 transition-all duration-500 hover:bg-[#111111]/10">
             <div className="p-10 h-full flex flex-col">
                <div className="flex-1 flex items-center justify-center relative">
                   <div className="w-32 h-32 relative group-hover:-translate-y-2 transition-transform duration-500">
                     <div className="absolute inset-0 bg-[#111] border border-white/10 rounded-xl shadow-xl transform rotate-6 translate-x-4 opacity-50" />
                     <div className="absolute inset-0 bg-[#222] border border-white/20 rounded-xl shadow-xl transform rotate-3 translate-x-2 opacity-80" />
                     <div className="absolute inset-0 bg-black border border-white/40 rounded-xl shadow-xl flex items-center justify-center backdrop-blur-sm">
                        <History className="w-12 h-12 text-white" />
                     </div>
                   </div>
                </div>
                <div className="mt-auto">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white text-xs font-mono">03</span>
                     <h3 className="text-2xl font-bold text-white">Version History</h3>
                   </div>
                   <p className="text-white/60">Never lose a change. Track exactly who modified what.</p>
                </div>
             </div>
          </div>

          {/* Card 4: AI & Mobile (Large - spans 2 cols) */}
          <div className="bento-item md:col-span-2 md:row-span-1 bg-[#111111]/5 rounded-3xl border border-white/10 overflow-hidden relative group hover:border-white/30 transition-all duration-500 hover:bg-[#111111]/10">
             <div className="p-10 h-full flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-4">
                     <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white text-xs font-mono">04</span>
                     <h3 className="text-3xl font-bold text-white flex items-center gap-2"><Sparkles className="w-6 h-6 text-white"/> Always in Sync</h3>
                   </div>
                   <p className="text-white/60 text-lg mb-6 max-w-md">Access your entire workspace from your desktop or phone. Real-time syncing guarantees you have the latest data wherever you go.</p>
                   
                   <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2 bg-black border border-white/20 px-4 py-2 rounded-full text-white text-sm hover:bg-[#111111] hover:text-white transition-colors cursor-pointer">
                       <Smartphone className="w-4 h-4" /> iOS App
                     </div>
                     <div className="flex items-center gap-2 bg-black border border-white/20 px-4 py-2 rounded-full text-white text-sm hover:bg-[#111111] hover:text-white transition-colors cursor-pointer">
                       <Fingerprint className="w-4 h-4" /> Face ID
                     </div>
                   </div>
                </div>
                
                {/* Abstract Visual */}
                <div className="w-[250px] h-[250px] relative flex-shrink-0 group-hover:scale-105 transition-transform duration-700">
                   <div className="absolute right-10 bottom-10 w-48 h-64 bg-black border-2 border-white/20 rounded-3xl shadow-2xl z-10 overflow-hidden">
                      <div className="w-full h-8 border-b border-white/10 flex items-center justify-center">
                         <div className="w-12 h-1 bg-[#111111]/20 rounded-full" />
                      </div>
                      <div className="p-4 flex flex-col gap-3 mt-2">
                         <div className="w-full h-10 bg-[#111111]/10 rounded-lg" />
                         <div className="w-3/4 h-10 bg-[#111111]/20 rounded-lg" />
                         <div className="w-full h-24 bg-[#111111]/5 border border-white/10 rounded-lg" />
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
