"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users, CheckCircle2, ScanFace, Activity, Fingerprint } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene2CheckIn() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Animation Refs
  const scannerLaserRef = useRef<HTMLDivElement>(null);
  const faceRingsRef = useRef<HTMLDivElement[]>([]);
  const dataPointsRef = useRef<HTMLDivElement[]>([]);
  const checkmarkContainerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=300%",
          pin: sectionRef.current,
          scrub: 1.5,
        }
      });

      // Initial States
      gsap.set(scannerLaserRef.current, { top: "0%", opacity: 0 });
      gsap.set(faceRingsRef.current, { scale: 0.5, opacity: 0, rotateX: 45 });
      gsap.set(dataPointsRef.current, { opacity: 0, scale: 0, y: 20 });
      gsap.set(checkmarkContainerRef.current, { scale: 0, opacity: 0 });
      gsap.set(notificationRef.current, { x: 50, opacity: 0 });
      gsap.set(progressBarRef.current, { width: "10%" });
      gsap.set(counterRef.current, { innerHTML: "24" });

      // 1. Activate Scanner
      tl.to(faceRingsRef.current, { scale: 1, opacity: 1, rotateX: 0, stagger: 0.2, duration: 2, ease: "power3.out" }, 0)
        .to(scannerLaserRef.current, { opacity: 1, duration: 0.5 }, 0.5)
        
        // 2. Scan Process
        .to(scannerLaserRef.current, { top: "100%", duration: 3, ease: "none" }, 1)
        .to(dataPointsRef.current, { opacity: 1, scale: 1, y: 0, stagger: 0.2, duration: 1, ease: "back.out(2)" }, 1.5)
        
        // 3. Verification Success
        .to(scannerLaserRef.current, { opacity: 0, duration: 0.5 }, 4)
        .to(faceRingsRef.current, { borderColor: "rgba(16, 185, 129, 0.5)", backgroundColor: "rgba(16, 185, 129, 0.05)", duration: 0.5 }, 4)
        .to(checkmarkContainerRef.current, { scale: 1, opacity: 1, duration: 1, ease: "back.out(2)" }, 4)
        
        // 4. Update Dashboard
        .to(notificationRef.current, { x: 0, opacity: 1, duration: 1, ease: "power3.out" }, 4.5)
        .to(counterRef.current, { innerHTML: 25, duration: 1, snap: { innerHTML: 1 } }, 4.5)
        .to(progressBarRef.current, { width: "12%", duration: 1, ease: "power2.out" }, 4.5)
        
        // 5. Cleanup / Float
        .to(faceRingsRef.current, { y: -20, stagger: 0.1, duration: 2, ease: "sine.inOut" }, 5.5);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-[#050505]">
      <div ref={triggerRef} className="w-full">
        <section 
          ref={sectionRef} 
          className="h-screen w-full relative overflow-hidden flex items-center justify-center border-b border-white/5 font-sans"
        >
          {/* AMBIENT GLOWS */}
          <div className="absolute top-[20%] left-[10%] w-[50vw] h-[50vw] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none z-0" />
          <div className="absolute bottom-[-10%] right-[20%] w-[40vw] h-[40vw] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none z-0" />

          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center px-8 z-10">

            {/* LEFT SIDE: Premium Abstract Biometric Scanner */}
            <div className="relative h-[600px] w-full flex items-center justify-center">
              
              {/* Glass Container */}
              <div className="w-[400px] h-[500px] bg-[#111111]/80 backdrop-blur-2xl rounded-[3rem] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.8)] relative overflow-hidden flex items-center justify-center perspective-[1000px]">
                 
                 {/* Decorative Grid */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                 {/* Top Bar */}
                 <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
                    <div className="flex gap-2">
                       <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                       <span className="w-2 h-2 rounded-full bg-[#111111]/20" />
                       <span className="w-2 h-2 rounded-full bg-[#111111]/20" />
                    </div>
                    <ScanFace className="w-5 h-5 text-white/50" />
                 </div>

                 {/* Laser Scanner Line */}
                 <div ref={scannerLaserRef} className="absolute left-0 w-full h-[2px] bg-indigo-500 z-30 shadow-[0_0_20px_#6366f1,0_0_40px_#6366f1]" />

                 {/* Abstract Face Rings */}
                 <div className="relative w-64 h-64 flex items-center justify-center transform-style-3d">
                    {[3, 2, 1].map((i, index) => (
                      <div 
                        key={i}
                        ref={el => { if (el) faceRingsRef.current[index] = el; }}
                        className="absolute rounded-full border border-indigo-500/30 bg-indigo-500/5 mix-blend-screen transition-colors duration-500"
                        style={{ width: `${i * 30}%`, height: `${i * 30}%` }}
                      />
                    ))}
                    
                    {/* Central Icon */}
                    <div className="absolute w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center border border-indigo-500/20 backdrop-blur-md">
                       <Fingerprint strokeWidth={1} className="w-10 h-10 text-indigo-400" />
                    </div>
                 </div>

                 {/* Data Points */}
                 <div className="absolute inset-0 pointer-events-none z-20">
                    <div ref={el => { if(el) dataPointsRef.current[0] = el; }} className="absolute top-[30%] left-[20%] bg-[#111111]/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg text-[10px] font-mono text-white/80">ID_MATCH: 99.8%</div>
                    <div ref={el => { if(el) dataPointsRef.current[1] = el; }} className="absolute bottom-[40%] right-[15%] bg-[#111111]/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg text-[10px] font-mono text-white/80">GEO: HQ_LOBBY</div>
                    <div ref={el => { if(el) dataPointsRef.current[2] = el; }} className="absolute bottom-[20%] left-[30%] bg-[#111111]/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-lg text-[10px] font-mono text-indigo-300">AUTH_TOKEN_GENERATED</div>
                 </div>

                 {/* Success Overlay */}
                 <div ref={checkmarkContainerRef} className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-40">
                    <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.3)] mb-4">
                       <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    </div>
                    <div className="text-emerald-400 font-mono tracking-widest text-sm font-bold">VERIFIED</div>
                 </div>

              </div>

              {/* Floating Notification */}
              <div ref={notificationRef} className="absolute top-20 right-[-20px] bg-[#1A1A1A]/95 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/10 flex items-start gap-4 z-50">
                <div className="bg-emerald-500/20 rounded-full p-2 mt-1 border border-emerald-500/30">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm tracking-wide">Attendance Recorded</div>
                  <div className="text-[11px] text-white/60 mt-1 font-mono">USER: <span className="text-white">Alex Rivera</span></div>
                  <div className="text-[11px] text-white/60 font-mono">TIME: <span className="text-white">09:02 AM</span></div>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE: Text & Dashboard */}
            <div className="flex flex-col justify-center">
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111]/5 border border-white/10 text-white/80 text-xs font-bold uppercase tracking-[0.2em] mb-8 w-max">
                <ScanFace className="w-4 h-4 text-white/80" /> Biometric Sync
              </div>

              <h2 className="text-[12vw] sm:text-[9vw] lg:text-[4vw] font-black text-white mb-4 lg:mb-6 tracking-tighter leading-[1.1]">
                Walk In.<br />
                <span className="text-white">You're Checked In.</span>
              </h2>

              <p className="text-base sm:text-lg text-white/60 mb-8 lg:mb-12 leading-relaxed max-w-lg font-medium">
                Eliminate queues and manual logging. As employees enter the lobby, facial recognition and biometric kiosks instantly sync their presence to the live dashboard.
              </p>

              {/* Premium Dark Dashboard Counter */}
              <div className="bg-[#111111]/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl border border-white/10 relative overflow-hidden group max-w-lg">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-[50px] pointer-events-none" />

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#111111]/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner">
                      <Users className="w-6 h-6 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white tracking-wide">Checked In Today</h4>
                      <p className="text-[11px] text-white/50 font-mono mt-1 uppercase tracking-wider">Live HQ Counter</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_#34d399]" />
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Live</span>
                  </div>
                </div>

                <div className="flex items-baseline gap-3 mb-2">
                  <span ref={counterRef} className="text-6xl font-black text-white tracking-tighter font-mono">24</span>
                  <span className="text-2xl font-bold text-white/30 font-mono">/ 250</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-3 bg-black/10 rounded-full mt-6 overflow-hidden shadow-inner">
                  <div ref={progressBarRef} className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full relative shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                     <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]" />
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
