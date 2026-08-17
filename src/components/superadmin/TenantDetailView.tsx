"use client";

import React, { useState } from "react";
import { 
  Building2, ArrowLeft, Activity, ShieldAlert, Cloud, Lock, Settings, 
  CreditCard, Users, CheckCircle2, XCircle, LayoutGrid, Copy, ExternalLink,
  Shield, TrendingUp, Briefcase, Headphones, UserCheck
} from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function TenantDetailView({ company, onBack }: { company: any, onBack: () => void }) {
  const [updating, setUpdating] = useState(false);

  // Granular Portal Toggles
  const availableApps = [
    { id: "admin", name: "Admin Portal", desc: "System settings, payroll & approvals.", icon: Shield, color: "text-rose-500" },
    { id: "employee", name: "Employee Portal", desc: "Attendance, leaves & updates.", icon: Users, color: "text-blue-500" },
    { id: "sales", name: "Sales Analytics", desc: "Lead pipeline & KPIs.", icon: TrendingUp, color: "text-emerald-500" },
    { id: "operations", name: "Operations Analytics", desc: "Workflows, logistics & efficiency.", icon: Settings, color: "text-slate-500" },
    { id: "finance", name: "Financial Suite", desc: "Billing & payroll reports.", icon: CreditCard, color: "text-amber-500" },
    { id: "executive", name: "Executive Desk", desc: "Corporate metrics & reports.", icon: Briefcase, color: "text-indigo-500" },
    { id: "hr", name: "HR Management", desc: "Staff directory & new joiners.", icon: UserCheck, color: "text-pink-500" },
    { id: "support", name: "Support Portal", desc: "Tickets & support SLA hub.", icon: Headphones, color: "text-cyan-500" },
  ];

  const handleToggleApp = async (appId: string, currentState: boolean) => {
    try {
      setUpdating(true);
      const companyRef = doc(db, "companies", company.id);
      
      const currentApps = company.apps || {};
      const newApps = {
        ...currentApps,
        [appId]: { enabled: !currentState }
      };

      await updateDoc(companyRef, { apps: newApps });
      
      // Update local state for immediate feedback
      company.apps = newApps;
    } catch (error) {
      console.error("Error toggling app:", error);
      alert("Failed to update app permissions.");
    } finally {
      setUpdating(false);
    }
  };

  const name = company.companyName || company.name || "Unknown";
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
              {name}
              <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[10px] uppercase tracking-wider rounded-md border border-emerald-100">
                {company.plan?.status || company.status || "Active"}
              </span>
            </h2>
            <p className="text-slate-400 font-bold text-xs mt-1">Tenant ID: {company.id}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/workspace/${company.id}/login`);
              alert("Login link copied to clipboard!");
            }} 
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-sm hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2"
          >
            <Copy size={16} /> Copy Login Link
          </button>
          <a 
            href={`/workspace/${company.id}/login`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <ExternalLink size={16} /> Open Workspace Gateway
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details */}
        <div className="space-y-8">
          
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-50 to-slate-100 border border-slate-200 flex items-center justify-center text-indigo-700 font-black text-4xl shadow-sm mx-auto mb-6">
              {initial}
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase">Plan</span>
                <span className="font-black text-slate-800">{company.plan?.name || "Free"}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase">Seats</span>
                <span className="font-black text-slate-800">{company.plan?.seats || 10}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase">Billing</span>
                <span className="font-black text-slate-800">Monthly</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase">Storage</span>
                <span className="font-black text-slate-800">12.4 GB</span>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6">
            <h3 className="font-black text-rose-900 mb-2 flex items-center gap-2"><ShieldAlert size={18} /> Danger Zone</h3>
            <p className="text-xs text-rose-700 font-medium mb-4">Suspending this workspace will immediately block all user access.</p>
            <button onClick={() => alert("This action is not available in the demo.")} className="w-full py-2.5 bg-white border border-rose-200 text-rose-600 font-bold rounded-xl text-sm shadow-sm hover:bg-rose-100 transition-colors">
              Suspend Workspace
            </button>
          </div>

        </div>

        {/* Right Column: App Permissions & Modules */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-2 flex items-center gap-2"><Cloud className="text-indigo-500" /> Module Provisioning</h3>
            <p className="text-sm text-slate-500 font-medium mb-8">Grant or revoke access to Enterprise OS modules for this tenant.</p>

            <div className="space-y-4">
              {availableApps.map((app) => {
                const isEnabled = company.apps && company.apps[app.id] && company.apps[app.id].enabled;
                
                return (
                  <div key={app.id} className={`p-5 rounded-2xl border ${isEnabled ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-white'} flex items-center justify-between transition-colors`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isEnabled ? 'bg-white shadow-sm' : 'bg-slate-50'}`}>
                        <app.icon size={24} className={isEnabled ? app.color : 'text-slate-400'} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{app.name}</h4>
                        <p className="text-xs text-slate-500 font-medium mt-0.5">{app.desc}</p>
                      </div>
                    </div>
                    
                    <button 
                      disabled={updating}
                      onClick={() => handleToggleApp(app.id, isEnabled)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${isEnabled ? 'bg-indigo-600' : 'bg-slate-200'} ${updating ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <span className={`${isEnabled ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><Lock className="text-slate-400" /> API Access & Limits</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                  <span>API Rate Limit</span>
                  <span>1,000 / min</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-1/4 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                  <span>AI Token Allocation</span>
                  <span>50,000 / mo</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-1/2 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
