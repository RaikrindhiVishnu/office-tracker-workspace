"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, BellRing, Check, Send } from "lucide-react";

export default function Scene5Leave() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const requestCardRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
        }
      });

      // Initial States
      gsap.set(requestCardRef.current, { x: -200, opacity: 0 });
      gsap.set(notificationRef.current, { x: 200, opacity: 0, scale: 0.8 });
      gsap.set(calendarRef.current, { y: 150, opacity: 0 });
      gsap.set(blockRef.current, { width: 0, opacity: 0 });

      // Animations
      tl.to(calendarRef.current, { y: 0, opacity: 1, duration: 1 })
        .to(requestCardRef.current, { x: 0, opacity: 1, duration: 1 })
        // Request flies to manager
        .to(requestCardRef.current, { x: 400, y: -100, scale: 0.5, opacity: 0, duration: 1.5, ease: "power1.inOut" })
        .to(notificationRef.current, { x: 0, opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" }, "-=0.5")
        // Approved
        .to(notificationRef.current, { scale: 1.05, duration: 0.5, yoyo: true, repeat: 1 })
        // Calendar block appears
        .to(blockRef.current, { width: "100%", opacity: 1, duration: 1 }, "+=0.5")
        // Cleanup
        .to([notificationRef.current], { y: -50, opacity: 0, duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full"><div ref={triggerRef} className="w-full"><section ref={sectionRef} className="h-screen w-full bg-[#030305] text-white relative overflow-hidden flex items-center justify-center border-b border-white/10">
      <div className="max-w-6xl w-full grid grid-cols-2 gap-16 items-center px-8 z-10">
        
        {/* Left Side: Copy */}
        <div>
          <h2 className="text-4xl font-black mb-6">One-Click Approvals</h2>
          <p className="text-lg text-white/60 mb-10 leading-relaxed">
            Leave management doesn't have to be a headache. Employees request, managers approve, and the calendar updates—all in seconds.
          </p>
          
          {/* Calendar Mockup */}
          <div ref={calendarRef} className="bg-[#030305] p-6 rounded-2xl border border-white/10 shadow-xl shadow-slate-200/50">
             <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-indigo-600" />
                <h4 className="font-bold text-lg">Team Calendar (October)</h4>
             </div>
             
             <div className="grid grid-cols-5 gap-2 mb-2 text-center text-xs font-bold text-slate-400">
               <div>M</div><div>T</div><div>W</div><div>T</div><div>F</div>
             </div>
             <div className="grid grid-cols-5 gap-2">
               {Array.from({length: 10}).map((_, i) => (
                 <div key={i} className="aspect-square bg-[#111111] border border-white/10 rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
                    <span className="text-xs text-slate-400 font-medium">{12 + i}</span>
                    {/* The Leave Block spans across dates visually in this abstract mockup */}
                    {i === 2 && (
                       <div ref={blockRef} className="absolute inset-x-0 bottom-1 h-2 bg-rose-400 rounded-sm origin-left z-10" />
                    )}
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Right Side: Action Animation */}
        <div className="relative h-[500px] flex items-center justify-center">
          
          {/* Employee Request Card */}
          <div ref={requestCardRef} className="absolute left-0 bottom-20 bg-[#111111] p-4 rounded-xl shadow-xl border border-white/10 flex flex-col gap-3 z-20 w-64">
             <div className="flex items-center gap-3 border-b border-slate-50 pb-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                   <span className="text-xs font-bold text-indigo-600">JD</span>
                </div>
                <span className="text-sm font-bold">Request Leave</span>
             </div>
             <div className="text-xs text-white/60 font-medium">Oct 14 - Oct 16 (Vacation)</div>
             <div className="w-full py-2 bg-indigo-600 text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold">
                <Send className="w-3 h-3" /> Submit
             </div>
          </div>

          {/* Manager Notification */}
          <div ref={notificationRef} className="absolute right-0 top-20 bg-slate-900 text-white p-4 rounded-xl shadow-2xl flex flex-col gap-4 z-30 w-72">
             <div className="flex items-start justify-between">
                <div className="flex gap-3">
                   <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center">
                      <BellRing className="w-4 h-4 text-white" />
                   </div>
                   <div>
                     <h4 className="font-bold text-sm">Leave Request</h4>
                     <p className="text-xs text-slate-400">John D. • 3 Days</p>
                   </div>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-2">
                <div className="py-2 bg-slate-800 text-slate-300 text-center rounded-lg text-xs font-bold border border-slate-700">Deny</div>
                <div className="py-2 bg-emerald-500 text-white text-center rounded-lg text-xs font-bold flex justify-center items-center gap-1 shadow-lg shadow-emerald-500/20">
                   <Check className="w-4 h-4" /> Approve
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
