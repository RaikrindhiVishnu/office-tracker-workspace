"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LaptopMockup from "../LaptopMockup";
import HomeScreen from "../screens/HomeScreen";
import LeaveScreen from "../screens/LeaveScreen";
import ProjectsScreen from "../screens/ProjectsScreen";
import TasksScreen from "../screens/TasksScreen";
import AIScreen from "../screens/AIScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Scene1Props {
  isReady?: boolean;
}

const MENU_ITEMS = [
  {
    id: "home",
    label: "Home",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  },
  {
    id: "leave",
    label: "Leave",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  },
  {
    id: "projects",
    label: "Projects",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  },
  {
    id: "ai",
    label: "AI",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  },
];

export default function Scene1Welcome({ isReady = true }: Scene1Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);

  // Left content refs
  const textContentRef = useRef<HTMLDivElement>(null);
  const iconContainerRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);

  // Laptop and Screen refs
  const laptopRef = useRef<HTMLDivElement>(null);
  const screensRef = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const stRef = useRef<ScrollTrigger | null>(null);

  // 1. Master Scroll Timeline (Runs ONCE on mount)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const numSections = MENU_ITEMS.length;

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=600%", // 600vh scroll duration
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const rawIndex = Math.floor(self.progress * numSections);
            const newIndex = Math.min(rawIndex, numSections - 1);
            setActiveIndex(prev => prev !== newIndex ? newIndex : prev);
          }
        }
      });
      stRef.current = scrollTl.scrollTrigger || null;

      // Animate transitions between screens within the scrub timeline
      const transitionScreen = (index: number) => {
        if (index === 0) return;

        const prevScreen = screensRef.current[index - 1];
        const nextScreen = screensRef.current[index];

        const step = 1 / numSections;
        const position = index * step;

        // Zoom out, blur, fade out previous
        scrollTl.to(prevScreen, {
          scale: 0.85,
          opacity: 0,
          filter: "blur(8px)",
          duration: step * 0.4,
          ease: "power2.inOut"
        }, position - (step * 0.2));

        // Ensure next screen starts zoomed out and blurred
        scrollTl.fromTo(nextScreen,
          { scale: 1.15, opacity: 0, filter: "blur(8px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: step * 0.4, ease: "power2.inOut" },
          position - (step * 0.1) // Slightly overlap
        );
      };

      for (let i = 1; i < numSections; i++) {
        transitionScreen(i);
      }

      // Initial state for screens
      screensRef.current.forEach((screen, i) => {
        if (i !== 0) {
          gsap.set(screen, { opacity: 0, pointerEvents: "none" });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 2. Initial Entrance Animation (Runs when isReady becomes true)
  useEffect(() => {
    if (!isReady) return;

    const ctx = gsap.context(() => {
      const enterTl = gsap.timeline();

      gsap.set(laptopRef.current, { x: 200, opacity: 0, scale: 0.9, rotateY: -10 });
      gsap.set(textContentRef.current, { opacity: 0, y: 30 });
      gsap.set(iconRefs.current, { opacity: 0, y: 20 });

      enterTl.to(textContentRef.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out" })
        .to(iconRefs.current, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, "-=0.5")
        .to(laptopRef.current, { x: 0, opacity: 1, scale: 1, rotateY: 0, duration: 1.5, ease: "expo.out" }, "-=1");
    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  // Handle horizontal icon active state animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Move active indicator box behind the icons
      const activeIcon = iconRefs.current[activeIndex];
      if (activeIcon && indicatorRef.current) {
        // Calculate position relative to container
        const left = activeIcon.offsetLeft;
        const width = activeIcon.offsetWidth;

        gsap.to(indicatorRef.current, {
          x: left,
          width: width,
          duration: 0.5,
          ease: "power3.out"
        });
      }

      // Pointer events for screens (only active one can be clicked)
      screensRef.current.forEach((screen, i) => {
        if (screen) {
          screen.style.pointerEvents = i === activeIndex ? "auto" : "none";
        }
      });

    }, containerRef);
    return () => ctx.revert();
  }, [activeIndex]);

  const handleTabClick = (index: number) => {
    if (stRef.current) {
      const start = stRef.current.start;
      const end = stRef.current.end;
      const progress = index / MENU_ITEMS.length;
      // Add a tiny offset so it lands exactly at the start of the section
      const targetScroll = start + (end - start) * progress + 5;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full relative">
      <div ref={containerRef} className="w-full bg-[#030305] relative overflow-hidden">

        {/* Premium Dark Theme Background Glows */}
        <div className="absolute inset-0 pointer-events-none opacity-60">
          <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-white/5 rounded-full blur-[150px] opacity-50" />
          <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-white/5 rounded-full blur-[150px] opacity-40" />
          <div className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[50vw] bg-white/5 rounded-full blur-[120px] opacity-60" />

          {/* subtle noise texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        </div>

        <div ref={pinSectionRef} className="h-screen w-full relative flex flex-col items-center justify-center">

          <div className="w-full h-full flex items-center justify-center relative z-10 px-8 lg:px-16 xl:px-24">

            {/* Left Side: Text and Horizontal Icons (50%) */}
            <div className="w-full lg:w-5/12 flex flex-col justify-center text-left pt-12 lg:pt-0">
              <div ref={textContentRef}>
                <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
                  with beautiful, <br />
                  flexible modules <br />
                  at your fingertips.
                </h1>
              </div>

              {/* Horizontal Icons Container */}
              <div className="relative mt-8" ref={iconContainerRef}>

                {/* Sliding Active Background Pill */}
                <div
                  ref={indicatorRef}
                  className="absolute top-0 bottom-0 bg-[#111111]/10 shadow-[inset_0_1px_3px_rgba(255,255,255,0.1)] border border-white/20 rounded-2xl transition-all"
                  style={{ width: 80, x: 0 }} // Default width/pos before GSAP kicks in
                />

                <div className="flex gap-2 relative z-10">
                  {MENU_ITEMS.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <div
                        key={item.id}
                        ref={el => { iconRefs.current[index] = el; }}
                        onClick={() => handleTabClick(index)}
                        className="flex flex-col items-center justify-center w-20 h-20 rounded-2xl cursor-pointer group"
                      >
                        {/* Icon Container */}
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${isActive ? 'bg-[#111111] text-white shadow-md' : 'bg-transparent text-white/50 group-hover:bg-[#111111]/10 group-hover:text-white'}`}>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {item.icon}
                          </svg>
                        </div>
                        <span className={`text-[10px] font-bold mt-2 transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white'}`}>
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Context/Helper Text beneath icons */}
              <div className="mt-8">
                <span className="text-sm font-medium text-white/50 bg-[#111111]/5 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Scroll to explore features
                </span>
              </div>

            </div>

            {/* Right Side: Tablet/Laptop (50%) */}
            <div className="w-full lg:w-7/12 flex items-center justify-end pl-12 h-full py-16 perspective-[2500px]">
              <div
                ref={laptopRef}
                className="w-full max-w-[950px] relative"
                style={{ transform: "rotateY(-5deg)" }} // Default tilt
              >
                <LaptopMockup className="transform-style-3d">

                  {/* Screen Components Stacked */}
                  <div ref={el => { screensRef.current[0] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <HomeScreen />
                  </div>

                  <div ref={el => { screensRef.current[1] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <LeaveScreen />
                  </div>

                  <div ref={el => { screensRef.current[2] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <ProjectsScreen />
                  </div>

                  <div ref={el => { screensRef.current[3] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <TasksScreen />
                  </div>

                  <div ref={el => { screensRef.current[4] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <AIScreen />
                  </div>

                  <div ref={el => { screensRef.current[5] = el; }} className="absolute inset-0 origin-center bg-[#111111] shadow-xl">
                    <AnalyticsScreen />
                  </div>

                </LaptopMockup>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
