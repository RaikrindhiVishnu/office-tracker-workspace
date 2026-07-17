"use client";

import React from "react";
import { BarChart3, TrendingUp, Users, RefreshCcw, LogIn, Clock } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";

const data = [
  { name: 'Jan', new: 10, churned: 2 },
  { name: 'Feb', new: 15, churned: 1 },
  { name: 'Mar', new: 25, churned: 3 },
  { name: 'Apr', new: 35, churned: 2 },
  { name: 'May', new: 42, churned: 4 },
];

export default function PlatformAnalytics() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Platform Analytics</h2>
        <p className="text-slate-500 text-sm mt-1 font-medium">Deep insights into retention, conversion, and engagement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Trial Conversion Rate</div>
            <div className="text-3xl font-black text-slate-900">42.5%</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><TrendingUp size={24}/></div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Session Length</div>
            <div className="text-3xl font-black text-slate-900">14m 32s</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center"><Clock size={24}/></div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Daily Active Users (DAU)</div>
            <div className="text-3xl font-black text-slate-900">8,240</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Users size={24}/></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><RefreshCcw className="text-indigo-500" /> Signups vs Churn</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/><stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/></linearGradient>
                  <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/><stop offset="95%" stopColor="#e11d48" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="new" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
                <Area type="monotone" dataKey="churned" stroke="#e11d48" strokeWidth={3} fillOpacity={1} fill="url(#colorChurn)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6">Traffic Sources</h3>
          <div className="h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{name: 'Direct', value: 400, color: '#4f46e5'}, {name: 'Organic', value: 300, color: '#10b981'}, {name: 'Referral', value: 300, color: '#f59e0b'}]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {[{color: '#4f46e5'}, {color: '#10b981'}, {color: '#f59e0b'}].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-slate-800">10k</span>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <div className="flex items-center gap-1 text-xs font-bold text-slate-600"><span className="w-2 h-2 rounded-full bg-indigo-600"></span> Direct</div>
            <div className="flex items-center gap-1 text-xs font-bold text-slate-600"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Organic</div>
            <div className="flex items-center gap-1 text-xs font-bold text-slate-600"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Referral</div>
          </div>
        </div>

      </div>
    </div>
  );
}
// Clock icon needs to be imported, let's fix it by adding it directly below if not in lucide import, but wait, lucide is imported.
