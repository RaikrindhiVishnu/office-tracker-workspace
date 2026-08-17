"use client";

import React from "react";
import { 
  Building2, Activity, X, DollarSign, Users, Database, 
  HardDrive, BrainCircuit, Server, Key, AlertTriangle, MessageSquare, Zap, Clock, Star, Store, Shield, BarChart3, Settings
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

const sparklineData = [{v: 10}, {v: 25}, {v: 15}, {v: 40}, {v: 30}, {v: 60}, {v: 50}];
const sparklineDataDown = [{v: 60}, {v: 50}, {v: 40}, {v: 55}, {v: 30}, {v: 20}, {v: 10}];

function KpiCard({ title, value, icon, color, trend, trendColor, delay }: any) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-100 p-3 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 group cursor-default flex flex-col justify-between`} style={{ animationDelay: `${delay}ms` }}>
      <div className="flex justify-between items-start mb-2">
        <div className={`w-8 h-8 rounded-lg ${color.bg} ${color.text} flex items-center justify-center`}>
          {React.cloneElement(icon, { size: 16 })}
        </div>
        <div className={`text-[9px] font-black ${trendColor} bg-slate-50 px-1.5 py-0.5 rounded-full`}>
          {trend}
        </div>
      </div>
      <div>
        <div className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-0.5 whitespace-nowrap overflow-hidden text-ellipsis">{title}</div>
        <div className="text-lg font-black text-slate-900 tracking-tight">{value}</div>
      </div>
    </div>
  );
}

export default function CommandCenter({ companies, mrr }: { companies: any[], mrr: number }) {
  const activeCount = companies.filter(c => c.plan?.status === "active").length;
  const trialCount = companies.filter(c => c.plan?.id === "starter").length; // Approximation

  const kpis = [
    { title: "Total Companies", value: companies.length, icon: <Building2 />, color: { bg: "bg-indigo-50", text: "text-indigo-600", stroke: "#4f46e5" }, trend: "+12%", trendColor: "text-emerald-600", sparkline: sparklineData },
    { title: "Active Workspaces", value: activeCount, icon: <Activity />, color: { bg: "bg-emerald-50", text: "text-emerald-600", stroke: "#10b981" }, trend: "+8%", trendColor: "text-emerald-600", sparkline: sparklineData },
    { title: "Monthly Revenue", value: `₹${mrr.toLocaleString()}`, icon: <DollarSign />, color: { bg: "bg-amber-50", text: "text-amber-600", stroke: "#f59e0b" }, trend: "+24%", trendColor: "text-emerald-600", sparkline: sparklineData },
    { title: "Churn Rate", value: "1.2%", icon: <AlertTriangle />, color: { bg: "bg-rose-50", text: "text-rose-600", stroke: "#e11d48" }, trend: "-0.5%", trendColor: "text-emerald-600", sparkline: sparklineDataDown },
    { title: "Storage Used", value: "4.2 TB", icon: <HardDrive />, color: { bg: "bg-purple-50", text: "text-purple-600", stroke: "#9333ea" }, trend: "+1TB", trendColor: "text-amber-600", sparkline: sparklineData },
    { title: "API Calls / min", value: "12.4k", icon: <Server />, color: { bg: "bg-cyan-50", text: "text-cyan-600", stroke: "#0891b2" }, trend: "+450", trendColor: "text-emerald-600", sparkline: sparklineData },
    { title: "AI Tokens", value: "8.4M", icon: <BrainCircuit />, color: { bg: "bg-fuchsia-50", text: "text-fuchsia-600", stroke: "#c026d3" }, trend: "+1.2M", trendColor: "text-indigo-600", sparkline: sparklineData },
    { title: "Support Tickets", value: "24", icon: <MessageSquare />, color: { bg: "bg-blue-50", text: "text-blue-600", stroke: "#2563eb" }, trend: "-12", trendColor: "text-emerald-600", sparkline: sparklineDataDown },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* ── Section 1: Executive KPIs ── */}
      <div>
        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><Zap className="text-amber-500" /> Platform Telemetry</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-3">
          {kpis.map((kpi, i) => (
            <KpiCard key={i} {...kpi} delay={i * 50} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ── Section 10: AI Insights ── */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <h3 className="text-xl font-black mb-6 flex items-center gap-2 relative z-10"><BrainCircuit className="text-indigo-400" /> AI OS Insights</h3>
          <div className="space-y-4 relative z-10">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0"><AlertTriangle size={20}/></div>
              <div>
                <h4 className="font-bold text-lg text-white">15 companies are about to expire</h4>
                <p className="text-indigo-200 text-sm mt-1">Their trials end within 48 hours. Historical data suggests a 20% discount email yields a 45% conversion rate.</p>
                <button onClick={() => alert("This action is not available in the demo.")} className="mt-3 bg-white text-indigo-900 px-4 py-2 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-colors">Generate & Send Campaign</button>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0"><Activity size={20}/></div>
              <div>
                <h4 className="font-bold text-lg text-white">Project module usage up 34%</h4>
                <p className="text-indigo-200 text-sm mt-1">Compute load on the Projects database is increasing. AI recommends scaling up the read replicas.</p>
                <button onClick={() => alert("This action is not available in the demo.")} className="mt-3 bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-white/30 transition-colors">Auto-Scale Infrastructure</button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Section 14: Upcoming Renewals ── */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><Clock className="text-slate-400" /> Critical Renewals</h3>
          <div className="space-y-5">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold border border-slate-200">A</div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Acme Corp {i}</div>
                    <div className="text-[11px] font-bold text-rose-500">Expires in {i} days</div>
                  </div>
                </div>
                <button onClick={() => alert("This action is not available in the demo.")} className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors opacity-0 group-hover:opacity-100">Renew</button>
              </div>
            ))}
          </div>
          <button onClick={() => alert("This action is not available in the demo.")} className="w-full mt-6 py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-500 font-bold text-sm hover:border-slate-300 hover:text-slate-700 transition-colors">View All Renewals</button>
        </div>

      </div>

      {/* ── Section 15: Quick Launch ── */}
      <div>
        <h3 className="text-xl font-black text-slate-900 mb-6 mt-8 flex items-center gap-2"><Star className="text-amber-500" /> Quick Launch</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "New Workspace", icon: Building2, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Marketplace", icon: Store, color: "text-indigo-600", bg: "bg-indigo-50" },
            { label: "Billing & Invoices", icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Security Logs", icon: Shield, color: "text-rose-600", bg: "bg-rose-50" },
            { label: "API Analytics", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
            { label: "Global Settings", icon: Settings, color: "text-slate-600", bg: "bg-slate-100" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer flex flex-col items-center justify-center gap-3 group">
              <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <item.icon size={24} />
              </div>
              <span className="font-bold text-slate-700 text-xs">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
