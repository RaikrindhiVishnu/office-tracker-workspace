"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const cards = [
  {
    title: "Lightning Fast Performance",
    description: "Built on a modern stack to ensure every interaction feels instant. No more waiting for clunky HR software to load.",
    bgImage: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2940&auto=format&fit=crop",
    textColor: "text-white"
  },
  {
    title: "Deep Analytical Insights",
    description: "Understand your workforce with powerful charts and real-time data tracking that actually makes sense.",
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop",
    textColor: "text-white"
  },
  {
    title: "Seamless Collaboration",
    description: "Connect your entire team across multiple timezones with tools designed for distributed work.",
    bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2850&auto=format&fit=crop",
    textColor: "text-white"
  },
  {
    title: "Bank-Grade Security",
    description: "Your employee data is protected by enterprise-level encryption at rest and in transit.",
    bgImage: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2940&auto=format&fit=crop",
    textColor: "text-white"
  },
  {
    title: "Intelligent Automation",
    description: "Let our AI handle the repetitive tasks so you can focus on building a better culture.",
    bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2865&auto=format&fit=crop",
    textColor: "text-white"
  }
];

export default function SceneStickyCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cardElements = cardsRef.current.filter(Boolean) as HTMLElement[];

      cardElements.forEach((card, index) => {
        if (index === cardElements.length - 1) return; // Last card stays full size

        // We scale down the CURRENT card based on the scroll position of the NEXT card.
        // When the NEXT card enters from the bottom, we start shrinking the current card.
        // When the NEXT card hits its sticky point, the current card is fully shrunk.
        gsap.to(card, {
          scale: 0.92,
          opacity: 0.4,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: cardElements[index + 1], // The NEXT card
            start: "top bottom", // Starts when next card enters viewport from bottom
            end: `top top+=${100 + (index + 1) * 40}`, // Ends when next card hits its sticky spot
            scrub: true,
          }
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#F2F2F2] py-32 px-4 md:px-8 relative z-10">
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-black leading-none mb-6">
          Everything you need.
        </h2>
        <p className="text-xl md:text-2xl text-black/60 font-medium">
          Stacked up and ready to empower your team.
        </p>
      </div>

      {/* Re-added bottom padding to prevent the next section from overlapping */}
      <div className="w-full mx-auto pb-[20vh] relative">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`sticky-card w-full rounded-[2.5rem] flex flex-col md:flex-row justify-between shadow-2xl relative border border-slate-200 overflow-hidden bg-white`}
            style={{
               position: "sticky",
               top: `${80 + i * 40}px`, // slightly increased offset
               height: "calc(100vh - 120px)", // Taller images
               minHeight: "600px", // Taller min height
               marginBottom: "15vh", 
               zIndex: i
            }}
          >
            {/* Left side: Text Content */}
            <div className="relative z-10 p-8 md:p-16 flex flex-col justify-center h-full w-full md:w-1/2 bg-white">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-indigo-600 mb-6">
                  Feature 0{i + 1}
                </p>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] mb-6">
                  {card.title}
                </h3>
                <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed mb-10 max-w-lg">
                  {card.description}
                </p>
              </div>
              
              <div className="mt-8">
                <button className="flex items-center gap-3 bg-slate-900 hover:bg-indigo-600 transition-colors text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg group">
                  Learn more <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right side: Image */}
            <div className="hidden md:block w-full md:w-1/2 h-full relative overflow-hidden bg-slate-100 border-l border-slate-100">
               <div 
                  className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-1000" 
                  style={{ backgroundImage: `url('${card.bgImage}')` }} 
               />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
