"use client";

import PublicNavbar from "@/components/public/PublicNavbar";
import PublicFooter from "@/components/public/PublicFooter";
import { CheckCircle2, X } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-indigo-500/30">
      <PublicNavbar />
      
      {/* ── Header ── */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.h1 
            className="text-5xl lg:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">pricing</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            No hidden fees. No surprise charges. Choose the plan that best fits your growing team.
          </motion.p>
        </div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="pb-24 pt-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Starter */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🆓 Starter</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Perfect for startups getting started.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹0</span>
                <span className="text-slate-400">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="font-semibold text-white mb-2">Included Apps:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> HRMS (Core)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Tasks (ToDo)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Notes</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Company Calendar</li>
                <li className="font-semibold text-white mt-4 mb-2">Limits:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Up to 5 employees</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Attendance & Leave</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Mobile PWA</li>
              </ul>
              <Link href="/signup?plan=starter" className="block text-center w-full py-4 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Start Free
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">⭐ Professional</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Best for growing companies.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹149</span>
                <span className="text-slate-400">/User/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="text-xs text-indigo-400 font-bold uppercase tracking-wider mb-2">Everything in Starter +</li>
                <li className="font-semibold text-white mt-3 mb-1">Productivity Suite:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Office Mail & Bookmarks</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Cliq Chat</li>
                <li className="font-semibold text-white mt-3 mb-1">HR Suite:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Payroll Ready & Shifts</li>
                <li className="font-semibold text-white mt-3 mb-1">Projects & Analytics:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Kanban & Timesheets</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Team Dashboard</li>
              </ul>
              <Link href="/signup?plan=professional" className="block text-center w-full py-4 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/50 font-bold hover:bg-indigo-600 hover:text-white transition-colors">
                Start 14-Day Free Trial
              </Link>
            </div>

            {/* Business */}
            <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-3xl p-8 border border-indigo-500 relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-indigo-900/50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg">
                Most Popular
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🚀 Business</h3>
              <p className="text-indigo-200 text-sm mb-6 h-10">For companies managing multiple teams.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹299</span>
                <span className="text-indigo-200">/User/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-white">
                <li className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-2">Everything in Pro +</li>
                <li className="font-semibold mt-3 mb-1">Enterprise Dashboards:</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Admin & Employee Portals</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Sales, Ops & Finance Analytics</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> HR & Support Portals</li>
                <li className="font-semibold mt-3 mb-1">AI & Automation:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> AI HR Assistant</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Approval Workflows</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Role-based Access</li>
              </ul>
              <Link href="/signup?plan=business" className="block text-center w-full py-4 rounded-full bg-white text-indigo-900 font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Upgrade to Business
              </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🏢 Enterprise</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">For large organizations.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Everything in Business +</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Unlimited Employees</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Unlimited Storage</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> White Label & Custom Branding</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Single Sign-On (SSO)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Dedicated Success Manager</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> On-premise Deployment</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Custom Integrations</li>
              </ul>
              <Link href="/contact" className="block text-center w-full py-4 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Comparison Table ── */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Detailed Feature Comparison</h2>
            <p className="text-slate-400">See exactly what you get with each plan.</p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-800 text-slate-300 font-bold text-center bg-slate-950/50">
                  <th className="px-8 py-6 text-left">Application / Feature</th>
                  <th className="px-8 py-6 w-40">Free</th>
                  <th className="px-8 py-6 w-40">Professional</th>
                  <th className="px-8 py-6 w-40">Business</th>
                  <th className="px-8 py-6 w-40 text-indigo-400">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300 text-center">
                {[
                  { section: "Core HR & Productivity" },
                  ["HRMS (Core)", true, true, true, true],
                  ["Company Calendar", true, true, true, true],
                  ["Tasks (ToDo)", true, true, true, true],
                  ["Notes", true, true, true, true],
                  ["HR Management", true, true, true, true],
                  { section: "Communication" },
                  ["Office Mail", false, true, true, true],
                  ["Bookmarks", false, true, true, true],
                  ["Cliq Chat", false, true, true, true],
                  { section: "Project Management & Dashboards" },
                  ["Projects", false, true, true, true],
                  ["Analytics", false, true, true, true],
                  ["Employee Portal", true, true, true, true],
                  ["Admin Panel", false, false, true, true],
                  ["Admin Portal", false, false, true, true],
                  ["Sales Analytics", false, false, true, true],
                  ["Operations Dashboard", false, false, true, true],
                  ["Financial Suite", false, false, true, true],
                  ["Executive Desk", false, false, true, true],
                  ["Support Portal", false, false, true, true],
                  { section: "Advanced & Enterprise" },
                  ["AI HR Assistant", false, false, true, true],
                  ["API Access", false, false, true, true],
                  ["White Label", false, false, false, true],
                ].map((row, i) => {
                  if (typeof row === "object" && 'section' in row) {
                    return (
                      <tr key={`section-${i}`} className="bg-slate-800/30">
                        <td colSpan={5} className="px-8 py-4 text-left font-bold text-indigo-300 uppercase tracking-wider text-xs">{row.section}</td>
                      </tr>
                    );
                  }
                  
                  const r = row as (string | boolean)[];
                  return (
                    <tr key={i} className="hover:bg-slate-800/50 transition-colors">
                      <td className="px-8 py-5 text-left font-medium text-slate-200">{r[0] as string}</td>
                      <td className="px-8 py-5">{r[1] ? <CheckCircle2 className="mx-auto text-emerald-400" size={20} /> : <X className="mx-auto text-slate-700" size={20} />}</td>
                      <td className="px-8 py-5">{r[2] ? <CheckCircle2 className="mx-auto text-emerald-400" size={20} /> : <X className="mx-auto text-slate-700" size={20} />}</td>
                      <td className="px-8 py-5">{r[3] ? <CheckCircle2 className="mx-auto text-emerald-400" size={20} /> : <X className="mx-auto text-slate-700" size={20} />}</td>
                      <td className="px-8 py-5">{r[4] ? <CheckCircle2 className="mx-auto text-emerald-400" size={20} /> : <X className="mx-auto text-slate-700" size={20} />}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
