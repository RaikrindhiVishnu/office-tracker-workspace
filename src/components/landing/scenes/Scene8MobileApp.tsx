"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bell, Fingerprint, ScanFace } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene8MobileApp() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const notifRef1 = useRef<HTMLDivElement>(null);
  const notifRef2 = useRef<HTMLDivElement>(null);
  const tapRef = useRef<HTMLDivElement>(null);
  const screenScanRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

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

      // Background Text Parallax
      gsap.to(bgTextRef.current, {
        xPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Initial States
      gsap.set(phoneRef.current, { rotationY: 25, rotationX: 10, scale: 0.8, opacity: 0, y: 100 });
      gsap.set([notifRef1.current, notifRef2.current], { x: 50, opacity: 0, scale: 0.9 });
      gsap.set(tapRef.current, { scale: 0, opacity: 0, x: 20, y: 20 });
      gsap.set(screenScanRef.current, { height: 0, opacity: 0 });

      // Animations
      tl.to(phoneRef.current, { rotationY: -5, rotationX: 5, scale: 1, opacity: 1, y: 0, duration: 2, ease: "power3.out" })
        
        // Notifications pop in
        .to(notifRef1.current, { x: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" }, "-=0.5")
        .to(notifRef2.current, { x: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.5)" }, "-=0.3")
        
        // Finger tap animation
        .to(tapRef.current, { scale: 1, opacity: 0.5, duration: 0.3 }, "+=0.3")
        .to(tapRef.current, { scale: 0, opacity: 0, duration: 0.3 })
        
        // Screen change / Scan effect
        .to(screenScanRef.current, { height: "100%", opacity: 0.5, duration: 1, ease: "power1.inOut" })
        .to(screenScanRef.current, { opacity: 0, duration: 0.2 })
        
        // Final float & tilt away
        .to(phoneRef.current, { y: -30, rotationY: -15, scale: 0.95, duration: 1.5, ease: "sine.inOut" });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section 
          ref={sectionRef} 
          className="h-screen w-full bg-[#030305] relative overflow-hidden flex items-center justify-center border-b border-white/10" 
          style={{ perspective: "1500px" }}
        >
          {/* MASSIVE BACKGROUND TYPOGRAPHY */}
          <div 
            ref={bgTextRef}
            className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap text-[25vw] font-black text-[#E8E8E8] select-none pointer-events-none tracking-tighter leading-none z-0"
          >
            ANYWHERE
          </div>

          {/* AMBIENT GLOWS */}
          <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none z-0" />
          <div className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vw] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

          {/* MAIN GRID CONTENT */}
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center px-8 z-10">
            
            {/* LEFT SIDE: PREMIUM MOBILE MOCKUP */}
            <div className="relative h-[650px] flex items-center justify-center">
              
              {/* Phone Container with 3D Transform */}
              <div ref={phoneRef} className="w-[320px] h-[650px] bg-[#1A1A1A] rounded-[3.5rem] border-[8px] border-[#2A2A2A] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden flex flex-col transform-style-3d">
                
                 {/* Glass Reflection Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-50 rounded-[3rem]" />
                 <div className="absolute top-[-20%] right-[-50%] w-[150%] h-[50%] bg-[#111111]/5 rotate-[-45deg] pointer-events-none z-50" />

                 {/* Notch / Dynamic Island */}
                 <div className="absolute top-2 inset-x-0 flex justify-center z-40">
                    <div className="w-24 h-7 bg-black rounded-full flex items-center justify-between px-3 shadow-inner">
                        <div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                        <div className="w-2 h-2 rounded-full bg-[#10b981]/20 border border-[#10b981]/40 shadow-[0_0_5px_#10b981]" />
                    </div>
                 </div>

                 {/* Screen Content */}
                 <div className="flex-1 bg-[#FAFAFA] relative pt-12 pb-4 flex flex-col rounded-[2.8rem] overflow-hidden m-1 shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]">
                    
                    {/* Header */}
                    <div className="px-6 py-4 flex justify-between items-center">
                       <h4 className="font-bold text-2xl tracking-tighter text-white">Nexus</h4>
                       <div className="w-10 h-10 bg-[#111111] rounded-full flex items-center justify-center shadow-sm border border-white/10">
                          <Bell className="w-4 h-4 text-white/60" />
                       </div>
                    </div>

                    {/* Main Action (Check-in) */}
                    <div className="flex-1 flex flex-col items-center justify-center gap-8 p-6 relative">
                       {/* Ripple rings */}
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-500/5 rounded-full animate-ping" style={{ animationDuration: "3s" }} />
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-indigo-500/10 rounded-full animate-ping" style={{ animationDuration: "2s" }} />
                       
                       <div className="w-32 h-32 bg-[#111111] rounded-full flex items-center justify-center shadow-[0_20px_40px_rgba(99,102,241,0.15)] relative z-10 border border-indigo-50">
                          <Fingerprint className="w-14 h-14 text-indigo-600 drop-shadow-md" strokeWidth={1.5} />
                          {/* Tap interaction point */}
                          <div ref={tapRef} className="absolute inset-0 bg-indigo-500 rounded-full mix-blend-multiply" />
                       </div>
                       
                       <div className="text-center z-10">
                          <h5 className="font-black tracking-tight text-white text-2xl mb-1">Check In</h5>
                          <p className="text-sm text-white/60 font-medium">Tap to authenticate</p>
                       </div>
                    </div>

                    {/* Fake Bottom App Bar */}
                    <div className="h-20 bg-[#111111]/80 backdrop-blur-md border-t border-white/10 flex items-center justify-around px-6 pb-4">
                       <div className="w-10 h-1 bg-slate-200 rounded-full" />
                       <div className="w-10 h-1 bg-slate-200 rounded-full" />
                       <div className="w-10 h-1 bg-slate-200 rounded-full" />
                    </div>

                    {/* Scan Overlay Effect */}
                    <div ref={screenScanRef} className="absolute top-0 left-0 w-full bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent mix-blend-overlay z-20 pointer-events-none" />

                 </div>

                 {/* Floating Notifications (Outside screen technically, but layered) */}
                 <div className="absolute top-32 right-[-60px] z-50 space-y-4 perspective-[500px]">
                    <div ref={notifRef1} className="bg-[#111111]/95 backdrop-blur-xl p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-white flex items-center gap-4 w-56 transform translate-z-[50px]">
                       <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                       </div>
                       <div>
                          <p className="text-[13px] font-black text-white tracking-tight leading-tight">Leave Approved</p>
                          <p className="text-[10px] text-white/60 font-medium">Just now</p>
                       </div>
                    </div>
                    
                    <div ref={notifRef2} className="bg-[#111111]/95 backdrop-blur-xl p-4 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.12)] border border-white flex items-center gap-4 w-56 ml-6 transform translate-z-[30px]">
                       <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                          <ScanFace className="w-5 h-5 text-white" />
                       </div>
                       <div>
                          <p className="text-[13px] font-black text-white tracking-tight leading-tight">Checked In</p>
                          <p className="text-[10px] text-white/60 font-medium">9:01 AM • HQ Office</p>
                       </div>
                    </div>
                 </div>

              </div>

            </div>

            {/* RIGHT SIDE: PREMIUM TYPOGRAPHY & COPY */}
            <div className="flex flex-col justify-center">
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-900/5 border border-indigo-900/10 text-indigo-700 text-xs font-bold uppercase tracking-[0.2em] mb-8 w-max">
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" /> Mobile Ecosystem
              </div>

              <h2 className="text-[10vw] lg:text-[5vw] leading-[0.9] font-medium tracking-tighter text-white mb-8 uppercase" style={{ fontFamily: "'Inter', sans-serif" }}>
                Power In<br />
                <span className="text-indigo-600 italic pr-4">Your Pocket.</span>
              </h2>
              
              <p className="text-lg lg:text-xl text-[#666666] mb-12 leading-relaxed max-w-lg font-medium">
                The Office Tracker app gives employees full control on the go. From geofenced check-ins to instant approvals, the whole office fits in your hand.
              </p>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 max-w-lg">
                 {["Geofenced Attendance", "Push Notifications", "Leave Requests", "Team Directory", "Live Chat", "Payslips"].map((feature, i) => (
                   <div key={i} className="flex items-center gap-3 group">
                      <div className="w-6 h-6 rounded-full bg-[#E5E5E5] group-hover:bg-indigo-600 transition-colors duration-300 flex items-center justify-center shrink-0">
                         <svg className="w-3 h-3 text-white group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm font-semibold text-white group-hover:text-indigo-600 transition-colors duration-300">{feature}</span>
                   </div>
                 ))}
              </div>

            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
