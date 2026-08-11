"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import LaptopMockup from "../LaptopMockup";

if (typeof window !== "undefined") {
   gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

export default function Scene12CinematicSequence() {
   const containerRef = useRef<HTMLDivElement>(null);

   // Element Refs
   const wrapperRef = useRef<HTMLDivElement>(null);
   const laptopWrapRef = useRef<HTMLDivElement>(null);
   const laptopScreenOffRef = useRef<HTMLDivElement>(null);
   const searchBarRef = useRef<HTMLDivElement>(null);
   const searchTextRef = useRef<HTMLSpanElement>(null);

   useEffect(() => {
      const ctx = gsap.context(() => {

         const tl = gsap.timeline({
            scrollTrigger: {
               trigger: containerRef.current,
               start: "top top",
               end: "+=1500%", // Very long scroll distance for smooth pacing
               pin: true,
               scrub: 1, // Smooth scrub
            }
         });

         // SCROLL 1: Objects Disperse (0 - 15%)
         // Items start stacked in the center, now they scatter.
         tl.to(".scattered-item-1", { x: -300, y: -200, rotation: -15, scale: 1.05, duration: 2, ease: "power2.out" }, 0);
         tl.to(".scattered-item-2", { x: -400, y: 150, rotation: -5, scale: 0.95, duration: 2, ease: "power2.out" }, 0);
         tl.to(".scattered-item-3", { x: -100, y: 250, rotation: 12, scale: 1, duration: 2, ease: "power2.out" }, 0);
         tl.to(".scattered-item-4", { x: 300, y: -150, rotation: 25, scale: 1.1, duration: 2, ease: "power2.out" }, 0);
         tl.to(".scattered-item-5", { x: 250, y: 200, rotation: -10, scale: 1, duration: 2, ease: "power2.out" }, 0);
         tl.to(".scattered-item-6", { x: 100, y: -250, rotation: 5, scale: 0.9, duration: 2, ease: "power2.out" }, 0);

         // SCROLL 2: Camera Pan Right (15% - 35%)
         // We simulate panning right by moving the wrapper left by 100vw
         tl.to(wrapperRef.current, { x: "-100vw", ease: "power1.inOut", duration: 4 }, 3);

         // SCROLL 3: Typography Appears (during pan, 25% - 35%)
         tl.fromTo(".hero-text",
            { opacity: 0, x: 100, filter: "blur(10px)" },
            { opacity: 1, x: 0, filter: "blur(0px)", ease: "power2.out", duration: 2 },
            4
         );

         // SCROLL 4: Continue Camera Movement (35% - 55%)
         // Pan to the 3rd section (laptop area)
         tl.to(wrapperRef.current, { x: "-200vw", ease: "power1.inOut", duration: 4 }, 7);
         // Fade out text as we leave it
         tl.to(".hero-text", { opacity: 0, x: -100, ease: "power1.in", duration: 2 }, 7);

         // SCROLL 5: Laptop Diagonal Entrance (55% - 70%)
         tl.fromTo(laptopWrapRef.current,
            { x: 1000, y: -800, rotateY: 35, rotateZ: -10, scale: 0.7, opacity: 0 },
            { x: 0, y: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1, ease: "back.out(1.2)", duration: 3 },
            9
         );

         // SCROLL 6: Laptop Opens (Screen turns on) (70% - 75%)
         tl.to(laptopScreenOffRef.current, { opacity: 0, duration: 1, ease: "power2.inOut" }, 12.5);

         // SCROLL 7: Search Typing (75% - 85%)
         tl.fromTo(searchBarRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out" }, 13.5);
         tl.to(searchTextRef.current, { text: "Employee Directory", duration: 1.5, ease: "none" }, 14);

         // UI Morph inside laptop
         tl.to(".ui-default", { opacity: 0, duration: 0.5 }, 15.5);
         tl.to(".ui-directory", { opacity: 1, duration: 0.5 }, 15.5);

         // SCROLL 8: Apps Come Out (85% - 100%)
         tl.to(searchBarRef.current, { opacity: 0, y: -20, duration: 0.5 }, 16.5);
         // Push back laptop significantly so all cards fit on screen
         tl.to(laptopWrapRef.current, { scale: 0.55, rotateX: 5, ease: "power2.inOut", duration: 2 }, 16.5);

         // Apps fly out (Brought inwards to fit comfortably in viewport)
         tl.fromTo(".floating-app",
            { opacity: 0, scale: 0.3, z: -200, x: 0, y: 0 },
            {
               opacity: 1,
               scale: 1,
               z: 150,
               x: (i) => [-350, 380, -300, 320, -450, 450, 0, 0][i],
               y: (i) => [-180, -150, 200, 180, 20, 50, -260, 260][i],
               rotateY: (i) => [15, -15, 10, -10, 25, -25, 0, 0][i],
               rotateX: (i) => [5, 10, -10, -5, 0, 0, 15, -15][i],
               stagger: 0.15,
               ease: "back.out(1.2)",
               duration: 3
            },
            17
         );

      }, containerRef);

      return () => ctx.revert();
   }, []);

   return (
      <div className="w-full relative bg-black">
         {/* Pinned Container */}
         <div ref={containerRef} className="h-screen w-full overflow-hidden relative perspective-[3000px]">

            {/* The extremely wide scene wrapper (300vw) that pans left */}
            <div ref={wrapperRef} className="w-[300vw] h-full flex relative">

               {/* Continuous Dark Background (Stretches across all 3 sections) */}
               <div className="absolute inset-0 w-[300vw] h-full z-0 pointer-events-none bg-[#050505]">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] w-[300vw]" />
                  <div className="absolute top-[-20%] left-[50vw] w-[50vw] h-[50vw] bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen" />
                  <div className="absolute bottom-[-20%] right-[50vw] w-[60vw] h-[60vw] bg-rose-500/10 rounded-full blur-[120px] mix-blend-screen" />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.5)_50%,rgba(0,0,0,0)_100%)] w-[300vw] opacity-30" />
               </div>

               {/* SECTION 1: The Stack & Scatter (0 to 100vw) */}
               <div className="w-[100vw] h-full relative flex items-center justify-center z-10">
                  {/* Center anchor where all items start stacked perfectly on top of each other */}
                  <div className="relative w-0 h-0 flex items-center justify-center">

                     {/* Item 1: Attendance Report */}
                     <div className="scattered-item-1 absolute w-[300px] h-[380px] bg-[#f8f9fa] shadow-2xl p-6 border border-white/10 rounded-sm transform origin-center">
                        <h3 className="text-xl font-bold font-serif text-indigo-900 border-b border-indigo-900/20 pb-2 mb-4">Attendance Report</h3>
                        <div className="w-full h-3 bg-indigo-900/10 rounded-full mb-3" />
                        <div className="w-5/6 h-3 bg-indigo-900/10 rounded-full mb-3" />
                        <div className="w-3/4 h-3 bg-indigo-900/10 rounded-full mb-8" />
                        <div className="w-full h-24 bg-indigo-100 rounded-lg" />
                     </div>

                     {/* Item 2: Photo */}
                     <div className="scattered-item-2 absolute w-[260px] h-[340px] bg-[#111111] p-4 shadow-2xl border border-white/10 transform origin-center">
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80" className="w-full h-full object-cover grayscale-[20%]" alt="Team" />
                     </div>

                     {/* Item 3: Project Kanban Card */}
                     <div className="scattered-item-3 absolute w-[350px] bg-[#1e1e1e] shadow-2xl p-5 border border-white/10 rounded-xl transform origin-center">
                        <h3 className="text-white font-bold mb-4 flex items-center gap-2"><span className="text-indigo-400">●</span> Website Redesign</h3>
                        <div className="bg-[#2a2a2a] p-3 rounded-lg mb-2">
                           <div className="text-white/80 text-sm mb-2">Design wireframes</div>
                           <div className="flex justify-between items-center"><span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full">In Progress</span></div>
                        </div>
                     </div>

                     {/* Item 4: Analytics Chart */}
                     <div className="scattered-item-4 absolute w-[320px] h-[220px] bg-[#111111] p-2 shadow-2xl border border-white/10 rounded-xl transform origin-center">
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80" className="w-full h-full object-cover rounded-lg" alt="Analytics" />
                     </div>

                     {/* Item 5: Film Strip */}
                     <div className="scattered-item-5 absolute w-[100px] bg-[#111] p-2 flex flex-col gap-2 shadow-2xl border border-white/10 rounded-sm transform origin-center">
                        <div className="w-full aspect-square bg-[#111111]/10 rounded-sm" />
                        <div className="w-full aspect-square bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80')] bg-cover bg-center rounded-sm grayscale" />
                        <div className="w-full aspect-square bg-[url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80')] bg-cover bg-center rounded-sm grayscale" />
                        <div className="w-full aspect-square bg-[#111111]/10 rounded-sm" />
                     </div>

                     {/* Item 6: Notebook */}
                     <div className="scattered-item-6 absolute w-[240px] h-[320px] bg-[#1a1a1a] shadow-2xl rounded-r-xl border-l-[12px] border-[#333] transform origin-center p-6 flex flex-col justify-end">
                        <div className="text-white/20 font-serif text-4xl mb-4">Notes</div>
                        <div className="w-full h-1 bg-[#111111]/10 rounded-full mb-3" />
                        <div className="w-3/4 h-1 bg-[#111111]/10 rounded-full" />
                     </div>

                  </div>
               </div>

               {/* SECTION 2: Text Reveal (100vw to 200vw) */}
               <div className="w-[100vw] h-full relative flex items-center justify-center z-10 px-12">
                  <div className="hero-text text-center">
                     <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black text-white tracking-tighter leading-[0.9] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] mix-blend-overlay">
                        Attendance.<br />
                        Designed for<br />
                        Modern Teams.
                     </h1>
                  </div>
               </div>

               {/* SECTION 3: Laptop Reveal & Apps (200vw to 300vw) */}
               <div className="w-[100vw] h-full relative flex items-center justify-center z-10">

                  {/* Search Bar */}
                  <div ref={searchBarRef} className="absolute top-[12%] z-40 bg-[#111111]/10 backdrop-blur-3xl border border-white/20 rounded-full px-6 py-4 flex items-center gap-4 w-[450px] shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                     <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                     <span ref={searchTextRef} className="text-white font-medium text-xl tracking-wide border-r-2 border-white pr-1 animate-pulse"></span>
                  </div>

                  {/* Laptop Mockup */}
                  <div ref={laptopWrapRef} className="w-[1000px] relative drop-shadow-[0_50px_100px_rgba(0,0,0,0.9)] transform-style-3d z-20">
                     <LaptopMockup className="transform-style-3d">
                        <div className="w-full h-full bg-[#050505] relative overflow-hidden border border-white/5">

                           <div className="ui-default absolute inset-0 flex items-center justify-center">
                              <div className="text-white/20 text-3xl font-black tracking-[0.5em]">OFFICE TRACKER PRO</div>
                           </div>

                           <div className="ui-directory absolute inset-0 opacity-0 bg-[#0f172a] p-10 flex flex-col gap-6">
                              <h2 className="text-white/80 text-2xl font-bold">Employee Directory</h2>
                              <div className="grid grid-cols-3 gap-6">
                                 {[1, 2, 3, 4, 5, 6].map(i => (
                                    <div key={i} className="bg-[#111111]/5 rounded-xl border border-white/10 p-4 flex items-center gap-4">
                                       <div className="w-12 h-12 rounded-full bg-indigo-500/30" />
                                       <div className="flex-1">
                                          <div className="w-full h-3 bg-[#111111]/20 rounded mb-2" />
                                          <div className="w-2/3 h-2 bg-[#111111]/10 rounded" />
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </div>

                           <div ref={laptopScreenOffRef} className="absolute inset-0 bg-black z-50 pointer-events-none" />
                        </div>
                     </LaptopMockup>
                  </div>

                  {/* Floating Apps */}
                  <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center transform-style-3d">
                     {/* 1. Analytics (Top Left) */}
                     <div className="floating-app absolute w-[350px] bg-black/80 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-6">
                        <div className="text-white font-bold text-xl mb-6 flex items-center gap-3"><span className="text-indigo-400">📊</span> Analytics</div>
                        <div className="h-32 bg-[#111111]/5 rounded-xl flex items-end gap-2 p-3">
                           {[40, 70, 45, 90, 60, 100].map((h, i) => <div key={i} className="flex-1 bg-indigo-500 rounded-sm" style={{ height: `${h}%` }} />)}
                        </div>
                     </div>

                     {/* 2. Leave Approved (Top Right) */}
                     <div className="floating-app absolute w-[300px] bg-emerald-950/90 backdrop-blur-3xl border border-emerald-500/30 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-6">
                        <div className="text-white font-bold text-lg mb-2">Leave Approved</div>
                        <div className="text-emerald-200/60 text-sm mb-4">Sarah Jenkins is on Sick Leave.</div>
                        <div className="bg-emerald-500/20 text-emerald-400 text-center py-2 rounded-lg font-bold border border-emerald-500/30">Verified</div>
                     </div>

                     {/* 3. Team Calendar (Bottom Left) */}
                     <div className="floating-app absolute w-[320px] bg-[#0f172a]/90 backdrop-blur-3xl border border-indigo-500/30 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-6">
                        <div className="text-white font-bold text-lg mb-4">Team Calendar</div>
                        <div className="grid grid-cols-4 gap-3">
                           {Array.from({ length: 12 }).map((_, i) => (
                              <div key={i} className={`aspect-square rounded-xl border border-white/10 ${i === 3 || i === 7 ? 'bg-indigo-500' : 'bg-[#111111]/5'}`} />
                           ))}
                        </div>
                     </div>

                     {/* 4. Mini Notification (Bottom Right) */}
                     <div className="floating-app absolute w-[260px] bg-rose-950/90 backdrop-blur-3xl border border-rose-500/30 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.9)] py-4 px-6 flex items-center gap-4">
                        <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                        <span className="text-white font-semibold">System Online</span>
                     </div>

                     {/* 5. Employee Profile (Far Left Center) */}
                     <div className="floating-app absolute w-[260px] bg-[#1e293b]/90 backdrop-blur-3xl border border-blue-500/30 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-5 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-[url('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80')] bg-cover border-2 border-blue-500/50" />
                        <div>
                           <div className="text-white font-bold text-md">Alex Morgan</div>
                           <div className="text-blue-300/80 text-sm">Senior Developer</div>
                        </div>
                     </div>

                     {/* 6. Task Progress (Far Right Center) */}
                     <div className="floating-app absolute w-[220px] bg-amber-950/90 backdrop-blur-3xl border border-amber-500/30 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-5">
                        <div className="text-amber-400 font-bold text-sm mb-3">Q3 Roadmap</div>
                        <div className="w-full bg-black/50 rounded-full h-3 mb-2 overflow-hidden shadow-inner">
                           <div className="bg-amber-500 h-full w-[75%] rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                        </div>
                        <div className="text-right text-amber-200/80 text-xs font-mono font-bold">75% Complete</div>
                     </div>

                     {/* 7. Chat Bubble (Top Center) */}
                     <div className="floating-app absolute w-[300px] bg-indigo-950/90 backdrop-blur-3xl border border-indigo-500/30 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] p-5">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center text-sm">💬</div>
                           <span className="text-white font-bold text-sm">New Message</span>
                        </div>
                        <div className="text-indigo-200/80 text-sm leading-relaxed">Hey team, the new dashboard designs are ready for review in Figma.</div>
                     </div>

                     {/* 8. Quick Action (Bottom Center) */}
                     <div className="floating-app absolute w-[200px] bg-purple-950/90 backdrop-blur-3xl border border-purple-500/30 rounded-full shadow-[0_40px_80px_rgba(0,0,0,0.9)] py-3 px-6 flex items-center justify-between hover:bg-purple-900/90 transition-colors cursor-pointer">
                        <span className="text-white font-semibold text-sm">Create Task</span>
                        <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold shadow-lg">+</div>
                     </div>
                  </div>

               </div>

            </div>
         </div>
      </div>
   );
}
