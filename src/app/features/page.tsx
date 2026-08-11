"use client";

import { motion } from "framer-motion";
import PublicNavbar from "@/components/public/PublicNavbar";
import PublicFooter from "@/components/public/PublicFooter";
import { CheckCircle2, Zap, LayoutDashboard, Fingerprint, CalendarCheck, Target, ShieldCheck, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function FeaturesPage() {
  const features = [
    {
      title: "Intelligent Time & Attendance",
      desc: "Track work hours with precision. Our advanced geolocation and facial recognition systems ensure accurate check-ins for both remote and on-site teams. Automated timesheets save managers hours every week.",
      icon: <Fingerprint size={24} className="text-blue-600" />,
      color: "bg-blue-100",
      image: "/assets/features/time_attendance_feature_1784536713982.png",
      bullets: ["Facial Recognition Verification", "Geo-fenced Check-ins", "Automated Timesheets", "Overtime Tracking"]
    },
    {
      title: "Streamlined Leave Management",
      desc: "Handle time-off requests effortlessly. Create custom policies, view team availability on a shared calendar, and approve requests with a single click. Employees can check balances directly from their app.",
      icon: <CalendarCheck size={24} className="text-purple-600" />,
      color: "bg-purple-100",
      image: "/assets/features/leave_management_feature_1784536724793.png",
      bullets: ["Custom Holiday Policies", "One-click Approvals", "Real-time Balance Views", "Accrual Tracking"],
      reverse: true
    },
    {
      title: "Tasks & Project Management",
      desc: "Turn strategy into action. From Kanban boards for agile teams to detailed Gantt charts for complex projects, keep everyone aligned. Connect tasks directly to employee performance metrics.",
      icon: <Target size={24} className="text-emerald-600" />,
      color: "bg-emerald-100",
      image: "/assets/features/project_management_feature_1784536734412.png",
      bullets: ["Agile Kanban Boards", "Time Tracking per Task", "File Attachments", "Automated Reminders"]
    },
    {
      title: "Unified Team Communication",
      desc: "Break down silos with built-in chat, video meetings, and company-wide announcements. Whether you're at the desk or on the go, stay connected without switching between different apps.",
      icon: <MessageSquare size={24} className="text-amber-600" />,
      color: "bg-amber-100",
      image: "/assets/features/team_communication_feature_1784536752380.png",
      bullets: ["Direct & Group Chat", "HD Video Meetings", "Company Intranet feed", "Read Receipts"],
      reverse: true
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30">
      <PublicNavbar />
      
      {/* ── Header ── */}
      <section className="pt-40 pb-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            className="text-5xl lg:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Powerful Features for <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Modern Teams</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Discover all the tools you need to manage your business operations in one unified workspace.
          </motion.p>
        </div>
      </section>

      {/* ── Feature Blocks ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          {features.map((feature, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row items-center gap-16 ${feature.reverse ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 space-y-8">
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center`}>
                  {feature.icon}
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">{feature.title}</h2>
                <p className="text-xl text-slate-600 leading-relaxed">{feature.desc}</p>
                <ul className="space-y-4 pt-4">
                  {feature.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-3 text-lg font-medium text-slate-700">
                      <CheckCircle2 className="text-indigo-600 shrink-0" size={24} /> {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full">
                <div className="bg-white p-2 rounded-[2rem] border border-slate-200 shadow-2xl shadow-slate-200/50 aspect-square lg:aspect-auto lg:h-[500px] flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 opacity-50" />
                  <img src={feature.image} alt={feature.title} className="relative z-10 w-full h-full object-cover rounded-[1.5rem] shadow-lg group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── More Tools Grid ── */}
      <section className="py-32 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black text-slate-900 mb-16">Plus dozen of other features</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <LayoutDashboard size={24}/>, name: "Admin Panels" },
              { icon: <Mail size={24}/>, name: "Internal Email" },
              { icon: <Zap size={24}/>, name: "AI Automations" },
              { icon: <ShieldCheck size={24}/>, name: "Role Based Access" },
            ].map((tool, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 flex flex-col items-center gap-4 hover:border-indigo-500 transition-colors">
                <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  {tool.icon}
                </div>
                <span className="font-bold text-slate-700">{tool.name}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-20">
            <Link
              href="/signup"
              className="px-10 py-5 rounded-full bg-indigo-600 text-white font-black text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 inline-block"
            >
              Start using these features today
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
