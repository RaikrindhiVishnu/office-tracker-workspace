"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Scene4Editorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const circlesRef = useRef<HTMLDivElement>(null);
  const ticketsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Morphing Circle Animation (Round to Straight)
      const circleTl = gsap.timeline({
        scrollTrigger: {
          trigger: circlesRef.current,
          start: "center center",
          end: "+=150%",
          pin: true,
          scrub: 1
        }
      });

      circleTl.to(".ed-circle", {
        borderRadius: "200px", // Keep top and bottom round (pill shape)
        width: "100%",
        height: "100%",
        rotation: 0,
        duration: 2,
        ease: "power2.inOut"
      });

      // Standard Scroll Trigger Animation for Section 3 (No pinning/scrubbing)
      const ticketTl = gsap.timeline({
        scrollTrigger: {
          trigger: ticketsRef.current,
          start: "top 70%",
        }
      });

      // 1. Text reveals
      ticketTl.fromTo(".ticket-text-word",
        { y: 150, opacity: 0, rotationX: -45 },
        { y: 0, opacity: 1, rotationX: 0, stagger: 0.05, duration: 1, ease: "power3.out" }
      );
      
      ticketTl.fromTo(".ticket-desc",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );

      // 2. Tickets slide up elegantly (no weird 3D angles)
      ticketTl.fromTo(".ed-ticket",
        { 
          y: 200,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1.5,
          ease: "expo.out"
        },
        "-=0.5"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#F2F2F2] text-slate-900 overflow-hidden font-sans">

      {/* SECTION 1: Vertical Stripes & Huge Typography (Inspired by NM Must-see Attractions) */}
      <div className="flex flex-col lg:flex-row min-h-screen border-b border-slate-900/10">

        {/* Left: Typography */}
        <div className="w-full lg:w-1/3 p-8 lg:p-16 flex flex-col justify-between">
          <h2 className="text-6xl md:text-8xl font-light leading-[0.9] tracking-tighter italic mb-12">
            Bold <br />
            Design <br />
            Choices
          </h2>
          <p className="text-lg md:text-xl font-medium max-w-sm leading-relaxed">
            Office Tracker is built on a foundation of clarity. We replaced cluttered spreadsheets with bold, brutalist architecture that respects your time and your team's focus. A platform that balances warmth with precision.
          </p>
        </div>

        {/* Right: Vertical Stripes Accordion */}
        <div className="w-full lg:w-2/3 flex h-[60vh] lg:h-auto overflow-hidden">
          {[
            { color: "bg-[#E32B66]", name: "Speed", num: "1", title: "Lightning Fast", desc: "Our platform processes requests instantly. No more waiting for clunky HR systems to load. We built this for speed." },
            { color: "bg-[#F36924]", name: "Clarity", num: "2", title: "Clear Vision", desc: "See everything at a glance. We replaced cluttered spreadsheets with bold architecture that respects your time." },
            { color: "bg-[#F5B041]", name: "Focus", num: "3", title: "Deep Work", desc: "Eliminate distractions and get things done. The UI stays out of your way so you can focus on your people." },
            { color: "bg-[#48C9B0]", name: "Power", num: "4", title: "Automation", desc: "Automate repetitive tasks and save hours. Set up workflows once and let the system handle the rest." },
            { color: "bg-[#3498DB]", name: "Trust", num: "5", title: "Secure Data", desc: "Bank-grade encryption for all your records. Your employee data is locked down with enterprise-level security." },
            { color: "bg-[#9B59B6]", name: "Sync", num: "6", title: "Always On", desc: "Access your data from any device, anywhere in the world. Real-time syncing ensures you're never out of date." },
            { color: "bg-[#E32B66]", name: "Design", num: "7", title: "Beautiful UI", desc: "A joy to use every single day. We believe enterprise software doesn't have to be ugly and hard to use." },
            { color: "bg-[#F36924]", name: "Scale", num: "8", title: "Enterprise", desc: "Built to handle thousands of employees. Our infrastructure scales dynamically as your company grows." },
            { color: "bg-[#F5B041]", name: "Global", num: "9", title: "Worldwide", desc: "Supports multiple languages and timezones. Perfect for distributed teams working across the globe." },
            { color: "bg-[#48C9B0]", name: "Smart", num: "10", title: "AI Powered", desc: "Intelligent insights for your business. Let our AI assistant find patterns in your attendance data." },
            { color: "bg-[#3498DB]", name: "Flow", num: "11", title: "Seamless", desc: "Everything works exactly as you expect. A frictionless experience from onboarding to offboarding." }
          ].map((stripe, idx) => {
            const weights = [
              "font-[100]", "font-[200]", "font-[300]", "font-[400]", "font-[500]",
              "font-[600]", "font-[700]", "font-[800]", "font-[900]", "font-[900] tracking-tighter", "font-[900] tracking-tighter"
            ];

            return (
              <div
                key={idx}
                className={`group flex-1 hover:flex-[8] ${stripe.color} border-l border-slate-900/10 relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer h-full`}
              >
                {/* The expanded content (only visible/aligned when hovered) */}
                <div className="absolute top-12 left-12 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150 pointer-events-none flex flex-col min-w-[200px]">
                  <h3 className="text-white text-4xl lg:text-5xl font-light leading-none mb-6">{stripe.title}</h3>
                  <p className="text-white font-medium text-base lg:text-lg leading-relaxed max-w-sm">{stripe.desc}</p>
                </div>

                {/* The Rotated Name (Top Center) - Disappears on Hover */}
                <div className="absolute top-8 w-full flex justify-center pointer-events-none opacity-80 group-hover:opacity-0 transition-opacity duration-300">
                  <span
                    className={`text-white text-4xl md:text-5xl mix-blend-color-burn ${weights[idx]}`}
                    style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                  >
                    {stripe.name}
                  </span>
                </div>

                {/* The Huge Number (Bottom Left) - Disappears on Hover */}
                <div className="absolute bottom-[-10px] left-2 pointer-events-none opacity-90 group-hover:opacity-0 transition-opacity duration-300">
                  <span className={`text-white text-7xl md:text-[120px] leading-none mix-blend-color-burn ${weights[idx]}`}>
                    {stripe.num}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* SECTION 2: Large Circles & Ligatures (Inspired by NM Letters Coming Together) */}
      <div ref={circlesRef} className="pt-12 border-b border-slate-900/10 bg-[#F2F2F2] h-screen flex flex-col justify-between">
        <div className="px-8 lg:px-16 max-w-5xl shrink-0">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.9] text-slate-900">
            The Art of Teams <br /> Coming Together
          </h2>
          <p className="text-lg md:text-xl mt-6 font-medium max-w-2xl text-slate-600">
            Where individual effort becomes collective success. Our platform is quietly refined to let workflows happen without interruption.
          </p>
        </div>

        <div className="flex flex-col md:flex-row w-full flex-1 min-h-0 mt-6">
          <div className="flex-1 bg-white flex items-center justify-center p-8 overflow-hidden border-r border-slate-900/10">
            <div className="ed-circle w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-[#050505] flex items-center justify-center shadow-2xl">
              <span className="text-[80px] md:text-[140px] font-black tracking-tighter text-white">HR</span>
            </div>
          </div>
          <div className="flex-1 bg-white flex items-center justify-center p-8 overflow-hidden border-r border-slate-900/10">
            <div className="ed-circle w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-slate-100 flex items-center justify-center shadow-inner border border-slate-200">
              <span className="text-[80px] md:text-[140px] font-black tracking-tighter text-slate-900">ot</span>
            </div>
          </div>
          <div className="flex-1 bg-white flex items-center justify-center p-8 overflow-hidden">
            <div className="ed-circle w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-indigo-600 flex items-center justify-center shadow-2xl">
              <span className="text-[80px] md:text-[140px] font-black tracking-tighter text-white">AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Giant Typography & Scattered Cards (Inspired by NM Tickets) */}
      <div ref={ticketsRef} className="py-24 bg-[#050505] text-white relative overflow-hidden h-screen flex flex-col justify-center perspective-[2000px]">

        {/* Top Text Section */}
        <div className="px-8 lg:px-16 z-10 flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24 overflow-hidden">
          <h2 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black tracking-tighter leading-[0.85] lg:w-[60%] flex flex-wrap gap-x-4 md:gap-x-8 pb-4">
            {["Built", "for", "the", "office,", "read", "on", "the", "move."].map((word, i) => (
              <span key={i} className="inline-block ticket-text-word origin-bottom-left pb-2">{word}</span>
            ))}
          </h2>
          <p className="ticket-desc text-xl md:text-2xl lg:w-[40%] font-light text-slate-400 leading-relaxed pt-6">
            From boardroom screens to pocket-sized updates. Office Tracker holds its legibility at every scale whether printed on a transit pass or displayed on a departure board. A platform that moves as fast as the company it powers.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="flex-1 mt-12 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 transform-style-3d pb-16 perspective-[2000px]">

          {/* Card 1: Bus Ticket Style */}
          <div className="ed-ticket w-full bg-[#111111] rounded-3xl shadow-2xl p-8 flex flex-col justify-between border border-white/10 min-h-[250px] group hover:-translate-y-2 hover:shadow-indigo-500/10 transition-all duration-500">
            <div className="text-blue-400 font-black text-xl leading-tight mb-4">
              Corresponsance<br />et preuve de<br />paiement
            </div>
            <div className="flex items-center gap-4 text-rose-500 font-black text-xl tracking-tighter">
              <span className="text-3xl">↓</span> À CONSERVER.<br />NE PAS PLIER.
            </div>
          </div>

          {/* Card 2: 02 Rainbow Strip */}
          <div className="ed-ticket w-full bg-[#111111] rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden min-h-[250px] group hover:-translate-y-2 hover:shadow-indigo-500/10 transition-all duration-500">
            <div className="p-4 text-center">
              <div className="text-6xl font-black text-white leading-none">02</div>
            </div>
            <div className="flex-1 flex w-full">
              <div className="flex-1 bg-[#E32B66]" />
              <div className="flex-1 bg-[#F36924]" />
              <div className="flex-1 bg-[#F5B041]" />
              <div className="flex-1 bg-[#48C9B0]" />
              <div className="flex-1 bg-[#3498DB]" />
              <div className="flex-1 bg-[#9B59B6]" />
            </div>
            <div className="p-3 text-center text-white font-black text-lg uppercase tracking-[0.2em] bg-[#1a1a1a]">
              Keep
            </div>
          </div>

          {/* Card 3: Orange Travelcard */}
          <div className="ed-ticket w-full bg-[#111111] rounded-3xl shadow-2xl p-6 border border-white/10 min-h-[250px] flex flex-col justify-between group hover:-translate-y-2 hover:shadow-indigo-500/10 transition-all duration-500">
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4 text-white">
              <span className="font-black uppercase text-xl flex items-center gap-2">
                <span className="text-2xl">←</span> Leave Request
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-white font-bold border-b border-white/10 pb-4 mb-4">
              <div>
                <p className="opacity-60 text-xs uppercase">Type</p>
                <p className="text-lg">PTO</p>
              </div>
              <div>
                <p className="opacity-60 text-xs uppercase">Start Date</p>
                <p className="text-lg">04/21/26</p>
              </div>
              <div>
                <p className="opacity-60 text-xs uppercase">Days</p>
                <p className="text-lg">5.0</p>
              </div>
            </div>
            <div className="flex justify-between items-end text-white">
              <div>
                <p className="opacity-60 text-xs uppercase font-bold">Status</p>
                <p className="font-black text-2xl text-emerald-400">APPROVED</p>
              </div>
            </div>
          </div>

          {/* Card 4: Vintage Poster */}
          <div className="ed-ticket w-full bg-[#111111] rounded-3xl shadow-2xl p-6 flex flex-col items-center justify-between border border-white/10 min-h-[250px] group hover:-translate-y-2 hover:shadow-indigo-500/10 transition-all duration-500">
            <div className="w-full flex-1 border border-white/10 flex items-center justify-center bg-[#0a0a0a] py-4 rounded-xl">
              <p className="text-white font-black text-2xl italic leading-none text-center">Where<br />dreams<br />come<br />true</p>
            </div>
            <div className="w-full text-center mt-6">
              <p className="text-white font-black text-2xl tracking-tighter">OfficeTracker</p>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-1">Active Members</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
