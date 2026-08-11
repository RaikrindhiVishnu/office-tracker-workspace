
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckSquare, LayoutTemplate, Bug, Plus, ChevronDown, Bot, Sparkles } from "lucide-react";

export default function Scene11DiagonalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      // 1. Continuous Floating Animation (Awwwards level idle state)
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        const speed = parseFloat(card.dataset.speed || "1");
        gsap.to(card, {
          y: `+=${15 * speed}`,
          rotationZ: `+=${2 * speed}`,
          rotationX: `+=${3 * speed}`,
          duration: 2 + index * 0.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut"
        });
      });

      // 2. Scroll Animation (3D Scatter)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=250%", // 250vh of scrolling
          pin: true,
          scrub: 1.5 // Smoother scrub for awwwards feel
        }
      });

      // Scatter cards in 3D space
      tl.to(cardsRef.current, {
        y: (i, el) => {
          const speed = parseFloat(el.dataset.speed || "1");
          return -800 * speed - (i * 50);
        },
        x: (i, el) => {
          const speed = parseFloat(el.dataset.speed || "1");
          return -700 * speed - (i * 40);
        },
        z: (i) => -500 - (i * 100), // Push back in 3D
        rotationZ: (i, el) => {
          const rot = parseFloat(el.dataset.rotation || (i % 2 === 0 ? "25" : "-25"));
          return "+=" + rot * 2;
        },
        rotationX: (i) => (i % 2 === 0 ? 45 : -45),
        rotationY: (i) => (i % 2 === 0 ? 45 : -45),
        opacity: 0,
        filter: "blur(20px)",
        scale: 0.5,
        ease: "power2.inOut",
        duration: 1
      }, 0);

      // Fade in the central message elegantly after cards leave
      tl.fromTo(".central-message",
        { opacity: 0, scale: 0.8, filter: "blur(10px)", y: 50 },
        { opacity: 1, scale: 1, filter: "blur(0px)", y: 0, duration: 0.4, ease: "power3.out" },
        0.6 
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full relative">
      <div ref={containerRef} className="h-screen w-full relative overflow-hidden bg-[#030303] flex flex-col items-center justify-center border-y border-white/5 perspective-[2000px]">

        {/* Premium Dark Background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Deep Cinematic Glows */}
          <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[#111111]/10 rounded-full blur-[150px] mix-blend-screen" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[#111111]/10 rounded-full blur-[150px] mix-blend-screen" />
          <div className="absolute top-[20%] left-[40%] w-[40vw] h-[40vw] bg-[#111111]/10 rounded-full blur-[150px] mix-blend-screen" />
        </div>

        {/* Central Message - Starts hidden, fades in after cards leave */}
        <div className="central-message absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none opacity-0">
          <h2 className="text-5xl md:text-7xl lg:text-[80px] font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 tracking-tighter mb-8 drop-shadow-2xl leading-none">
            A Unified <br />Ecosystem
          </h2>
          <p className="text-xl md:text-2xl text-white/50 max-w-2xl font-light leading-relaxed">
            Office Tracker brings all your scattered tools, documents, and communications into one perfectly synchronized platform.
          </p>
        </div>

        {/* Diagonal Parallax Scattered Collage */}
        <div className="absolute inset-0 pointer-events-none z-20 overflow-visible transform-style-3d">

          {/* 1. High-End Kanban Card (From Scene 3) */}
          <div 
            ref={el => { cardsRef.current[0] = el; }}
            data-speed="1.2" 
            className="absolute top-[15%] left-[10%] w-[320px] bg-[#0c1021]/90 backdrop-blur-2xl p-5 rounded-2xl border border-indigo-500/20 shadow-[0_30px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(51,92,229,0.15)] transform -rotate-6 transform-style-3d"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border border-white/20 rounded-[4px]" />
                <span className="text-white/40 text-[12px] font-mono font-medium tracking-wide">STR-005</span>
                <div className="flex items-center gap-1 bg-[#111111]/10 px-2 py-0.5 rounded text-[#335CE5]">
                  <LayoutTemplate className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase">Story</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span className="text-[#F3DE18] text-[11px] font-semibold">Medium</span>
              </div>
            </div>
            <div className="text-[14px] font-semibold text-white/90 leading-snug mb-4">
              ADMIN - Role Screens Implementation
            </div>
            <div className="w-full h-1.5 bg-[#111111]/5 rounded-full overflow-hidden mb-4 shadow-inner">
              <div className="h-full bg-gradient-to-r from-[#335CE5] to-[#8E44AD] w-[45%]"></div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#111111] flex items-center justify-center text-[10px] font-bold text-white shadow-lg">A</div>
                <span className="text-white/60 text-[12px]">Alex Mercer</span>
              </div>
            </div>
          </div>

          {/* 2. Sleek Dark Leave Request */}
          <div 
            ref={el => { cardsRef.current[1] = el; }}
            data-speed="1.5" 
            className="absolute top-[50%] left-[5%] w-[300px] bg-[#1a150c]/80 backdrop-blur-3xl p-6 border border-amber-500/20 rounded-3xl shadow-[0_40px_80px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.1)] transform rotate-3"
          >
            <div className="flex justify-between items-center mb-5">
              <span className="text-white/90 font-bold text-sm tracking-wide">Leave Request</span>
              <span className="bg-[#111111]/10 text-[#F3DE18] border border-[#F3DE18]/20 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-widest shadow-[0_0_10px_rgba(243,222,24,0.2)]">Pending</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-[url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80')] bg-cover border-2 border-white/10 shadow-lg" />
              <div>
                <div className="text-white text-sm font-bold mb-0.5">Sarah Jenkins</div>
                <div className="text-white/40 text-xs font-medium">Sick Leave (2 days)</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-1 bg-transparent text-white/50 text-center py-2.5 rounded-xl text-xs font-bold border border-white/10 hover:bg-[#111111]/5 transition-colors">Deny</div>
              <div className="flex-1 bg-gradient-to-r from-[#2EA84A] to-[#258a3d] text-white text-center py-2.5 rounded-xl text-xs font-bold shadow-[0_0_20px_rgba(46,168,74,0.4)]">Approve</div>
            </div>
          </div>

          {/* 3. Glassmorphic Photo Frame */}
          <div 
            ref={el => { cardsRef.current[2] = el; }}
            data-speed="0.8" 
            className="absolute top-[25%] left-[30%] w-72 h-80 bg-[#111111]/5 backdrop-blur-md p-3 shadow-[0_30px_60px_rgba(0,0,0,0.8)] transform -rotate-12 border border-white/10 rounded-2xl"
          >
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80" className="w-full h-full object-cover rounded-xl grayscale-[30%] contrast-125" alt="Team working" />
            <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl p-3 flex items-center justify-between">
              <span className="text-white text-xs font-bold tracking-wider">Sync Meeting</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full border border-black bg-indigo-500" />
                <div className="w-6 h-6 rounded-full border border-black bg-rose-500" />
                <div className="w-6 h-6 rounded-full border border-black bg-amber-500" />
              </div>
            </div>
          </div>

          {/* 4. Bug Report Card (Neon Pink) */}
          <div 
            ref={el => { cardsRef.current[3] = el; }}
            data-speed="1.3" 
            className="absolute top-[65%] left-[35%] w-[340px] bg-[#240c15]/90 backdrop-blur-2xl p-5 border border-[#E32B66]/40 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(227,43,102,0.15)] transform rotate-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border border-white/20 rounded-[4px]" />
                <span className="text-white/40 text-[12px] font-mono font-medium tracking-wide">BUG-288</span>
                <div className="flex items-center gap-1 bg-[#111111]/10 px-2 py-0.5 rounded text-[#E32B66]">
                  <Bug className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase">Bug</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#111111] shadow-[0_0_8px_#E32B66]" />
                <span className="text-[#E32B66] text-[11px] font-semibold">High</span>
              </div>
            </div>
            <div className="text-[14px] font-semibold text-white/90 leading-snug mb-4">
              Dashboard displaying unnecessary artifacts
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 opacity-50">
                <div className="w-7 h-7 rounded-full bg-[#111111]/5 border border-white/20 border-dashed flex items-center justify-center text-[10px] font-bold text-white">?</div>
                <span className="text-white/40 text-[12px] italic">No assignee</span>
              </div>
            </div>
          </div>

          {/* 5. Floating AI Bot Widget */}
          <div 
            ref={el => { cardsRef.current[4] = el; }}
            data-speed="1.1" 
            className="absolute top-[18%] left-[60%] bg-gradient-to-br from-[#8E44AD] to-[#335CE5] p-5 rounded-3xl shadow-[0_30px_60px_rgba(51,92,229,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] border border-white/20 flex flex-col items-center gap-4 transform rotate-12"
          >
            <div className="relative">
              <Bot className="w-10 h-10 text-white" />
              <Sparkles className="w-5 h-5 text-[#F3DE18] absolute -top-2 -right-2 animate-pulse" />
            </div>
            <div className="flex flex-col gap-2 w-24">
              <div className="w-full h-2 bg-[#111111]/80 rounded-full shadow-inner" />
              <div className="w-3/4 h-2 bg-[#111111]/50 rounded-full" />
            </div>
          </div>

          {/* 6. Rich Dark Analytics Widget */}
          <div 
            ref={el => { cardsRef.current[5] = el; }}
            data-speed="0.9" 
            className="absolute top-[45%] left-[65%] w-[320px] bg-[#050505]/90 backdrop-blur-3xl p-5 border border-white/10 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] transform -rotate-6"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="text-white/80 font-bold text-sm tracking-wide">Weekly Velocity</div>
              <span className="text-[#335CE5] font-bold text-sm">+24%</span>
            </div>
            <div className="flex items-end gap-2 h-24 mt-4">
              {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-[#335CE5]/20 to-[#335CE5] rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          {/* 7. Premium Notification Popup */}
          <div 
            ref={el => { cardsRef.current[6] = el; }}
            data-speed="1.4" 
            className="absolute top-[12%] left-[75%] w-[280px] bg-gradient-to-r from-[#2EA84A]/10 to-transparent backdrop-blur-2xl p-4 shadow-[0_30px_60px_rgba(0,0,0,0.8)] transform -rotate-12 border border-[#2EA84A]/30 rounded-2xl flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-[#111111]/20 rounded-full flex items-center justify-center border border-[#2EA84A]/50 shadow-[0_0_15px_rgba(46,168,74,0.3)]">
              <CheckSquare className="w-5 h-5 text-[#2EA84A]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm mb-0.5 tracking-wide">Deployment Success</div>
              <div className="text-[#2EA84A]/80 text-xs">v2.4.0 is now live in production.</div>
            </div>
          </div>

          {/* 8. Done / Ready for QA Card */}
          <div 
            ref={el => { cardsRef.current[7] = el; }}
            data-speed="1.2" 
            className="absolute top-[75%] left-[55%] w-[320px] bg-[#081a0f]/90 backdrop-blur-2xl p-5 border border-[#2EA84A]/40 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(46,168,74,0.1)] transform rotate-12"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border border-[#2EA84A]/50 bg-[#111111]/20 flex items-center justify-center rounded-[4px]">
                  <CheckSquare className="w-2.5 h-2.5 text-[#2EA84A]" />
                </div>
                <span className="text-white/40 text-[12px] font-mono font-medium tracking-wide">STR-002</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span className="text-[#F3DE18] text-[11px] font-semibold">Medium</span>
              </div>
            </div>
            <div className="text-[14px] font-semibold text-white/90 leading-snug mb-4">
              CRM mobile application
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-white/40 text-[10px]">72/72 tasks</span>
              <span className="text-[#2EA84A] text-[10px] font-bold tracking-wider">100%</span>
            </div>
            <div className="w-full h-1.5 bg-[#111111]/5 rounded-full overflow-hidden mt-2 shadow-inner">
              <div className="h-full bg-gradient-to-r from-[#2EA84A] to-[#258a3d] w-full shadow-[0_0_10px_#2EA84A]"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

