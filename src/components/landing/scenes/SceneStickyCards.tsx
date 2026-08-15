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
    color: "bg-[#1A1A1A]",
    textColor: "text-white"
  },
  {
    title: "Deep Analytical Insights",
    description: "Understand your workforce with powerful charts and real-time data tracking that actually makes sense.",
    color: "bg-[#2563EB]", // Blue
    textColor: "text-white"
  },
  {
    title: "Seamless Collaboration",
    description: "Connect your entire team across multiple timezones with tools designed for distributed work.",
    color: "bg-[#16A34A]", // Emerald Green
    textColor: "text-white"
  },
  {
    title: "Bank-Grade Security",
    description: "Your employee data is protected by enterprise-level encryption at rest and in transit.",
    color: "bg-[#8B5CF6]", // Purple
    textColor: "text-white"
  },
  {
    title: "Intelligent Automation",
    description: "Let our AI handle the repetitive tasks so you can focus on building a better culture.",
    color: "bg-[#F36924]", // Vibrant Orange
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
    <section ref={containerRef} className="w-full bg-[#030305] py-32 px-4 md:px-8 relative z-10">
      <div className="max-w-4xl mx-auto mb-24 text-center">
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none mb-6">
          Everything you need.
        </h2>
        <p className="text-xl md:text-2xl text-white/60 font-medium">
          Stacked up and ready to empower your team.
        </p>
      </div>

      {/* pb-[20vh] ensures there is enough scroll space after the last card before the next section starts */}
      <div className="max-w-4xl mx-auto pb-[20vh] relative">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`sticky-card w-full h-[60vh] md:h-[500px] rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between shadow-2xl ${card.color} ${card.textColor} border border-white/10`}
            style={{
               position: "sticky",
               top: `${100 + i * 40}px`,
               marginBottom: "20vh", // spacing between cards so you have to scroll to see the next one
               zIndex: i
            }}
          >
            <div>
              <p className="text-sm font-bold uppercase tracking-widest opacity-60 mb-6">
                Feature 0{i + 1}
              </p>
              <h3 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6 max-w-2xl">
                {card.title}
              </h3>
              <p className="text-xl md:text-2xl opacity-80 max-w-xl font-medium leading-relaxed">
                {card.description}
              </p>
            </div>
            
            <div className="self-end mt-auto">
              <button className="flex items-center gap-3 bg-[#111111]/20 hover:bg-[#111111]/30 transition-colors backdrop-blur-md px-6 py-4 rounded-full font-bold text-lg">
                Learn more <MoveRight size={24} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
