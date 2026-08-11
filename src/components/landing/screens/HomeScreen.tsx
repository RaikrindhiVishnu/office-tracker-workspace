"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Users, Calendar, FolderKanban, CheckSquare, Sparkles, LineChart, TrendingUp, Clock, AlertCircle } from "lucide-react";

export default function HomeScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartPathRef = useRef<SVGPathElement>(null);
  const chartFillRef = useRef<SVGPathElement>(null);
  const barsRef = useRef<(SVGRectElement | null)[]>([]);
  const appsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  const apps = [
    { name: "Attendance", icon: <Users size={16} />, color: "bg-blue-100 text-blue-600" },
    { name: "Leave", icon: <Calendar size={16} />, color: "bg-emerald-100 text-emerald-600" },
    { name: "Projects", icon: <FolderKanban size={16} />, color: "bg-purple-100 text-purple-600" },
    { name: "Tasks", icon: <CheckSquare size={16} />, color: "bg-orange-100 text-orange-600" },
    { name: "AI Chat", icon: <Sparkles size={16} />, color: "bg-indigo-100 text-indigo-600" },
    { name: "Reports", icon: <LineChart size={16} />, color: "bg-rose-100 text-rose-600" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Animate Chart Line
      if (chartPathRef.current && chartFillRef.current) {
        const length = chartPathRef.current.getTotalLength();
        gsap.set(chartPathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.set(chartFillRef.current, { opacity: 0 });

        gsap.to(chartPathRef.current, { strokeDashoffset: 0, duration: 1.5, ease: "power3.inOut" });
        gsap.to(chartFillRef.current, { opacity: 0.2, duration: 1, delay: 1 });
      }

      // Animate Bar Chart
      gsap.fromTo(barsRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        { scaleY: 1, duration: 0.8, stagger: 0.05, ease: "back.out(1.5)", delay: 0.5 }
      );

      // Animate App Icons
      gsap.fromTo(appsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power2.out", delay: 0.8 }
      );

      // Animate Stats
      gsap.fromTo(statsRef.current,
        { x: -10, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.3 }
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full bg-[#f8fafc] flex flex-col font-sans relative overflow-hidden rounded-[1.2rem]">

      {/* Top Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
            OT
          </div>
          <h1 className="text-lg font-bold text-slate-800">Overview</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
            <img src="https://i.pravatar.cc/100?img=11" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-hidden flex flex-col gap-4">

        {/* Bento Grid Top Section */}
        <div className="flex gap-4 flex-[1.2]">

          {/* Main Chart (Left) */}
          <div className="flex-[2] bg-white rounded-2xl p-4 border border-slate-100 shadow-sm relative overflow-hidden flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Company Productivity</h3>
                <p className="text-2xl font-black text-slate-800">87.4%</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md text-xs font-bold">
                <TrendingUp size={14} /> +4.2%
              </div>
            </div>

            {/* SVG Line Chart */}
            <div className="flex-1 w-full relative mt-2 min-h-0">
              <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full absolute inset-0 overflow-visible">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                {/* Background Grid */}
                <path d="M0 25 L400 25 M0 50 L400 50 M0 75 L400 75" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" />

                {/* The Fill */}
                <path ref={chartFillRef} d="M0 100 L0 80 Q 50 70, 100 50 T 200 40 T 300 60 T 400 20 L400 100 Z" fill="url(#chartGrad)" />

                {/* The Line */}
                <path ref={chartPathRef} d="M0 80 Q 50 70, 100 50 T 200 40 T 300 60 T 400 20" fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                {/* Data Points */}
                <circle cx="100" cy="50" r="4" fill="white" stroke="#4f46e5" strokeWidth="2" />
                <circle cx="200" cy="40" r="4" fill="white" stroke="#4f46e5" strokeWidth="2" />
                <circle cx="300" cy="60" r="4" fill="white" stroke="#4f46e5" strokeWidth="2" />
                <circle cx="400" cy="20" r="4" fill="white" stroke="#4f46e5" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Side Stats (Right) */}
          <div className="flex-1 flex flex-col gap-3">
            <div ref={el => { statsRef.current[0] = el; }} className="flex-1 bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Hours</p>
                <p className="text-lg font-black text-slate-800 leading-none">42h <span className="text-[10px] font-medium text-slate-400">/week</span></p>
              </div>
            </div>
            <div ref={el => { statsRef.current[1] = el; }} className="flex-1 bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Pending Approvals</p>
                <p className="text-lg font-black text-slate-800 leading-none">14</p>
              </div>
            </div>
          </div>

        </div>

        {/* Middle Section: Bar Chart & Small Modules */}
        <div className="flex gap-4 flex-1">

          {/* Active Modules (Small Icons) */}
          <div className="flex-1 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Quick Modules</h3>
            <div className="grid grid-cols-3 gap-3 flex-1">
              {apps.map((app, idx) => (
                <div
                  key={app.name}
                  ref={el => { appsRef.current[idx] = el; }}
                  className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-lg ${app.color} flex items-center justify-center mb-1 group-hover:scale-110 transition-transform`}>
                    {app.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-600">{app.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mini Bar Chart */}
          <div className="flex-[1.5] bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Weekly Attendance</h3>
            <div className="flex-1 flex items-end justify-between px-2 gap-2">
              {[60, 80, 40, 90, 70, 30, 50].map((h, i) => (
                <div key={i} className="w-full bg-slate-100 rounded-t-md h-full flex items-end relative group">
                  <div
                    ref={el => { barsRef.current[i] = el; }}
                    className="w-full bg-indigo-500 rounded-t-md transition-colors group-hover:bg-indigo-400"
                    style={{ height: `${h}%` }}
                  />
                  {/* Tooltip */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                    {h}0 staff
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between px-2 mt-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className="text-[10px] font-bold text-slate-400">{d}</span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
