"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene13Archive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef1 = useRef<HTMLHeadingElement>(null);
  const textRef2 = useRef<HTMLHeadingElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line-by-line text reveal for Top Typography
      gsap.fromTo(
        ".reveal-text-1",
        { y: "110%", rotation: 5 },
        {
          y: "0%",
          rotation: 0,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef1.current,
            start: "top 90%",
            end: "bottom 50%",
            scrub: 1.5,
          },
        }
      );

      // Line-by-line text reveal for Bottom Typography
      gsap.fromTo(
        ".reveal-text-2",
        { y: "110%", rotation: 5 },
        {
          y: "0%",
          rotation: 0,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef2.current,
            start: "top 90%",
            end: "bottom 60%",
            scrub: 1.5,
          },
        }
      );

      // Book float and rotation animation
      gsap.fromTo(
        bookRef.current,
        { y: 150, rotationY: -10, rotationZ: 5, scale: 0.95 },
        {
          y: -100,
          rotationY: 10,
          rotationZ: -5,
          scale: 1.05,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 20%",
            scrub: 1.5,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Mock data for the left column index
  const indices = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    title: `Project ${String(i + 1).padStart(2, "0")}`,
    year: 2026 - Math.floor(i / 5),
  }));

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[150vh] bg-[#F2F2F2] text-slate-900 overflow-hidden font-sans"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background Grid Lines (12 Columns) */}
      <div className="absolute inset-0 pointer-events-none flex z-0 opacity-40">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex-1 border-r border-slate-900/10 h-full" style={{ borderLeft: i === 0 ? '1px solid rgba(15, 23, 42, 0.1)' : 'none' }} />
        ))}
      </div>

      {/* Main Grid Content */}
      <div className="relative z-10 w-full h-full px-4 lg:px-8 max-w-[2000px] mx-auto">
        
        {/* Top Header Row */}
        <div className="w-full flex justify-between text-[9px] sm:text-[10px] tracking-widest uppercase pt-6 pb-20 font-medium opacity-60">
          <span className="w-1/4">Term / Status</span>
          <span className="w-1/4">Title / Year</span>
          <span className="w-1/2 text-right">Office Tracker Awwwards EST 2026</span>
        </div>

        {/* First Section (Cols) */}
        <div className="grid grid-cols-12 gap-0">
          
          {/* Col 1-3: Index List */}
          <div className="col-span-12 md:col-span-3 lg:col-span-3 text-[9px] uppercase tracking-widest text-slate-500 pr-8 hidden md:block">
            <div className="flex flex-col gap-1.5">
              {indices.map((item) => (
                <div key={item.id} className="flex hover:text-slate-900 cursor-pointer transition-colors duration-300">
                  <span className="w-8">{String(item.id).padStart(2, "0")}</span>
                  <span className="flex-1 text-left truncate">
                    {item.title} - {item.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4-8: Top Typography */}
          <div className="col-span-12 md:col-span-5 lg:col-span-5 pt-0 md:pt-10">
            <div
              ref={textRef1}
              className="text-[12vw] md:text-[6vw] lg:text-[4.5vw] leading-[0.85] tracking-tighter uppercase font-medium m-0 p-0"
              style={{ fontWeight: 400 }}
            >
              {[
                { text: "OFFICE TRACKER", cls: "" },
                { text: "EXPERIMENT", cls: "" },
                { text: "SPACE", cls: "" },
                { text: "IS AN EVOLVING", cls: "ml-[10%]" },
                { text: "ARCHIVE OF", cls: "ml-[35%] text-slate-900" },
                { text: "UNPUBLISHED", cls: "ml-[10%]" },
                { text: "WORKS", cls: "ml-[10%]" },
              ].map((line, i) => (
                <div key={i} className={`overflow-hidden py-1 ${line.cls}`}>
                  <div className="reveal-text-1 origin-bottom-left" style={{ transform: "translateY(110%) rotate(5deg)" }}>{line.text}</div>
                </div>
              ))}
            </div>
            
            {/* Small text below first header block */}
            <div className="mt-12 text-[10px] max-w-[250px] leading-relaxed opacity-60">
              Started as an internal design lab, the project focuses on finding new forms of visual communication. Building an interactive catalog of office achievements and statistics.
            </div>
          </div>

          {/* Col 9-12: 3D Object */}
          <div className="col-span-12 md:col-span-4 lg:col-span-4 mt-20 md:mt-32 relative perspective-[1200px] flex justify-center md:justify-start">
            <div 
              ref={bookRef}
              className="w-[80vw] md:w-[25vw] max-w-[400px] aspect-[3/4] relative transform-style-3d shadow-2xl"
            >
              {/* Front cover */}
              <div className="absolute inset-0 bg-[#1A1A1A] flex flex-col items-center justify-center text-[#F2F2F2] border-r-4 border-b-4 border-[#333333]">
                <div className="w-[80%] h-[80%] border border-[#333333] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                  {/* Abstract graphic inside book */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute w-[150%] h-[20px] bg-[#00E5FF] top-[20%] -left-[10%] -rotate-12" />
                    <div className="absolute w-[150%] h-[40px] bg-[#FF3366] top-[50%] -left-[10%] rotate-45" />
                    <div className="absolute w-[150%] h-[15px] bg-[#FFD700] top-[80%] -left-[10%] -rotate-6" />
                  </div>
                  <span className="text-4xl md:text-5xl font-bold uppercase tracking-tighter z-10">2026</span>
                  <span className="text-xs tracking-widest mt-4 uppercase z-10">Annual Report</span>
                </div>
              </div>
              {/* Pages edge */}
              <div className="absolute top-0 right-[-20px] w-[20px] h-full bg-[#E5E5E5] transform origin-left rotate-y-90 border-l border-[#CCCCCC] flex flex-col justify-evenly py-4">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className="w-full h-[1px] bg-[#CCCCCC]" />
                ))}
              </div>
            </div>
          </div>
          
        </div>

        {/* Second Section: Bottom Typography */}
        <div className="grid grid-cols-12 gap-0 mt-[15vh] md:mt-[25vh] pb-[20vh]">
          <div className="col-span-12 md:col-span-8 lg:col-span-7">
            <div
              ref={textRef2}
              className="text-[12vw] md:text-[7vw] lg:text-[5.5vw] leading-[0.85] tracking-tighter uppercase font-medium m-0 p-0"
              style={{ fontWeight: 400 }}
            >
              {[
                { text: "OFFICE TRACKER", cls: "" },
                { text: "EXPERIMENT", cls: "" },
                { text: "SPACE", cls: "" },
                { text: "IS ROOTED IN", cls: "ml-[10%]" },
                { text: "SOMETHING", cls: "ml-[20%]" },
                { text: "LARGER THAN", cls: "ml-[35%]" },
                { text: "IT SEEMS", cls: "ml-[45%]" },
              ].map((line, i) => (
                <div key={i} className={`overflow-hidden py-1 ${line.cls}`}>
                  <div className="reveal-text-2 origin-bottom-left" style={{ transform: "translateY(110%) rotate(5deg)" }}>{line.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
