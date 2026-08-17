"use client";

import React, { useState } from "react";
import { CreditCard, DollarSign, ArrowUpRight, TrendingUp, Download, Receipt, Zap, CheckCircle2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const revenueData = [
  { name: 'Jan', rev: 40000 },
  { name: 'Feb', rev: 65000 },
  { name: 'Mar', rev: 120000 },
  { name: 'Apr', rev: 180000 },
  { name: 'May', rev: 241000 },
  { name: 'Jun', rev: 310000 },
];

export default function BillingCenter({ companies, mrr }: { companies: any[], mrr: number }) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (priceId: string, planName: string) => {
    setLoadingPlan(planName);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: companies.length > 0 ? companies[0].id : "demo_company",
          priceId: priceId,
          customerEmail: "admin@officetracker.com", // In a real app, use the current user's email
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to create checkout session");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Billing & Plans</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">Manage platform revenue, subscriptions, and invoices.</p>
        </div>
        <button onClick={() => alert("This action is not available in the demo.")} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-sm hover:bg-slate-800 transition-colors">
          <Download size={16} /> Export Financials
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-3xl text-white shadow-xl shadow-emerald-200">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <DollarSign size={24} />
            </div>
            <span className="px-2.5 py-1 bg-white/20 rounded-md text-[10px] font-black uppercase tracking-wider">MRR</span>
          </div>
          <div className="text-4xl font-black tracking-tight mb-2">₹{mrr.toLocaleString()}</div>
          <p className="text-emerald-100 text-sm font-bold flex items-center gap-1"><ArrowUpRight size={16}/> +24% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <CreditCard size={24} />
            </div>
            <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-md text-[10px] font-black uppercase tracking-wider">ARR (Projected)</span>
          </div>
          <div className="text-4xl font-black tracking-tight text-slate-900 mb-2">₹{(mrr * 12).toLocaleString()}</div>
          <p className="text-slate-400 text-sm font-bold flex items-center gap-1"><TrendingUp size={16} className="text-indigo-500"/> Based on current run rate</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Receipt size={24} />
            </div>
            <span className="px-2.5 py-1 bg-rose-50 text-rose-600 rounded-md text-[10px] font-black uppercase tracking-wider">Pending</span>
          </div>
          <div className="text-4xl font-black tracking-tight text-slate-900 mb-2">₹24,500</div>
          <p className="text-slate-400 text-sm font-bold">2 overdue invoices</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><TrendingUp className="text-emerald-500" /> Revenue Growth</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="rev" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><Receipt className="text-slate-400" /> Recent Invoices</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold">#{i}</div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">Acme Corp</div>
                    <div className="text-[11px] font-bold text-slate-400 mt-0.5">Oct 24, 2026</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-slate-900 text-sm">₹14,900</div>
                  <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mt-0.5">PAID</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Zap size={200} className="text-indigo-400" />
        </div>
        
        <div className="relative z-10">
          <h3 className="text-2xl font-black text-white mb-2">Upgrade to Enterprise</h3>
          <p className="text-slate-400 font-medium mb-8 max-w-lg">
            Unlock advanced analytics, AI-powered automation, and priority 24/7 support.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
              <div className="text-slate-300 font-bold uppercase tracking-wider text-xs mb-2">Pro Plan</div>
              <div className="text-4xl font-black text-white mb-4">₹2,999 <span className="text-lg text-slate-500 font-medium">/mo</span></div>
              <ul className="space-y-3 mb-8">
                {["Up to 50 employees", "Standard Support", "Basic Analytics", "10GB Storage"].map(f => (
                  <li key={f} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                    <CheckCircle2 size={16} className="text-emerald-500" /> {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleSubscribe("price_1Q_pro_mock", "Pro")}
                disabled={loadingPlan !== null}
                className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl transition-colors disabled:opacity-50"
              >
                {loadingPlan === "Pro" ? "Processing..." : "Subscribe to Pro"}
              </button>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl border border-indigo-500 shadow-2xl shadow-indigo-500/20">
              <div className="text-indigo-200 font-bold uppercase tracking-wider text-xs mb-2">Enterprise Plan</div>
              <div className="text-4xl font-black text-white mb-4">₹9,999 <span className="text-lg text-indigo-300 font-medium">/mo</span></div>
              <ul className="space-y-3 mb-8">
                {["Unlimited employees", "24/7 Priority Support", "Advanced AI Analytics", "Unlimited Storage", "Custom Integrations"].map(f => (
                  <li key={f} className="flex items-center gap-2 text-white text-sm font-medium">
                    <CheckCircle2 size={16} className="text-indigo-300" /> {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => handleSubscribe("price_1Q_enterprise_mock", "Enterprise")}
                disabled={loadingPlan !== null}
                className="w-full py-3 bg-slate-900 hover:bg-black text-white font-bold rounded-xl transition-colors shadow-lg disabled:opacity-50"
              >
                {loadingPlan === "Enterprise" ? "Processing..." : "Upgrade to Enterprise"}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
