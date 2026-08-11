"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bot, User, Sparkles, Zap, Command } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene7Assistant() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const msg1Ref = useRef<HTMLDivElement>(null);
  const msg2Ref = useRef<HTMLDivElement>(null);
  const msg3Ref = useRef<HTMLDivElement>(null);
  const typingRef = useRef<HTMLDivElement>(null);
  const aiCoreRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=400%", // Increased scroll distance for more distinct message delays
          pin: true,
          scrub: 1,
        }
      });

      // Background AI Core pulsing
      gsap.to(aiCoreRef.current, {
        scale: 1.1,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Initial States
      gsap.set(phoneRef.current, { y: 100, opacity: 0, rotationY: -20, rotationX: 15, scale: 0.85 });
      gsap.set([msg1Ref.current, msg2Ref.current, msg3Ref.current], { opacity: 0, scale: 0.8, y: 20 });
      gsap.set(typingRef.current, { opacity: 0 });
      gsap.set(ringsRef.current, { scale: 0.5, opacity: 0 });

      // Animations
      tl.to(phoneRef.current, { y: 0, opacity: 1, rotationY: -5, rotationX: 5, scale: 1, duration: 1, ease: "power2.out" })
        .to(ringsRef.current, { scale: 1.5, opacity: (i) => 0.5 - (i * 0.1), stagger: 0.2, duration: 1, ease: "power2.out" }, 0.5)
        
        // Wait before AI starts typing
        .to({}, { duration: 1 })
        
        // AI greeting
        .to(typingRef.current, { opacity: 1, duration: 0.2 })
        .to(typingRef.current, { opacity: 0, duration: 0.2 }, "+=1") // Delay simulating typing time
        .to(msg1Ref.current, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" })
        
        // Wait before user reply
        .to({}, { duration: 1.5 })
        
        // User replies
        .to(msg2Ref.current, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" })
        
        // Wait before AI starts typing again
        .to({}, { duration: 1.5 })
        
        // AI responds
        .to(typingRef.current, { opacity: 1, duration: 0.2 })
        .to(typingRef.current, { opacity: 0, duration: 0.2 }, "+=1")
        .to(msg3Ref.current, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.2)" })
        
        // Final float & tilt away
        .to(phoneRef.current, { y: -20, rotationY: 15, scale: 0.95, duration: 1, ease: "sine.inOut" }, "+=1");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section 
          ref={sectionRef} 
          className="h-screen w-full bg-[#030305] relative overflow-hidden flex items-center justify-center border-b border-white/5" 
          style={{ perspective: "2000px" }}
        >
          {/* DEEP SPACE / AI CORE BACKGROUND */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[20%] left-[10%] w-[60vw] h-[60vw] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-[-20%] right-[10%] w-[50vw] h-[50vw] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen" />
            <div ref={aiCoreRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-blue-500/5 rounded-full blur-[80px]" />
            
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20 mask-image:radial-gradient(ellipse_at_center,black,transparent)" />
          </div>

          {/* MAIN GRID CONTENT */}
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center px-8 z-10">
            
            {/* LEFT SIDE: PREMIUM TYPOGRAPHY & COPY */}
            <div className="flex flex-col justify-center relative">
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-[0.2em] mb-8 w-max backdrop-blur-md shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" /> Superintelligence
              </div>

              <h2 className="text-[11vw] lg:text-[6vw] leading-[0.9] font-black tracking-tighter text-white mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
                Meet Your<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 italic pr-4">AI Concierge.</span>
              </h2>
              
              <p className="text-lg lg:text-xl text-white/60 leading-relaxed max-w-lg font-medium">
                Nexus AI knows your schedule, tasks, and company policies. From booking meeting rooms to answering complex HR questions in milliseconds, just ask.
              </p>

              {/* Decorative data streams */}
              <div className="absolute -left-20 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent">
                 <div className="w-[3px] h-[30px] bg-indigo-400 absolute left-[-1px] top-[20%] rounded-full shadow-[0_0_10px_#818cf8]" />
              </div>

            </div>

            {/* RIGHT SIDE: ULTRA PREMIUM CHAT MOCKUP */}
            <div className="relative h-[600px] flex items-center justify-center">
              
              {/* Background glowing rings behind the phone */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 {[0, 1, 2].map((i) => (
                   <div 
                     key={i}
                     ref={el => { if(el) ringsRef.current[i] = el; }}
                     className="absolute w-[400px] h-[400px] rounded-full border border-indigo-500/20"
                     style={{ 
                       transform: `rotateX(60deg) rotateY(10deg) scale(${1 + (i * 0.2)})`,
                       boxShadow: i === 0 ? '0 0 40px rgba(99,102,241,0.1) inset' : 'none'
                     }}
                   />
                 ))}
              </div>

              {/* Phone Container with 3D Transform */}
              <div ref={phoneRef} className="w-[320px] h-[580px] bg-[#0A0A0C]/90 backdrop-blur-2xl rounded-[3.5rem] border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.2)] relative overflow-hidden flex flex-col transform-style-3d">
                
                 {/* Glass Reflection Overlay */}
                 <div className="absolute top-0 left-0 w-[150%] h-[50%] bg-gradient-to-b from-white/5 to-transparent -rotate-12 transform origin-top-left pointer-events-none z-50" />

                 {/* Notch / Dynamic Island */}
                 <div className="absolute top-3 inset-x-0 flex justify-center z-40">
                    <div className="w-28 h-8 bg-black rounded-full flex items-center justify-between px-3 border border-white/5 shadow-inner">
                        <div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                        <div className="w-2 h-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                    </div>
                 </div>

                 {/* Screen Content */}
                 <div className="flex-1 relative pt-14 pb-6 flex flex-col px-4 z-10">
                    
                    {/* Header */}
                    <div className="flex items-center gap-4 pb-6 border-b border-white/5">
                       <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-[2px] shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                          <div className="w-full h-full bg-[#0A0A0C] rounded-full flex items-center justify-center">
                             <Bot className="w-5 h-5 text-indigo-400" />
                          </div>
                       </div>
                       <div>
                          <h4 className="font-bold text-white text-base tracking-tight flex items-center gap-2">
                             Nexus AI <span className="bg-indigo-500/20 text-indigo-300 text-[9px] px-1.5 py-0.5 rounded font-mono uppercase">Pro</span>
                          </h4>
                          <p className="text-xs text-emerald-400/80 font-mono flex items-center gap-1 mt-0.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> System Active</p>
                       </div>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 py-6 flex flex-col gap-6 overflow-hidden relative">
                       
                       {/* AI Message 1 */}
                       <div ref={msg1Ref} className="flex flex-col gap-2">
                          <div className="bg-[#111111]/5 backdrop-blur-md border border-white/10 text-white p-4 rounded-2xl rounded-tl-sm shadow-[0_8px_30px_rgba(0,0,0,0.12)] w-full max-w-[90%]">
                             <p className="text-[13px] font-medium leading-relaxed">
                               Good Morning! 👋<br/><br/>
                               I've analyzed your schedule. Today's priorities:
                             </p>
                             <div className="mt-3 flex flex-col gap-2">
                                <div className="bg-[#111111]/5 rounded-lg p-2.5 flex items-center gap-3 border border-white/5">
                                   <div className="w-6 h-6 rounded bg-emerald-500/20 flex items-center justify-center"><Zap className="w-3 h-3 text-emerald-400" /></div>
                                   <span className="text-xs text-white/80">Complete Q3 Dashboard</span>
                                </div>
                                <div className="bg-[#111111]/5 rounded-lg p-2.5 flex items-center gap-3 border border-white/5">
                                   <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center"><Command className="w-3 h-3 text-indigo-400" /></div>
                                   <span className="text-xs text-white/80">Design Sync @ 10:30 AM</span>
                                </div>
                             </div>
                          </div>
                       </div>

                       {/* User Message */}
                       <div ref={msg2Ref} className="flex gap-2 justify-end self-end max-w-[85%]">
                          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-3.5 rounded-2xl rounded-br-sm shadow-[0_10px_25px_rgba(99,102,241,0.3)]">
                             <p className="text-[13px] font-medium leading-relaxed">
                               Can you book a meeting room for 11 AM?
                             </p>
                          </div>
                       </div>

                       {/* AI Message 2 */}
                       <div ref={msg3Ref} className="flex flex-col gap-2">
                          <div className="bg-[#111111]/5 backdrop-blur-md border border-white/10 text-white p-4 rounded-2xl rounded-tl-sm shadow-[0_8px_30px_rgba(0,0,0,0.12)] w-full max-w-[90%]">
                             <p className="text-[13px] font-medium leading-relaxed">
                               Done. <strong className="text-indigo-400 font-semibold">Room A (Zen)</strong> is booked and added to your calendar. ✅
                             </p>
                          </div>
                       </div>

                       {/* Typing Indicator */}
                       <div ref={typingRef} className="flex gap-2 items-center absolute bottom-0 left-0">
                          <div className="bg-[#111111]/5 border border-white/10 p-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center shadow-lg h-10 backdrop-blur-md">
                             <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                             <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                             <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                          </div>
                       </div>

                    </div>

                    {/* Input Area */}
                    <div className="mt-auto z-10 pt-4">
                       <div className="w-full h-12 bg-[#111111]/5 backdrop-blur-xl rounded-2xl border border-white/10 px-4 flex items-center shadow-inner gap-3 relative overflow-hidden">
                          {/* Glowing scanning effect in input */}
                          <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent animate-[slide_3s_linear_infinite]" />
                          <Bot className="w-4 h-4 text-white/40" />
                          <span className="text-[13px] font-medium text-white/40 tracking-wide">Command Nexus AI...</span>
                       </div>
                    </div>

                 </div>

              </div>

            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
