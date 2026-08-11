"use client";

import { motion } from "framer-motion";
import PublicNavbar from "@/components/public/PublicNavbar";
import PublicFooter from "@/components/public/PublicFooter";
import { Building2, Globe2, Heart, Shield, Users2, Zap } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const values = [
    { icon: <Heart className="text-rose-500" size={24}/>, title: "People First", desc: "We build tools that empower employees, not just monitor them." },
    { icon: <Zap className="text-amber-500" size={24}/>, title: "Speed & Simplicity", desc: "Complex problems require simple, fast solutions." },
    { icon: <Shield className="text-indigo-500" size={24}/>, title: "Trust & Security", desc: "Your data is your business. We protect it like our own." },
    { icon: <Globe2 className="text-blue-500" size={24}/>, title: "Work Anywhere", desc: "Designed for the modern, distributed workforce." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30">
      <PublicNavbar />
      
      {/* ── Hero ── */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[600px] pointer-events-none -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-gradient-to-b from-indigo-100/80 to-transparent blur-3xl rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
             <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-6 block">Our Story</span>
          </motion.div>
          <motion.h1 
            className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">operating system</span> <br/> for modern teams
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Office Tracker One was born out of frustration. We were tired of using five different tools just to manage attendance, leave, tasks, and communication. We built the platform we wished we had.
          </motion.p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-xl shadow-slate-200/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100">
              <div className="text-center px-4">
                <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">2026</div>
                <div className="text-slate-500 font-medium">Founded</div>
              </div>
              <div className="text-center px-4">
                <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">50k+</div>
                <div className="text-slate-500 font-medium">Active Users</div>
              </div>
              <div className="text-center px-4">
                <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">120+</div>
                <div className="text-slate-500 font-medium">Countries</div>
              </div>
              <div className="text-center px-4">
                <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">99.9%</div>
                <div className="text-slate-500 font-medium">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-32">
         <div className="max-w-7xl mx-auto px-6">
           <div className="text-center max-w-2xl mx-auto mb-20">
             <h2 className="text-4xl font-black text-slate-900 mb-6">Our Values</h2>
             <p className="text-xl text-slate-600">The principles that guide every feature we build and every decision we make.</p>
           </div>
           
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
             {values.map((v, i) => (
               <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-shadow">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6">
                   {v.icon}
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h3>
                 <p className="text-slate-600 leading-relaxed">{v.desc}</p>
               </div>
             ))}
           </div>
         </div>
      </section>

      {/* ── Team / Office ── */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6">Built by a team that understands your challenges</h2>
              <p className="text-lg text-slate-300 leading-relaxed mb-8">
                We are a globally distributed team of engineers, designers, and HR professionals. Because we use Office Tracker One to run our own business, we feel the same pain points you do, and we fix them fast.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-indigo-300 font-medium bg-indigo-900/30 px-4 py-2 rounded-full border border-indigo-500/30">
                  <Building2 size={18}/> HQ in San Francisco
                </div>
                <div className="flex items-center gap-2 text-indigo-300 font-medium bg-indigo-900/30 px-4 py-2 rounded-full border border-indigo-500/30">
                  <Users2 size={18}/> Remote First
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {/* Abstract representation of team/office since we don't have images */}
               <div className="aspect-square bg-slate-800 rounded-3xl border border-slate-700 flex items-center justify-center p-8 text-center group hover:bg-indigo-600 transition-colors">
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-full bg-slate-700 mx-auto group-hover:bg-indigo-400 transition-colors" />
                    <div className="w-24 h-3 bg-slate-700 rounded mx-auto group-hover:bg-indigo-400 transition-colors" />
                  </div>
               </div>
               <div className="aspect-square bg-slate-800 rounded-3xl border border-slate-700 flex items-center justify-center p-8 text-center mt-8 group hover:bg-indigo-600 transition-colors">
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-full bg-slate-700 mx-auto group-hover:bg-indigo-400 transition-colors" />
                    <div className="w-24 h-3 bg-slate-700 rounded mx-auto group-hover:bg-indigo-400 transition-colors" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
