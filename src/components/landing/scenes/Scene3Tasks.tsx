"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ListTodo, Laptop, Bot, Sparkles, CheckSquare, ChevronDown, Plus, Bug, LayoutTemplate } from "lucide-react";

export default function Scene3Tasks() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Element Refs
  const leftGroupRef = useRef<HTMLDivElement>(null);
  const rightGroupRef = useRef<HTMLDivElement>(null);
  const kanbanColsRef = useRef<HTMLDivElement[]>([]);
  const taskCardsRef = useRef<HTMLDivElement[]>([]);
  const botRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // We must ensure the DOM is ready for bounding rect calculation.
    const ctx = gsap.context(() => {

      // 1. Calculate the exact pixel distance between the natural DOM slots and the laptop.
      // We do this BEFORE any gsap.set() so the elements are in their final x:0, y:0 position.
      let offsets = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];

      if (laptopRef.current && taskCardsRef.current[0] && taskCardsRef.current[1] && taskCardsRef.current[2]) {
        const laptopRect = laptopRef.current.getBoundingClientRect();

        const getOffset = (cardEl: HTMLDivElement) => {
          const rect = cardEl.getBoundingClientRect();
          return {
            x: (laptopRect.left + laptopRect.width / 2) - (rect.left + rect.width / 2),
            y: (laptopRect.top + laptopRect.height / 2) - (rect.top + rect.height / 2) - 30 // Spawn slightly above center of laptop
          };
        };

        offsets = [
          getOffset(taskCardsRef.current[0]),
          getOffset(taskCardsRef.current[1]),
          getOffset(taskCardsRef.current[2])
        ];
      }

      // 2. Initial State Setup
      gsap.set(leftGroupRef.current, { x: -100, opacity: 0 });
      gsap.set(rightGroupRef.current, { x: 100, opacity: 0 });
      gsap.set(botRef.current, { scale: 0, rotation: -90, x: -50, y: 50, opacity: 0 });
      gsap.set(kanbanColsRef.current, { y: 50, opacity: 0 });

      // Set cards to start exactly ON the laptop based on our precise calculations
      gsap.set(taskCardsRef.current[0], { x: offsets[0].x, y: offsets[0].y, scale: 0.3, rotateZ: -8, opacity: 0 });
      gsap.set(taskCardsRef.current[1], { x: offsets[1].x, y: offsets[1].y, scale: 0.3, rotateZ: 5, opacity: 0 });
      gsap.set(taskCardsRef.current[2], { x: offsets[2].x, y: offsets[2].y, scale: 0.3, rotateZ: -4, opacity: 0 });

      // 3. The Animation Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=400%", // Extra long pin to comfortably watch all 3 cards fly
          pin: true,
          scrub: 1,
        }
      });

      // === Phase 1: Entrance ===
      tl.to(leftGroupRef.current, { x: 0, opacity: 1, duration: 1.5, ease: "power3.out" }, 0);
      tl.to(rightGroupRef.current, { x: 0, opacity: 1, duration: 1.5, ease: "power3.out" }, 0);
      tl.to(kanbanColsRef.current, { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "back.out(1.2)" }, 0.5);

      // AI Bot teleports in with a pulse
      tl.to(botRef.current, { scale: 1.2, rotation: 15, x: 0, y: 0, opacity: 1, duration: 1, ease: "back.out(2)" }, 1.0);
      tl.to(botRef.current, { scale: 1, rotation: 0, duration: 0.5 }, 2.0);

      // Spawn vibrant tasks on the laptop (popping up like a stack of papers)
      tl.to(taskCardsRef.current, {
        opacity: 1, scale: 0.7, stagger: 0.2, duration: 1.5, ease: "back.out(1.5)"
      }, 1.5);

      // === Phase 2: One-by-One Distribution ===

      // Bot flies to Task 1
      tl.to(botRef.current, { x: -20, y: 30, duration: 1, ease: "power2.inOut" }, 3);

      // Card 1 flies perfectly into "To Do" column
      tl.to(taskCardsRef.current[0], {
        x: 0, y: 0, rotationZ: 0, scale: 1, duration: 1.5, ease: "power3.inOut"
      }, 4);

      // Neon glow highlight on "To Do"
      tl.to(kanbanColsRef.current[0], { boxShadow: "0 0 40px rgba(51,92,229,0.2)", borderColor: "#335CE5", duration: 0.5 }, 5);
      tl.to(kanbanColsRef.current[0], { boxShadow: "0 0 0px rgba(51,92,229,0)", borderColor: "rgba(255,255,255,0.1)", duration: 0.5 }, 6.5);

      // === Phase 3: Card 2 to Dev In Progress ===
      tl.to(botRef.current, { x: 20, y: 80, duration: 1, ease: "power2.inOut" }, 6);

      // Card 2 flies to "Dev In Progress" column
      tl.to(taskCardsRef.current[1], {
        x: 0, y: 0, rotationZ: 0, scale: 1, duration: 1.5, ease: "power3.inOut"
      }, 7);

      // Neon glow on "Dev In Progress"
      tl.to(kanbanColsRef.current[1], { boxShadow: "0 0 40px rgba(243,222,24,0.2)", borderColor: "#F3DE18", duration: 0.5 }, 8);
      tl.to(kanbanColsRef.current[1], { boxShadow: "0 0 0px rgba(243,222,24,0)", borderColor: "rgba(255,255,255,0.1)", duration: 0.5 }, 9.5);

      // === Phase 4: Card 3 to Ready For QA ===
      tl.to(botRef.current, { x: -10, y: 150, duration: 1, ease: "power2.inOut" }, 9);

      // Card 3 flies to "Ready For QA" column
      tl.to(taskCardsRef.current[2], {
        x: 0, y: 0, rotationZ: 0, scale: 1, duration: 1.5, ease: "power3.inOut"
      }, 10.5);

      // Neon glow on "Ready For QA"
      tl.to(kanbanColsRef.current[2], { boxShadow: "0 0 50px rgba(46,168,74,0.3)", borderColor: "#2EA84A", duration: 0.5 }, 11.5);
      tl.to(kanbanColsRef.current[2], { boxShadow: "0 0 0px rgba(46,168,74,0)", borderColor: "rgba(255,255,255,0.1)", duration: 0.5 }, 13);

      // Bot zooms off happily
      tl.to(botRef.current, { x: 50, y: 300, opacity: 0, scale: 0.5, duration: 1, ease: "power2.in" }, 13.5);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section ref={sectionRef} className="min-h-screen w-full bg-[#050505] relative flex items-center justify-center border-b border-white/10/30 perspective-[2000px] overflow-hidden py-10">

          {/* Rich Background Gradients */}
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#111111]/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-[#111111]/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
          <div className="absolute top-[20%] left-[40%] w-[30vw] h-[30vw] bg-[#111111]/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

          <div className="max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch px-6 lg:px-12 z-10 relative mt-10">

            {/* Left Side: Text and Desk Animation */}
            <div ref={leftGroupRef} className="lg:col-span-4 relative flex flex-col z-[60]">

              <div className="mb-16">
                <h2 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter leading-none">
                  Smart Task <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8E44AD] via-[#E32B66] to-[#F36924]">Management</span>
                </h2>
                <p className="text-lg lg:text-xl text-white/60 max-w-sm leading-relaxed font-light">
                  Tasks are automatically organized and delegated by AI. Watch your team fly through their daily goals.
                </p>
              </div>

              {/* Desk/Clipboard Area */}
              <div className="relative w-full flex justify-center pt-8">

                {/* Vibrant AI Assistant Floating */}
                <div
                  ref={botRef}
                  className="absolute -top-6 -right-10 bg-gradient-to-br from-[#8E44AD] to-[#335CE5] p-3 lg:p-4 rounded-2xl shadow-[0_0_40px_rgba(51,92,229,0.5)] border border-white/20 flex items-center gap-3 z-[70] backdrop-blur-md"
                >
                  <div className="relative">
                    <Bot className="w-6 h-6 lg:w-8 lg:h-8 text-white animate-pulse" />
                    <Sparkles className="w-3 h-3 lg:w-4 lg:h-4 text-[#F3DE18] absolute -top-1 -right-1" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="w-12 lg:w-16 h-1.5 lg:h-2 bg-[#111111]/80 rounded-full" />
                    <div className="w-8 lg:w-10 h-1.5 lg:h-2 bg-[#111111]/50 rounded-full" />
                  </div>
                </div>

                {/* 3D Glassmorphic Clipboard (Laptop) */}
                <div ref={laptopRef} className="w-60 lg:w-72 h-48 lg:h-56 bg-[#111111]/5 backdrop-blur-xl rounded-2xl border border-white/10 relative flex justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50" />
                  <div className="w-24 h-6 lg:h-8 bg-[#1A1A1A] absolute -top-3 lg:-top-4 rounded-t-xl border border-white/20 shadow-inner flex justify-center items-center">
                    <div className="w-10 h-1 bg-[#111111]/20 rounded-full" />
                  </div>
                  <Laptop className="w-16 h-16 lg:w-24 lg:h-24 text-white/5 absolute bottom-4 lg:bottom-6" />
                </div>
              </div>
            </div>

            {/* Right Side: Huge Kanban Board */}
            <div ref={rightGroupRef} className="lg:col-span-8 flex flex-col z-10 w-full pl-0 lg:pl-10 h-full">
              <div className="flex gap-4 lg:gap-6 w-full h-full relative">

                {/* To Do Column */}
                <div ref={(el) => { if (el) kanbanColsRef.current[0] = el; }} className="flex-1 bg-[#0A0A0A] rounded-3xl p-4 lg:p-5 border border-white/10 shadow-2xl h-full transition-all flex flex-col relative z-20">
                  <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                    <div className="w-2 h-2 rounded-full bg-[#111111]" />
                    <h4 className="font-bold text-white/90 text-sm tracking-widest uppercase">To Do</h4>
                    <span className="ml-auto bg-[#111111]/5 text-white/60 text-xs font-black px-2 py-0.5 rounded border border-white/10 shrink-0">3</span>
                  </div>
                  <div className="space-y-4 flex-1 flex flex-col relative">
                    {/* DOM Card 0 (Story - To Do) */}
                    <div ref={(el) => { if (el) taskCardsRef.current[0] = el; }} className="bg-[#0c1021] p-4 rounded-xl border border-indigo-500/20 w-full flex flex-col gap-3 shadow-lg hover:border-indigo-500/40 transition-colors z-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 border border-white/20 rounded-[3px]" />
                          <span className="text-white/40 text-[11px] font-mono font-medium tracking-wide">STR-005</span>
                          <div className="flex items-center gap-1 bg-[#111111]/10 px-1.5 py-0.5 rounded text-[#335CE5]">
                            <LayoutTemplate className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase">Story</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                          <span className="text-[#F3DE18] text-[11px] font-semibold">Medium</span>
                        </div>
                      </div>
                      <div className="text-[13px] font-semibold text-white/90 leading-snug">
                        ADMIN - Role Screens
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-white/40 text-[10px]">0/237 tasks</span>
                        <span className="text-white/40 text-[10px]">0%</span>
                      </div>
                      <div className="w-full h-1 bg-[#111111]/5 rounded-full overflow-hidden mt-1"><div className="h-full bg-[#111111]/20 w-0"></div></div>
                      <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#111111] flex items-center justify-center text-[10px] font-bold text-white">A</div>
                          <span className="text-white/60 text-[11px]">Alex Mercer</span>
                        </div>
                        <div className="flex gap-1.5">
                          <div className="w-6 h-6 rounded bg-[#111111]/5 flex items-center justify-center text-white/40"><ChevronDown className="w-3 h-3" /></div>
                          <div className="w-6 h-6 rounded bg-[#111111] flex items-center justify-center text-white"><Plus className="w-3 h-3" /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dev In Progress Column */}
                <div ref={(el) => { if (el) kanbanColsRef.current[1] = el; }} className="flex-1 bg-[#0A0A0A] rounded-3xl p-4 lg:p-5 border border-white/10 shadow-2xl h-full transition-all flex flex-col relative z-20">
                  <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                    <div className="w-2 h-2 rounded-full bg-[#111111] animate-pulse shadow-[0_0_8px_#F3DE18]" />
                    <h4 className="font-bold text-white/90 text-sm tracking-widest uppercase">Dev In Progress</h4>
                    <span className="ml-auto bg-[#111111]/5 text-white/60 text-xs font-black px-2 py-0.5 rounded border border-white/10 shrink-0">2</span>
                  </div>
                  <div className="space-y-4 flex-1 flex flex-col relative">
                    {/* DOM Card 1 (Bug - Doing) */}
                    <div ref={(el) => { if (el) taskCardsRef.current[1] = el; }} className="bg-[#240c15] p-4 rounded-xl border border-[#E32B66]/30 shadow-[0_0_20px_rgba(227,43,102,0.1)] w-full flex flex-col gap-3 z-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 border border-white/20 rounded-[3px]" />
                          <span className="text-white/40 text-[11px] font-mono font-medium tracking-wide">BUG-288</span>
                          <div className="flex items-center gap-1 bg-[#111111]/10 px-1.5 py-0.5 rounded text-[#E32B66]">
                            <Bug className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase">Bug</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                          <span className="text-[#E32B66] text-[11px] font-semibold">High</span>
                        </div>
                      </div>
                      <div className="text-[13px] font-semibold text-white/90 leading-snug">
                        EM Dashboard displays unnecessary "View EM's" button
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-white/40 text-[10px]">Unassigned</span>
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-2 opacity-50">
                          <div className="w-6 h-6 rounded-full bg-[#111111]/10 border border-white/20 border-dashed flex items-center justify-center text-[10px] font-bold text-white">?</div>
                          <span className="text-white/40 text-[11px] italic">No assignee</span>
                        </div>
                        <div className="flex gap-1.5">
                          <div className="w-6 h-6 rounded bg-[#111111]/10 flex items-center justify-center text-[#E32B66]"><Plus className="w-3 h-3" /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ready For QA Column */}
                <div ref={(el) => { if (el) kanbanColsRef.current[2] = el; }} className="flex-1 bg-[#0A0A0A] rounded-3xl p-4 lg:p-5 border border-white/10 shadow-2xl h-full transition-all flex flex-col relative z-20">
                  <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                    <div className="w-2 h-2 rounded-full bg-[#111111]" />
                    <h4 className="font-bold text-white/90 text-sm tracking-widest uppercase">Ready For QA</h4>
                    <span className="ml-auto bg-[#111111]/5 text-white/60 text-xs font-black px-2 py-0.5 rounded border border-white/10 shrink-0">8</span>
                  </div>
                  <div className="space-y-4 flex-1 flex flex-col relative">
                    {/* DOM Card 2 (Done) */}
                    <div ref={(el) => { if (el) taskCardsRef.current[2] = el; }} className="bg-[#081a0f] p-4 rounded-xl border border-[#2EA84A]/30 w-full flex flex-col gap-3 shadow-lg z-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 border border-[#2EA84A]/50 bg-[#111111]/20 flex items-center justify-center rounded-[3px]">
                            <CheckSquare className="w-2.5 h-2.5 text-[#2EA84A]" />
                          </div>
                          <span className="text-white/40 text-[11px] font-mono font-medium tracking-wide">STR-002</span>
                          <div className="flex items-center gap-1 bg-[#111111]/10 px-1.5 py-0.5 rounded text-[#335CE5]">
                            <LayoutTemplate className="w-3 h-3" />
                            <span className="text-[10px] font-bold uppercase">Story</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                          <span className="text-[#F3DE18] text-[11px] font-semibold">Medium</span>
                        </div>
                      </div>
                      <div className="text-[13px] font-semibold text-white/90 leading-snug">
                        CRM - mobile application
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-white/40 text-[10px]">72/72 tasks</span>
                        <span className="text-[#2EA84A] text-[10px] font-bold">100%</span>
                      </div>
                      <div className="w-full h-1 bg-[#111111]/5 rounded-full overflow-hidden mt-1"><div className="h-full bg-[#111111] w-full"></div></div>
                      <div className="flex items-center justify-between mt-2 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#111111] flex items-center justify-center text-[10px] font-bold text-white">S</div>
                          <span className="text-white/60 text-[11px]">Sarah J.</span>
                        </div>
                        <div className="flex gap-1.5">
                          <div className="w-6 h-6 rounded bg-[#111111]/10 flex items-center justify-center text-[#2EA84A]"><CheckSquare className="w-3 h-3" /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}
