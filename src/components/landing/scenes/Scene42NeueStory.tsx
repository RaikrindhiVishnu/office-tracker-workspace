"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene42NeueStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".neue-story-col", 
        { y: 100, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play reverse play reverse"
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#111111] text-[#E9E9E9] overflow-hidden font-sans border-t border-white/20 pt-10 pb-32">
      <div className="flex flex-col lg:flex-row min-h-[70vh]">
        
        {/* Col 1: Story */}
        <div className="neue-story-col w-full lg:w-[45%] px-4 sm:px-10 lg:pl-12 lg:pr-16 flex flex-col pt-10">
          <h3 className="text-xl font-medium mb-6">The Concept</h3>
          <div className="text-[26px] leading-[1.2] font-medium tracking-tight text-[#E9E9E9] flex flex-col gap-8">
            <p>
              Office Tracker is a comprehensive workspace management platform that reflects the dynamic needs of modern teams. Its clean interface and logical architecture are designed to bring order to the chaos of daily operations.
            </p>
            <p>
              The platform's subtle intelligence and nuanced tools evoke a sense of professional control. With its balanced and versatile design, Office Tracker is well-suited for a variety of use cases, from hybrid team coordination to enterprise resource planning. The software's understated elegance makes it an effective tool for leaders seeking modernity and refinement.
            </p>
          </div>
        </div>

        {/* Col 2: Core */}
        <div className="neue-story-col w-full lg:w-[27.5%] px-4 sm:px-10 lg:px-12 flex flex-col pt-10 border-t lg:border-t-0 lg:border-l border-white/20">
          <h3 className="text-xl font-medium mb-6">Core</h3>
          <ul className="text-[26px] leading-[1.2] font-medium tracking-tight flex flex-col">
            <li>Tasks</li>
            <li>Calendar</li>
            <li>Mail</li>
            <li>Chat</li>
            <li>Analytics</li>
            <li>Leave</li>
            <li>Settings</li>
            <li>+Custom</li>
          </ul>
        </div>

        {/* Col 3: Modules */}
        <div className="neue-story-col w-full lg:w-[27.5%] px-4 sm:px-10 lg:px-12 flex flex-col pt-10 border-t lg:border-t-0 lg:border-l border-white/20">
          <h3 className="text-xl font-medium mb-6">Modules</h3>
          <ul className="text-[26px] leading-[1.2] font-medium tracking-tight flex flex-col">
            <li>Bento Grid</li>
            <li>Cinematic</li>
            <li>HR Dashboard</li>
            <li>Admin Panel</li>
            <li>Super Admin</li>
            <li>Mobile App</li>
            <li>Integrations</li>
            <li>Reporting</li>
            <li>Security</li>
            <li>API Access</li>
            <li>Webhooks</li>
            <li>+Extensions</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
