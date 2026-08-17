"use client";

import React from "react";
import { Store, Cloud, Users, Activity, LayoutGrid, CreditCard, ArrowRight, Star, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";

const adoptionData = [
  { name: 'Jan', hrms: 10, crm: 5, proj: 8 },
  { name: 'Feb', hrms: 15, crm: 12, proj: 10 },
  { name: 'Mar', hrms: 25, crm: 18, proj: 15 },
  { name: 'Apr', hrms: 35, crm: 25, proj: 20 },
  { name: 'May', hrms: 42, crm: 32, proj: 28 },
];

export default function AppStoreAnalytics({ companies }: { companies: any[] }) {
  
  // Calculate module installations
  const moduleCounts = { hrms: 0, crm: 0, projects: 0, finance: 0 };
  companies.forEach(c => {
    if (c.apps) {
      if (c.apps['office-hrms']?.enabled) moduleCounts.hrms++;
      if (c.apps['office-crm']?.enabled) moduleCounts.crm++;
      if (c.apps['office-projects']?.enabled) moduleCounts.projects++;
      if (c.apps['office-finance']?.enabled) moduleCounts.finance++;
    }
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">App Store & Modules</h2>
        <p className="text-slate-500 text-sm mt-1 font-medium">Monitor ecosystem adoption, licensing, and module performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "HR & People", count: moduleCounts.hrms, icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
          { title: "CRM & Sales", count: moduleCounts.crm, icon: Activity, color: "text-emerald-600", bg: "bg-emerald-50" },
          { title: "Projects", count: moduleCounts.projects, icon: LayoutGrid, color: "text-purple-600", bg: "bg-purple-50" },
          { title: "Finance", count: moduleCounts.finance, icon: CreditCard, color: "text-amber-600", bg: "bg-amber-50" },
        ].map((mod, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-slate-300 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${mod.bg} ${mod.color}`}>
                <mod.icon size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{mod.title}</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Active Installs</p>
              </div>
            </div>
            <div className="text-2xl font-black text-slate-900">{mod.count}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><TrendingUp className="text-indigo-500" /> Module Adoption Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adoptionData}>
                <defs>
                  <linearGradient id="colorHrms" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorCrm" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="hrms" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorHrms)" />
                <Area type="monotone" dataKey="crm" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCrm)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-indigo-900 rounded-3xl border border-indigo-800 shadow-xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <h3 className="text-xl font-black mb-2 flex items-center gap-2 relative z-10"><Star className="text-amber-400" /> Featured Module</h3>
          <p className="text-indigo-200 text-sm font-medium mb-8 relative z-10">Push new features to your tenants.</p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-4">
              <LayoutGrid size={24} />
            </div>
            <h4 className="font-bold text-lg text-white mb-2">Projects & Tasks V2</h4>
            <p className="text-sm text-indigo-100 mb-6">The new Agile Boards feature is now available. Recommend this update to the 4 companies not currently using it.</p>
            <button onClick={() => alert("This action is not available in the demo.")} className="w-full py-2.5 bg-white text-indigo-900 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors">
              Broadcast Announcment
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
