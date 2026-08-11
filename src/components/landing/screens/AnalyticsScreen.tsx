"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AnalyticsScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartBarsRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Reset
      gsap.set(numberRef.current, { textContent: "0" });
      gsap.set(percentRef.current, { textContent: "0%" });
      
      const bars = chartBarsRef.current?.children;
      if (bars) {
        gsap.set(bars, { scaleY: 0, transformOrigin: "bottom" });
        
        tl.to(bars, {
          scaleY: 1,
          duration: 1.5,
          stagger: 0.1,
          ease: "elastic.out(1, 0.7)",
          delay: 0.3
        });
      }

      // Counter animation
      tl.to(numberRef.current, {
        textContent: "548",
        duration: 1.5,
        ease: "power2.out",
        snap: { textContent: 1 },
      }, 0.3)
      .to(percentRef.current, {
        textContent: "92%",
        duration: 1.5,
        ease: "power2.out",
        snap: { textContent: 1 },
      }, 0.3);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 p-6 flex flex-col font-sans">
      <header className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Workspace Analytics</h2>
          <div className="text-sm text-slate-500">Live Overview</div>
        </div>
        <div className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm text-xs font-medium text-slate-600 flex items-center gap-2">
          <span>This Week</span>
          <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </header>

      <div className="flex gap-4 mb-6">
        {/* KPI Cards */}
        <div className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <div className="text-sm font-medium text-slate-500 mb-2">Total Employees</div>
          <div className="flex items-end justify-between">
            <div ref={numberRef} className="text-3xl font-bold text-slate-800 leading-none">0</div>
            <div className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded flex items-center">
              +12 <svg className="w-3 h-3 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
            </div>
          </div>
        </div>
        
        <div className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-50 rounded-bl-full -z-0"></div>
          <div className="relative z-10 text-sm font-medium text-slate-500 mb-2">Avg. Attendance</div>
          <div className="relative z-10 flex items-end justify-between">
            <div className="text-3xl font-bold text-indigo-600 leading-none"><span ref={percentRef}>0%</span></div>
            <div className="text-xs font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded flex items-center">
              +4% <svg className="w-3 h-3 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Simulation */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col">
        <div className="text-sm font-semibold text-slate-700 mb-4">Weekly Attendance Trends</div>
        
        <div className="flex-1 relative flex items-end gap-2 pb-6 pt-4 px-2" ref={chartBarsRef}>
          {/* Y-Axis lines (background) */}
          <div className="absolute inset-0 flex flex-col justify-between py-6 px-2 pointer-events-none opacity-20">
            <div className="w-full border-t border-slate-400 border-dashed"></div>
            <div className="w-full border-t border-slate-400 border-dashed"></div>
            <div className="w-full border-t border-slate-400 border-dashed"></div>
          </div>

          {/* Bars */}
          <div className="flex-1 bg-indigo-100 rounded-t-sm h-[60%] relative group">
            <div className="absolute inset-0 bg-indigo-500 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-400">Mon</div>
          </div>
          <div className="flex-1 bg-indigo-200 rounded-t-sm h-[75%] relative group">
             <div className="absolute inset-0 bg-indigo-500 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-400">Tue</div>
          </div>
          <div className="flex-1 bg-indigo-400 rounded-t-sm h-[90%] relative group shadow-[0_0_10px_rgba(99,102,241,0.5)]">
             <div className="absolute inset-0 bg-indigo-500 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-800 font-bold">Wed</div>
             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap hidden group-hover:block z-10">92% Attended</div>
          </div>
          <div className="flex-1 bg-indigo-200 rounded-t-sm h-[80%] relative group">
             <div className="absolute inset-0 bg-indigo-500 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-400">Thu</div>
          </div>
          <div className="flex-1 bg-indigo-100 rounded-t-sm h-[65%] relative group">
             <div className="absolute inset-0 bg-indigo-500 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-400">Fri</div>
          </div>
        </div>
      </div>

    </div>
  );
}
