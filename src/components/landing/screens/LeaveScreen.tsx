"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LeaveScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], { y: 20, opacity: 0 });
      gsap.set(calendarRef.current, { scale: 0.95, opacity: 0 });

      tl.to(calendarRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 })
        .to([card1Ref.current, card2Ref.current, card3Ref.current], {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        }, "-=0.4");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 p-6 flex flex-col font-sans">
      <header className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
        <h2 className="text-xl font-semibold text-slate-800">Leave Management</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-indigo-700 transition">
          Apply Leave
        </button>
      </header>

      <div className="flex flex-1 gap-6">
        {/* Calendar Simulation */}
        <div ref={calendarRef} className="flex-[2] bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium text-slate-700">August 2026</span>
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs">&lt;</div>
              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs">&gt;</div>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-semibold text-slate-400">
            <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
          </div>
          <div className="grid grid-cols-7 gap-2 flex-1 auto-rows-fr">
            {/* Mock calendar days */}
            {Array.from({ length: 28 }).map((_, i) => (
              <div 
                key={i} 
                className={`rounded-md flex items-center justify-center text-sm ${
                  i === 12 ? 'bg-indigo-100 text-indigo-700 font-bold' : 
                  i === 15 || i === 16 ? 'bg-amber-100 text-amber-700' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Requests List */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="text-sm font-semibold text-slate-500 mb-1">Recent Requests</div>
          
          <div ref={card1Ref} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-2">
              <div className="font-medium text-sm text-slate-800">Sick Leave</div>
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Pending</span>
            </div>
            <div className="text-xs text-slate-500">Aug 15 - Aug 16</div>
          </div>

          <div ref={card2Ref} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-2">
              <div className="font-medium text-sm text-slate-800">Vacation</div>
              <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Approved</span>
            </div>
            <div className="text-xs text-slate-500">Jul 10 - Jul 14</div>
          </div>

          <div ref={card3Ref} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 opacity-60">
            <div className="flex justify-between items-start mb-2">
              <div className="font-medium text-sm text-slate-800">Personal</div>
              <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Rejected</span>
            </div>
            <div className="text-xs text-slate-500">Jun 05</div>
          </div>
        </div>
      </div>
    </div>
  );
}
