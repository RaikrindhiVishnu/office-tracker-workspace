"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function TasksScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const task1CheckRef = useRef<SVGSVGElement>(null);
  const task1TextRef = useRef<HTMLDivElement>(null);
  const task2CheckRef = useRef<SVGSVGElement>(null);
  const task2TextRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set([task1CheckRef.current, task2CheckRef.current], { scale: 0, opacity: 0 });
      gsap.set(progressCircleRef.current, { strokeDasharray: "100", strokeDashoffset: "100" });

      tl.to(progressCircleRef.current, { strokeDashoffset: "60", duration: 1, ease: "power2.out", delay: 0.5 })
        // Task 1 complete animation
        .to(task1CheckRef.current, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, "+=0.5")
        .to(task1TextRef.current, { color: "#94a3b8", textDecoration: "line-through", duration: 0.2 }, "-=0.2")
        .to(progressCircleRef.current, { strokeDashoffset: "30", duration: 0.5, ease: "power2.out" }, "-=0.2")
        
        // Task 2 complete animation
        .to(task2CheckRef.current, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, "+=0.8")
        .to(task2TextRef.current, { color: "#94a3b8", textDecoration: "line-through", duration: 0.2 }, "-=0.2")
        .to(progressCircleRef.current, { strokeDashoffset: "0", duration: 0.5, ease: "power2.out" }, "-=0.2");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 p-6 flex flex-col font-sans">
      <header className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">My Tasks</h2>
          <div className="text-sm text-slate-500">Today, Aug 7</div>
        </div>
        
        {/* Circular Progress */}
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e2e8f0" strokeWidth="4"></circle>
            <circle 
              ref={progressCircleRef}
              cx="18" 
              cy="18" 
              r="15.915" 
              fill="none" 
              stroke="#22c55e" 
              strokeWidth="4" 
              strokeLinecap="round"
            ></circle>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-700">
            ✓
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3 flex-1">
        
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-4 transition-all">
          <div className="mt-0.5 relative w-5 h-5 rounded border border-slate-300 bg-slate-50 flex items-center justify-center">
            <svg ref={task1CheckRef} className="w-3.5 h-3.5 text-green-500 absolute" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div className="flex-1">
            <div ref={task1TextRef} className="text-sm font-medium text-slate-800 transition-colors">Design UI Components</div>
            <div className="text-xs text-slate-500 mt-1">High Priority • Project X</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-4 transition-all">
          <div className="mt-0.5 relative w-5 h-5 rounded border border-slate-300 bg-slate-50 flex items-center justify-center">
            <svg ref={task2CheckRef} className="w-3.5 h-3.5 text-green-500 absolute" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div className="flex-1">
            <div ref={task2TextRef} className="text-sm font-medium text-slate-800 transition-colors">API Integration</div>
            <div className="text-xs text-slate-500 mt-1">Medium Priority • Backend</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-4 opacity-50">
          <div className="mt-0.5 relative w-5 h-5 rounded border border-green-500 bg-green-50 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-green-500 absolute" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-slate-400 line-through">Standup Meeting</div>
            <div className="text-xs text-slate-400 mt-1">10:00 AM</div>
          </div>
        </div>

      </div>
    </div>
  );
}
