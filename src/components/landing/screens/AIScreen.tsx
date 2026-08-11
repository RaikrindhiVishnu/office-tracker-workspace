"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(TextPlugin);
}

export default function AIScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const typingRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIsTyping(false)
      });

      gsap.set(suggestionsRef.current, { opacity: 0, y: 20 });
      
      // Blinking cursor
      gsap.to(cursorRef.current, { opacity: 0, ease: "steps(1)", repeat: -1, duration: 0.5 });

      tl.to(typingRef.current, {
        text: "Hello Vishnu 👋<br/><br/>What would you like to know today?",
        duration: 3,
        ease: "none",
        delay: 0.5
      })
      .to(suggestionsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-slate-50 flex flex-col font-sans relative overflow-hidden">
      
      <header className="flex justify-between items-center px-6 py-4 border-b border-slate-200 bg-white z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-inner">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Office Tracker AI</h2>
            <div className="text-[10px] text-green-500 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 p-6 flex flex-col justify-end gap-6 pb-20">
        
        {/* AI Message */}
        <div className="flex gap-4 max-w-[85%]">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex-shrink-0 mt-1 flex items-center justify-center text-indigo-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div className="bg-white p-4 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200 text-sm text-slate-700 leading-relaxed min-w-[200px] min-h-[80px]">
            <span ref={typingRef}></span>
            <span ref={cursorRef} className="inline-block w-1.5 h-4 bg-indigo-500 ml-1 translate-y-1"></span>
          </div>
        </div>

        {/* Suggestions */}
        <div ref={suggestionsRef} className="flex gap-2 flex-wrap pl-12">
          <button className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs px-3 py-1.5 rounded-full hover:bg-indigo-100 transition">
            Generate Weekly Report
          </button>
          <button className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs px-3 py-1.5 rounded-full hover:bg-indigo-100 transition">
            Who is on leave today?
          </button>
        </div>

      </div>

      {/* Input area */}
      <div className="absolute bottom-0 w-full p-4 bg-white border-t border-slate-200">
        <div className="relative">
          <input type="text" placeholder="Type a message..." disabled={isTyping} className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-4 pr-12 text-sm focus:outline-none" />
          <button className="absolute right-1.5 top-1.5 w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center">
            <svg className="w-3.5 h-3.5 transform translate-x-[-1px] translate-y-[1px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
