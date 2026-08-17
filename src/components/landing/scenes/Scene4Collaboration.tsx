"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Video, CheckCircle2, Mic, VideoOff } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene4Collaboration() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoMockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=250%",
          pin: true,
          scrub: 1.5,
        }
      });

      // Initial 3D States
      gsap.set(videoMockupRef.current, { z: -800, y: 300, rotationX: 45, opacity: 0, scale: 0.5 });

      // ASSEMBLE ANIMATION (Now just the central video window)
      tl.to(videoMockupRef.current, { z: 0, y: 0, rotationX: 0, opacity: 1, scale: 1, duration: 2, ease: "power3.out" }, 0)
        
        // PUSH BACK (SCROLL AWAY)
        .to(videoMockupRef.current, { z: -300, y: -50, opacity: 0, duration: 2, ease: "power2.inOut" }, 4);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section 
          ref={sectionRef} 
          className="h-screen w-full bg-[#050505] text-white relative overflow-hidden flex items-center justify-center border-b border-white/5"
          style={{ perspective: "2000px" }}
        >
          {/* AMBIENT GLOWS */}
          <div className="absolute top-[30%] left-[20%] w-[40vw] h-[40vw] bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />
          <div className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0 mix-blend-screen" />

          {/* MAIN GRID CONTENT */}
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center px-4 sm:px-8 z-10">
            
            {/* LEFT SIDE: 3D UI ASSEMBLY */}
            <div className="relative h-[600px] flex items-center justify-center transform-style-3d">
              
              {/* 1. Main Video Mockup */}
              <div 
                ref={videoMockupRef} 
                className="absolute w-[450px] bg-[#111111]/90 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-20"
              >
                 <div className="h-12 bg-[#111111]/5 flex items-center justify-between px-5 border-b border-white/10">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                          <Video className="w-4 h-4 text-indigo-400 animate-pulse" />
                       </div>
                       <span className="font-bold text-sm tracking-wide">Design Sync</span>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-3 h-3 rounded-full bg-[#111111]/10" />
                       <div className="w-3 h-3 rounded-full bg-[#111111]/10" />
                    </div>
                 </div>
                 
                 <div className="p-4 grid grid-cols-2 gap-3 h-[280px]">
                    {/* Participant 1 (Active) */}
                    <div className="bg-[#111111]/5 rounded-xl border border-indigo-500/50 shadow-[inset_0_0_20px_rgba(99,102,241,0.2)] relative overflow-hidden flex flex-col justify-end p-3 bg-[url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80')] bg-cover bg-center">
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                       <div className="relative z-10 flex justify-between items-center">
                          <span className="text-xs font-bold bg-black/50 px-2 py-1 rounded backdrop-blur-sm">Sarah J.</span>
                          <Mic className="w-3 h-3 text-emerald-400" />
                       </div>
                    </div>
                    {/* Participant 2 */}
                    <div className="bg-[#111111]/5 rounded-xl border border-white/10 relative overflow-hidden flex flex-col justify-end p-3 bg-[url('https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80')] bg-cover bg-center">
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                       <div className="relative z-10 flex justify-between items-center">
                          <span className="text-xs font-bold bg-black/50 px-2 py-1 rounded backdrop-blur-sm">David M.</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="h-16 bg-[#111111]/5 flex items-center justify-center gap-4 border-t border-white/10">
                    <div className="w-10 h-10 rounded-full bg-[#111111]/10 flex items-center justify-center"><Mic className="w-4 h-4 text-white" /></div>
                    <div className="w-10 h-10 rounded-full bg-[#111111]/10 flex items-center justify-center"><VideoOff className="w-4 h-4 text-white" /></div>
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center"><span className="font-bold text-xs uppercase tracking-wider text-white">End</span></div>
                 </div>
              </div>

            </div>

            {/* RIGHT SIDE: COPY */}
            <div className="flex flex-col justify-center">
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111]/5 border border-white/10 text-white/80 text-xs font-bold uppercase tracking-[0.2em] mb-8 w-max">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" /> Workspace
              </div>

              <h2 className="text-[10vw] lg:text-[4.5vw] leading-[1.1] font-bold tracking-tighter text-white mb-6">
                Seamless<br />
                <span className="text-indigo-400 italic pr-4">Collaboration.</span>
              </h2>
              
              <p className="text-lg lg:text-xl text-white/60 mb-12 leading-relaxed max-w-lg font-medium">
                Chat, meet, and share files without ever leaving the platform. Everything your team needs to stay aligned is built natively into your workflow.
              </p>
              
              {/* Premium Progress Bar */}
              <div className="bg-[#111111]/5 p-6 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-sm max-w-lg">
                 <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                       <div className="bg-emerald-500/20 p-2 rounded-xl border border-emerald-500/30">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                       </div>
                       <h4 className="font-bold text-lg text-white">Project Alpha</h4>
                    </div>
                    <span className="text-emerald-400 font-mono font-bold text-xl">100%</span>
                 </div>
                 
                 <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 rounded-full w-full relative shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                       <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]" />
                    </div>
                 </div>
                 <style dangerouslySetInnerHTML={{__html: `
                   @keyframes slide {
                     0% { background-position: 0 0; }
                     100% { background-position: 20px 0; }
                   }
                 `}} />
              </div>

            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
