"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene45NeueLanguages() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Sidebar text staggered reveal
      gsap.fromTo(".neue-sidebar-elem", 
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Image parallax
      gsap.fromTo(".neue-flags-img", 
        { scale: 1.1, xPercent: -5 },
        {
          scale: 1, xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full min-h-screen flex flex-col lg:flex-row bg-[#FA4500]">
       
       {/* Left side: Orange Sidebar */}
       <div className="w-full lg:w-[35%] bg-[#FA4500] text-white px-8 lg:px-12 pb-16 flex flex-col relative z-10">
          
          <div className="neue-sidebar-elem text-[32px] leading-none font-medium mt-8 pt-8">
            Global Reach
            <div className="w-full h-[1px] bg-[#111111]/50 mt-8 mb-6"></div>
          </div>
          
          <div className="neue-sidebar-elem text-[32px] leading-[1.1] font-medium tracking-tight pr-4">
             Continuously developed alongside our users, the platform has seen its capabilities steadily expand. It now features a full integration ecosystem, connecting seamlessly with tools you already use, supporting over 100+ native apps and millions of daily API requests.
          </div>
          
          <div className="neue-sidebar-elem flex flex-col sm:flex-row gap-6 mt-12 pr-4">
             <div className="w-full sm:w-[40%] text-[24px] leading-tight font-medium">
               Native Integrations<br/>(100+)
             </div>
             <div className="w-full sm:w-[60%] text-[24px] leading-[1.1] font-medium tracking-tight break-words pr-2">
               Slack, Microsoft Teams, Google Workspace, Zoom, GitHub, GitLab, Jira, Trello, Asana, Monday.com, Salesforce, HubSpot, Zendesk, Intercom, Stripe, PayPal, Quickbooks, Xero, AWS, Google Cloud, Azure, Figma, Adobe CC, Notion, Airtable, Miro, Loom, Zapier, Webflow, Vercel...
             </div>
          </div>
       </div>
       
       {/* Right side: Flags Image */}
       <div className="w-full lg:w-[65%] min-h-[50vh] relative bg-[#7ECEE0] border-l border-white/20 overflow-hidden">
           {/* Texture overlay */}
           <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none z-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
           <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop" alt="Data dashboard nodes" className="neue-flags-img w-full h-full object-cover mix-blend-multiply opacity-90" />
       </div>
       
    </section>
  );
}
