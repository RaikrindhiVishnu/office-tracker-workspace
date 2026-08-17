"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Plus, Users, ShieldCheck, Activity } from "lucide-react";

export default function Scene9Growth() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const building1Ref = useRef<HTMLDivElement>(null);
  const campusRef = useRef<HTMLDivElement>(null);
  const statsRefs = useRef<HTMLDivElement[]>([]);
  const counterRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=250%", 
          pin: true,
          scrub: 1,
        }
      });

      // Initial States
      gsap.set(campusRef.current, { scale: 0.5, opacity: 0, y: 100 });
      gsap.set(statsRefs.current, { scale: 0.8, opacity: 0, y: 50 });

      // Animations
      tl.to(building1Ref.current, { scale: 1.5, opacity: 0, duration: 1 })
        
        // Morph to campus
        .to(campusRef.current, { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }, "-=0.5")
        
        // Stats pop up
        .to(statsRefs.current, { scale: 1, opacity: 1, y: 0, duration: 1, stagger: 0.2 }, "+=0.5")
        
        // Counters animate
        .to(counterRefs.current, {
          innerHTML: (i: number) => [500, 25, 99.9, 1][i],
          duration: 2,
          snap: { innerHTML: 0.1 },
          onUpdate: function() {
            counterRefs.current.forEach((ref, idx) => {
              if (ref) {
                if (idx === 2) {
                  ref.innerHTML = Number(ref.innerHTML).toFixed(1);
                } else {
                  ref.innerHTML = Math.round(Number(ref.innerHTML)).toString();
                }
              }
            });
          }
        }, "-=1");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section ref={sectionRef} className="h-screen w-full bg-[#050505] text-white relative overflow-hidden flex flex-col items-center justify-center border-b border-white/5">
          
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-[#050505] to-[#050505] pointer-events-none" />

          <div className="text-center z-20 mb-20">
             <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tighter">Scales With You</h2>
             <p className="text-xl text-white/50 max-w-2xl mx-auto font-medium">
               From a 10-person startup to a 10,000-employee enterprise. Office Tracker handles the complexity so you can focus on growth.
             </p>
          </div>

          <div className="relative w-full max-w-5xl h-[200px] sm:h-[300px] lg:h-[400px] flex items-center justify-center z-10 px-4">
             
             {/* Small Office (Start) */}
             <div ref={building1Ref} className="absolute inset-0 m-auto w-32 h-40 bg-[#111111] border-2 border-white/10 rounded-t-lg flex items-center justify-center shadow-2xl">
                <Building2 className="w-12 h-12 text-white/20" />
             </div>

             {/* Corporate Campus (End) */}
             <div ref={campusRef} className="absolute inset-x-0 bottom-0 m-auto h-[300px] flex items-end justify-center gap-4">
                {/* Left Wing */}
                <div className="w-48 h-[200px] bg-[#0A0A0A] border-x border-t border-white/10 rounded-t-2xl relative overflow-hidden flex flex-col p-4 shadow-2xl">
                   <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent" />
                   <div className="grid grid-cols-4 gap-2 flex-1">
                      {Array.from({length: 24}).map((_, i) => (
                        <div key={i} className="bg-[#111111]/5 rounded-sm w-full h-full border border-white/5" />
                      ))}
                   </div>
                </div>
                
                {/* Center Tower */}
                <div className="w-64 h-[300px] bg-[#111111] border-x border-t border-indigo-500/30 rounded-t-3xl relative overflow-hidden flex flex-col p-4 shadow-[0_0_50px_rgba(99,102,241,0.15)]">
                   <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent" />
                   <div className="grid grid-cols-5 gap-3 flex-1">
                      {Array.from({length: 40}).map((_, i) => (
                        <div key={i} className="bg-indigo-500/20 rounded-sm w-full h-full border border-indigo-500/30" />
                      ))}
                   </div>
                   <div className="absolute top-4 inset-x-0 flex justify-center">
                      <div className="w-12 h-12 bg-indigo-500 rounded-full blur-[20px] opacity-50" />
                   </div>
                </div>
                
                {/* Right Wing */}
                <div className="w-48 h-[150px] bg-[#0A0A0A] border-x border-t border-white/10 rounded-t-2xl relative overflow-hidden flex flex-col p-4 shadow-2xl">
                   <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent" />
                   <div className="grid grid-cols-4 gap-2 flex-1">
                      {Array.from({length: 16}).map((_, i) => (
                        <div key={i} className="bg-[#111111]/5 rounded-sm w-full h-full border border-white/5" />
                      ))}
                   </div>
                </div>
             </div>

          </div>

          {/* Stats Overlay */}
          <div className="absolute bottom-10 inset-x-0 flex justify-center gap-6 z-30 px-8">
             {[
               { label: "Companies", icon: <Building2 />, suffix: "+", target: 500 },
               { label: "Employees", icon: <Users />, suffix: "K", target: 25 },
               { label: "Uptime", icon: <Activity />, suffix: "%", target: 99.9 },
               { label: "Records Logged", icon: <ShieldCheck />, suffix: "M+", target: 1 }
             ].map((stat, i) => (
               <div key={i} ref={(el) => { if (el) statsRefs.current[i] = el; }} className="bg-[#111111]/90 backdrop-blur-xl p-3 sm:p-6 rounded-2xl lg:rounded-3xl border border-white/10 flex flex-col items-center w-[calc(50%-6px)] sm:min-w-[180px] lg:min-w-[220px] shadow-2xl">
                  <div className="text-indigo-400 mb-3 bg-indigo-500/10 p-3 rounded-full border border-indigo-500/20">{stat.icon}</div>
                  <div className="text-4xl font-black text-white flex items-end tracking-tighter">
                     <span ref={(el) => { if (el) counterRefs.current[i] = el; }}>0</span>
                     <span className="text-xl text-white/40 mb-1 ml-1">{stat.suffix}</span>
                  </div>
                  <span className="text-xs font-bold text-white/40 mt-2 uppercase tracking-[0.15em]">{stat.label}</span>
               </div>
             ))}
          </div>

        </section>
      </div>
    </div>
  );
}
