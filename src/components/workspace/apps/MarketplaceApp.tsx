"use client";

import React, { useState } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { Store, Building2, Briefcase, Mail, Calendar, CheckSquare, FileText, MessageSquare, BarChart3, Bookmark, Shield, Check, Plus, AlertCircle } from "lucide-react";

const APP_CATALOG = [
  { key: "officeTracker", name: "HRMS & People", icon: <Building2 />, color: "text-indigo-600", bg: "bg-indigo-50", desc: "Core HR, attendance, leave, employee directory, and payroll management.", price: "Included in plan" },
  { key: "projects", name: "Projects", icon: <Briefcase />, color: "text-teal-600", bg: "bg-teal-50", desc: "Kanban boards, timesheets, milestones, and resource planning.", price: "₹499 / user / month" },
  { key: "officeMail", name: "Mail", icon: <Mail />, color: "text-blue-600", bg: "bg-blue-50", desc: "Internal email and communication suite with 50GB storage.", price: "₹299 / user / month" },
  { key: "calendar", name: "Calendar", icon: <Calendar />, color: "text-purple-600", bg: "bg-purple-50", desc: "Shared events, holidays, schedules and meeting rooms.", price: "Included in Mail" },
  { key: "tasks", name: "Tasks (ToDo)", icon: <CheckSquare />, color: "text-green-600", bg: "bg-green-50", desc: "Personal and team task management with dependencies.", price: "Free" },
  { key: "notes", name: "Notes", icon: <FileText />, color: "text-amber-600", bg: "bg-amber-50", desc: "Rich text collaborative note taking and wikis.", price: "Free" },
  { key: "cliqChat", name: "Team Chat", icon: <MessageSquare />, color: "text-blue-400", bg: "bg-blue-50", desc: "Real-time instant messaging, channels, and video calls.", price: "₹399 / user / month" },
  { key: "analytics", name: "Analytics Center", icon: <BarChart3 />, color: "text-orange-600", bg: "bg-orange-50", desc: "Advanced operational reporting and AI insights.", price: "₹999 / user / month" },
  { key: "bookmarks", name: "Bookmarks", icon: <Bookmark />, color: "text-rose-600", bg: "bg-rose-50", desc: "Shared company resource links and knowledge base.", price: "Free" },
];

export default function MarketplaceApp() {
  const { companyData } = useWorkspace();
  const [installing, setInstalling] = useState<string | null>(null);

  const handleInstall = (appKey: string) => {
    // Simulated install process for Phase 2 UI
    setInstalling(appKey);
    setTimeout(() => {
      alert(`Installation request for ${appKey} sent to Super Admin for billing approval.`);
      setInstalling(null);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-8 border-b border-slate-200 bg-white shadow-sm z-10">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Enterprise App Store</h1>
            <p className="text-sm font-medium text-slate-500 mt-1">Discover, install, and manage applications for your workspace.</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-md">
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="relative z-10 max-w-xl">
              <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">Phase 2 Preview</span>
              <h2 className="text-3xl font-black mt-4 mb-2 tracking-tight">Build your Enterprise OS</h2>
              <p className="text-indigo-100 font-medium">Install only the modules your company needs. Your team will instantly see the new apps in their launcher based on their assigned roles.</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-4">Available Modules</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {APP_CATALOG.map(app => {
                const isInstalled = companyData?.apps?.[app.key]?.enabled || false;
                const isProcessing = installing === app.key;

                return (
                  <div key={app.key} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col relative overflow-hidden">
                    {isInstalled && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 text-emerald-600 rotate-45 translate-x-8 -translate-y-8 flex items-end justify-center pb-2 font-bold text-[10px] shadow-sm uppercase tracking-widest">Installed</div>}
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-2xl ${app.bg} ${app.color} flex items-center justify-center shrink-0 border border-slate-100`}>
                        {app.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">{app.name}</h4>
                        <p className="text-[11px] font-bold text-slate-400">{app.price}</p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6 flex-1">
                      {app.desc}
                    </p>

                    <button 
                      onClick={() => !isInstalled && handleInstall(app.key)}
                      disabled={isInstalled || isProcessing}
                      className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm
                        ${isInstalled 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                          : 'bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200'
                        }`}
                    >
                      {isProcessing ? (
                        <>Processing...</>
                      ) : isInstalled ? (
                        <><Check size={16} /> Installed & Ready</>
                      ) : (
                        <><Plus size={16} /> Install App</>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
