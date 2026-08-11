"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AttendanceScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);
  const checkRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

      // Reset
      gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], { x: -200, opacity: 0 });
      gsap.set(checkRef.current, { scale: 0, opacity: 0 });
      gsap.set(scannerRef.current, { backgroundColor: "transparent", borderColor: "#cbd5e1" });

      // Employee 1 walks in
      tl.to(card1Ref.current, { x: 0, opacity: 1, duration: 1, ease: "power2.out" })
        // Scanner activates
        .to(scannerRef.current, { backgroundColor: "#dcfce7", borderColor: "#22c55e", duration: 0.3 })
        .to(checkRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" })
        // Employee 1 walks out
        .to(card1Ref.current, { x: 200, opacity: 0, duration: 1, ease: "power2.in", delay: 0.5 })
        // Reset scanner
        .to(scannerRef.current, { backgroundColor: "transparent", borderColor: "#cbd5e1", duration: 0.2 }, "-=0.5")
        .set(checkRef.current, { scale: 0, opacity: 0 })

        // Employee 2 walks in
        .to(card2Ref.current, { x: 0, opacity: 1, duration: 1, ease: "power2.out" })
        .to(scannerRef.current, { backgroundColor: "#dcfce7", borderColor: "#22c55e", duration: 0.3 })
        .to(checkRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" })
        .to(card2Ref.current, { x: 200, opacity: 0, duration: 1, ease: "power2.in", delay: 0.5 })
        .to(scannerRef.current, { backgroundColor: "transparent", borderColor: "#cbd5e1", duration: 0.2 }, "-=0.5")
        .set(checkRef.current, { scale: 0, opacity: 0 });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 p-6 flex flex-col font-sans">
      <header className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
        <h2 className="text-xl font-semibold text-slate-800">Live Attendance</h2>
        <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
          48 Present
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden gap-12">
        {/* Check-in Area */}
        <div className="relative w-64 h-48 flex items-center justify-center">
          
          {/* Employee Cards (Absolute positioned for animation) */}
          <div ref={card1Ref} className="absolute flex items-center gap-3 bg-white p-3 pr-6 rounded-full shadow-lg border border-slate-100 z-20">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">SJ</div>
            <div>
              <div className="font-semibold text-sm text-slate-800">Sarah Jenkins</div>
              <div className="text-xs text-slate-500">Design</div>
            </div>
          </div>

          <div ref={card2Ref} className="absolute flex items-center gap-3 bg-white p-3 pr-6 rounded-full shadow-lg border border-slate-100 z-20">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">MK</div>
            <div>
              <div className="font-semibold text-sm text-slate-800">Mike Ross</div>
              <div className="text-xs text-slate-500">Engineering</div>
            </div>
          </div>
          
        </div>

        {/* Biometric Scanner Simulation */}
        <div className="flex flex-col items-center">
          <div ref={scannerRef} className="w-24 h-24 rounded-2xl border-2 border-slate-300 flex items-center justify-center bg-white shadow-inner transition-colors">
            <svg ref={checkRef} className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
            {/* Fingerprint icon background */}
            <svg className="w-10 h-10 text-slate-300 absolute -z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"></path>
            </svg>
          </div>
          <div className="mt-4 text-sm text-slate-500 font-medium">Scanner Active</div>
        </div>
      </div>
    </div>
  );
}
