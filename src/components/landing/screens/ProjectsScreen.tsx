"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ProjectsScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], { x: -30, opacity: 0 });
      gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left" });

      tl.to([card1Ref.current, card2Ref.current, card3Ref.current], {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.15,
        ease: "power2.out",
        delay: 0.2
      })
      .to(progressBarRef.current, {
        scaleX: 1,
        duration: 1,
        ease: "power3.inOut"
      }, "-=0.2");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 p-6 flex flex-col font-sans">
      <header className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Q3 Website Redesign</h2>
          <div className="text-sm text-slate-500 mt-1 flex items-center gap-2">
            <span>Overall Progress</span>
            <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div ref={progressBarRef} className="h-full bg-indigo-500 w-[65%]" />
            </div>
            <span className="text-xs font-bold text-indigo-600">65%</span>
          </div>
        </div>
        <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">SJ</div>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-600">MK</div>
          <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">+3</div>
        </div>
      </header>

      <div className="flex flex-1 gap-4 overflow-hidden">
        {/* Kanban Columns */}
        
        {/* To Do */}
        <div className="flex-1 bg-slate-100/50 rounded-xl p-3 flex flex-col gap-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">To Do (2)</div>
          
          <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 opacity-60">
            <div className="text-sm font-medium text-slate-700 mb-2">Write copy for home</div>
            <div className="flex justify-between items-center">
              <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded">Marketing</span>
              <div className="w-5 h-5 rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 opacity-60">
            <div className="text-sm font-medium text-slate-700 mb-2">Setup CI/CD pipeline</div>
            <div className="flex justify-between items-center">
              <span className="bg-purple-100 text-purple-700 text-[10px] px-2 py-0.5 rounded">DevOps</span>
              <div className="w-5 h-5 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>

        {/* In Progress */}
        <div className="flex-1 bg-slate-100/50 rounded-xl p-3 flex flex-col gap-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">In Progress (3)</div>
          
          <div ref={card1Ref} className="bg-white p-3 rounded-lg shadow-sm border-l-2 border-l-amber-400 border-y border-r border-slate-200">
            <div className="text-sm font-medium text-slate-800 mb-2">Design UI Components</div>
            <div className="flex justify-between items-center">
              <span className="bg-pink-100 text-pink-700 text-[10px] px-2 py-0.5 rounded">Design</span>
              <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">SJ</div>
            </div>
          </div>

          <div ref={card2Ref} className="bg-white p-3 rounded-lg shadow-sm border-l-2 border-l-amber-400 border-y border-r border-slate-200">
            <div className="text-sm font-medium text-slate-800 mb-2">API Integration</div>
            <div className="flex justify-between items-center">
              <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded">Backend</span>
              <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[10px] font-bold">MK</div>
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="flex-1 bg-slate-100/50 rounded-xl p-3 flex flex-col gap-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Done</div>
          
          <div ref={card3Ref} className="bg-white p-3 rounded-lg shadow-sm border-l-2 border-l-green-400 border-y border-r border-slate-200 opacity-80">
            <div className="text-sm font-medium text-slate-700 mb-2 line-through decoration-slate-300">Initial wireframes</div>
            <div className="flex justify-between items-center">
              <span className="bg-pink-100 text-pink-700 text-[10px] px-2 py-0.5 rounded">Design</span>
              <div className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Done
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
