"use client";

import { ReactNode } from "react";

interface LaptopMockupProps {
  children: ReactNode;
  className?: string;
}

export default function LaptopMockup({ children, className = "" }: LaptopMockupProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[900px] perspective-[2500px] ${className}`}>
      
      {/* Tablet / iPad Pro Mockup */}
      <div className="relative z-10 mx-auto w-full aspect-[4/3] bg-neutral-900 rounded-[2rem] border-[12px] md:border-[16px] border-neutral-900 shadow-2xl overflow-hidden transform-style-3d ring-1 ring-white/10 ring-inset">
        
        {/* Inner Bezel highlight/shadow to make it look 3D */}
        <div className="absolute inset-0 border border-black/40 rounded-[1.2rem] pointer-events-none z-50"></div>
        
        {/* Webcam */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 flex justify-center items-center gap-2 z-50 bg-neutral-900 rounded-b-xl opacity-0">
          <div className="w-1.5 h-1.5 rounded-full bg-black/60 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]"></div>
        </div>

        {/* Real Webcam dot on the side bezel (iPad style) or top center */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] z-50"></div>
        
        {/* Screen Content Wrapper */}
        <div className="absolute inset-0 bg-slate-50 overflow-hidden rounded-[1.2rem] shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]">
          {children}
        </div>

        {/* Screen Glare (Subtle) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none z-40 transform -rotate-12 scale-150 translate-x-[20%]"></div>
      </div>
      
      {/* Floating Shadow directly underneath */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[70%] h-24 bg-black/40 blur-3xl rounded-[100%] z-0 transform rotateX-45"></div>
      
    </div>
  );
}
