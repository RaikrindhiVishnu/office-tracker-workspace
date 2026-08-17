"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart3, TrendingUp, PieChart, Activity } from "lucide-react";

export default function Scene6Analytics() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const chartWrapperRef = useRef<HTMLDivElement>(null);
  
  const barRefs = useRef<HTMLDivElement[]>([]);
  const metricRefs = useRef<HTMLDivElement[]>([]);
  const counterRefs = useRef<HTMLSpanElement[]>([]);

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
      gsap.set(chartWrapperRef.current, { scale: 1.5, opacity: 0 });
      gsap.set(barRefs.current, { height: "0%" });
      gsap.set(metricRefs.current, { y: 50, opacity: 0 });

      // Animations
      // "Camera zooms out" effect on the charts wrapper
      tl.to(chartWrapperRef.current, { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" })
        
        // Bars grow
        .to(barRefs.current, { 
          height: (i) => `${[80, 60, 90, 75, 100, 85][i]}%`, 
          duration: 1.5, 
          stagger: 0.1,
          ease: "elastic.out(1, 0.7)"
        }, "-=1")
        
        // Metrics pop up
        .to(metricRefs.current, { y: 0, opacity: 1, duration: 1, stagger: 0.2 }, "-=1.5")
        
        // Counters tick up
        .to(counterRefs.current, {
          innerHTML: (i: number) => [98, 1240, 15, 89][i],
          duration: 2,
          snap: { innerHTML: 1 },
          onUpdate: function() {
            counterRefs.current.forEach((ref) => {
              if (ref) {
                // Ensure it stays an integer during interpolation
                ref.innerHTML = Math.round(Number(ref.innerHTML)).toString();
              }
            });
          }
        }, "-=1.5");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      <div ref={triggerRef} className="w-full">
        <section ref={sectionRef} className="h-screen w-full bg-[#F2F2F2] relative overflow-hidden flex items-center justify-center border-b border-slate-900/10">
          <div className="max-w-7xl w-full px-8 z-10 flex flex-col items-center">
            
            <div className="text-center mb-8 lg:mb-16 max-w-3xl">
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6">Real-Time Insights</h2>
              <p className="text-xl text-slate-600">
                Monitor everything from attendance to project health from a bird's-eye view.
              </p>
            </div>
            
            {/* Analytics Dashboard Mockup */}
            <div ref={chartWrapperRef} className="w-full max-w-5xl bg-white p-4 sm:p-8 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-900/10 flex flex-col gap-4 sm:gap-8">
           
           {/* Top Metrics Grid */}
           <div className="grid grid-cols-4 gap-6">
              {[
                { label: "Attendance Rate", icon: <Activity />, color: "text-emerald-500", bg: "bg-emerald-50", suffix: "%" },
                { label: "Tasks Completed", icon: <CheckSquare />, color: "text-indigo-500", bg: "bg-indigo-50", suffix: "" },
                { label: "Late Arrivals", icon: <PieChart />, color: "text-rose-500", bg: "bg-rose-50", suffix: "" },
                { label: "Productivity Score", icon: <TrendingUp />, color: "text-amber-500", bg: "bg-amber-50", suffix: "%" }
               ].map((metric, i) => (
                <div key={i} ref={(el) => { if (el) metricRefs.current[i] = el; }} className="bg-slate-50 p-4 rounded-2xl border border-slate-900/5 flex flex-col">
                   <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 ${metric.bg} ${metric.color} rounded-xl flex items-center justify-center`}>
                         {metric.icon}
                      </div>
                      <span className="text-sm font-bold text-slate-500">{metric.label}</span>
                   </div>
                   <div className="text-4xl font-black text-slate-900 mt-auto flex items-end">
                      <span ref={(el) => { if (el) counterRefs.current[i] = el; }}>0</span>
                      <span className="text-2xl text-slate-400 mb-1">{metric.suffix}</span>
                   </div>
                </div>
              ))}
           </div>

           {/* Main Chart Area */}
           <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-900/5 p-6 flex flex-col h-64">
              <div className="flex items-center justify-between mb-6">
                 <h4 className="font-bold text-slate-700 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-indigo-500" /> Weekly Activity
                 </h4>
              </div>
              <div className="flex-1 flex items-end justify-between gap-4">
                 {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-full bg-slate-200 rounded-t-xl h-full flex items-end relative overflow-hidden group">
                       <div 
                         ref={(el) => { if (el) barRefs.current[i] = el; }} 
                         className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-xl absolute bottom-0 shadow-lg shadow-indigo-500/20" 
                       />
                    </div>
                 ))}
              </div>
           </div>

        </div>

      </div>
        </section>
      </div>
    </div>
  );
}

// Ensure CheckSquare is imported or mocked
function CheckSquare(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>;
}
