import React from "react";
import { CheckCircle2, Building2, Zap, Shield, X } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function PlansApp() {
  const { isPlansModalOpen, setPlansModalOpen } = useWorkspace();

  if (!isPlansModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={() => setPlansModalOpen(false)}
      />

      {/* Modal Content */}
      <div className="relative bg-slate-50 w-full max-w-6xl max-h-[90vh] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header / Close Button */}
        <div className="flex justify-end p-6 pb-0">
          <button 
            onClick={() => setPlansModalOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors bg-slate-100"
          >
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-8 pt-2">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
              Upgrade to unlock the full power of Office Tracker
            </h1>
            <p className="text-lg text-slate-500 font-medium">
              Choose the right plan to scale your organization's productivity, operations, and financial management.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 w-full">
            {/* Basic Plan */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center mb-6">
                <Building2 size={24} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Essential</h2>
              <p className="text-slate-500 font-medium text-sm mb-6 h-10">Perfect for small teams getting started.</p>
              <div className="mb-8">
                <span className="text-5xl font-black text-slate-900">$29</span>
                <span className="text-slate-500 font-semibold">/mo/user</span>
              </div>
              <button className="w-full py-3 px-4 bg-slate-100 text-slate-800 font-bold rounded-xl hover:bg-slate-200 transition-colors mb-8">
                Current Plan
              </button>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Productivity Suite (Mail, Tasks, Calendar)</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Basic HR Management</span>
                </div>
                <div className="flex items-start gap-3 opacity-50">
                  <CheckCircle2 size={20} className="text-slate-300 shrink-0 mt-0.5" />
                  <span className="text-slate-400 font-medium text-sm">Enterprise Portals</span>
                </div>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="bg-indigo-900 rounded-3xl p-8 border border-indigo-800 shadow-2xl shadow-indigo-900/20 hover:-translate-y-1 transition-all relative transform scale-105">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                Recommended
              </div>
              <div className="w-12 h-12 bg-indigo-800 text-indigo-300 rounded-2xl flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h2 className="text-2xl font-black text-white mb-2">Professional</h2>
              <p className="text-indigo-200 font-medium text-sm mb-6 h-10">Advanced analytics and operational tools for growing companies.</p>
              <div className="mb-8">
                <span className="text-5xl font-black text-white">$79</span>
                <span className="text-indigo-200 font-semibold">/mo/user</span>
              </div>
              <button className="w-full py-3 px-4 bg-white text-indigo-900 font-black rounded-xl hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10 mb-8">
                Upgrade to Pro
              </button>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-white font-medium text-sm">Everything in Essential</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-white font-medium text-sm">Sales & Operations Analytics</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-white font-medium text-sm">Employee & Support Portals</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-indigo-400 shrink-0 mt-0.5" />
                  <span className="text-white font-medium text-sm">Priority 24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-6">
                <Shield size={24} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Enterprise</h2>
              <p className="text-slate-500 font-medium text-sm mb-6 h-10">Full-suite financial and executive control for large enterprises.</p>
              <div className="mb-8">
                <span className="text-5xl font-black text-slate-900">$199</span>
                <span className="text-slate-500 font-semibold">/mo/user</span>
              </div>
              <button className="w-full py-3 px-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors mb-8">
                Upgrade to Enterprise
              </button>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Everything in Professional</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Financial Suite & Executive Desk</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Admin Portal & Custom Roles</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium text-sm">Dedicated Account Manager</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
