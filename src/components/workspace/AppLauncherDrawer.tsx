"use client";

import React, { useState } from "react";
import { 
  Search, Users, Calendar, CheckSquare, FileText, Bookmark, 
  MessageSquare, BarChart3, Settings, LayoutGrid, X, Mail,
  Shield, TrendingUp, Briefcase, UserCheck, Headphones, CreditCard, Lock
} from "lucide-react";
import { useWorkspace, GlobalAppId } from "@/context/WorkspaceContext";
import { useRouter } from "next/navigation";

export default function AppLauncherDrawer() {
  const { isAppLauncherOpen, setAppLauncherOpen, setActiveApp, companyData, setUpgradeModalOpen } = useWorkspace();
  const [search, setSearch] = useState("");
  const router = useRouter();

  if (!isAppLauncherOpen) return null;

  const prodApps = [
    { name: "Office Mail", id: "mail", icon: Mail, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Company Calendar", id: "calendar", icon: Calendar, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "Tasks (ToDo)", id: "tasks", icon: CheckSquare, color: "text-emerald-500", bg: "bg-emerald-50" },
    { name: "Notes", id: "notes", icon: FileText, color: "text-amber-500", bg: "bg-amber-50" },
    { name: "Office Tracker", id: "home", icon: Users, color: "text-indigo-500", bg: "bg-indigo-50" },
    { name: "Bookmarks", id: "bookmarks", icon: Bookmark, color: "text-rose-500", bg: "bg-rose-50" },
    { name: "Cliq Chat", id: "chat", icon: MessageSquare, color: "text-sky-500", bg: "bg-sky-50" },
    { name: "Analytics", id: "analytics", icon: BarChart3, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "Admin Panel", id: "admin-legacy", icon: Settings, color: "text-slate-600", bg: "bg-slate-100" },
    { name: "Projects", id: "projects", icon: LayoutGrid, color: "text-teal-500", bg: "bg-teal-50" },
  ];

  const enterpriseApps = [
    { name: "Admin Portal", id: "admin", dbKey: "admin", icon: Shield, color: "text-rose-600", bg: "bg-rose-50" },
    { name: "Employee Portal", id: "employee", dbKey: "employee", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Sales Analytics", id: "sales", dbKey: "sales", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
    { name: "Operations Analytics", id: "operations", dbKey: "operations", icon: Settings, color: "text-slate-600", bg: "bg-slate-50" },
    { name: "Financial Suite", id: "finance", dbKey: "finance", icon: CreditCard, color: "text-amber-600", bg: "bg-amber-50" },
    { name: "Executive Desk", id: "executive", dbKey: "executive", icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-50" },
    { name: "HR Management", id: "hr", dbKey: "hr", icon: UserCheck, color: "text-pink-600", bg: "bg-pink-50" },
    { name: "Support Portal", id: "support", dbKey: "support", icon: Headphones, color: "text-cyan-600", bg: "bg-cyan-50" },
  ];

  const filteredProd = prodApps.filter(app => app.name.toLowerCase().includes(search.toLowerCase()));
  const filteredEnterprise = enterpriseApps.filter(app => app.name.toLowerCase().includes(search.toLowerCase()));

  const handleAppClick = (appId: string, isEnterprise: boolean = false, dbKey?: string) => {
    if (appId === "chat") {
      router.push("/meet");
      setAppLauncherOpen(false);
      return;
    }
    
    if (isEnterprise && dbKey) {
      const hasAccess = companyData?.apps?.[dbKey]?.enabled === true;
      if (!hasAccess) {
        setUpgradeModalOpen(true);
        setAppLauncherOpen(false);
        return;
      }
    }
    setActiveApp(appId as GlobalAppId);
    setAppLauncherOpen(false);
  };

  return (
    <div className="absolute right-0 top-0 h-screen w-[400px] bg-white shadow-2xl border-l border-slate-200 z-[100] flex flex-col animate-in slide-in-from-right-8 duration-300">
      <div className="p-6 overflow-y-auto flex-1 font-sans">
        
        <div className="flex justify-between items-center mb-6">
          <div className="relative flex-1 mr-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search Applications" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 pl-9 pr-4 bg-white border border-slate-200 rounded-full text-sm font-medium focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all placeholder-slate-400"
            />
          </div>
          <button onClick={() => setAppLauncherOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {!search && (
          <>
            <div className="mb-6">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3">Featured App</h3>
              <div 
                onClick={() => handleAppClick("home")}
                className="border border-slate-200 rounded-2xl p-4 flex items-start gap-4 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors cursor-pointer group"
              >
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100 group-hover:bg-white transition-colors">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Office Tracker</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1">Enterprise HR, attendance & tasks.</p>
                  <button className="text-xs font-bold text-indigo-600 mt-2 hover:text-indigo-700">Try it for free</button>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div 
                onClick={() => handleAppClick("tasks")}
                className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5 hover:border-rose-200 transition-colors cursor-pointer group"
              >
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Productivity</span>
                <h4 className="font-black text-slate-900 mt-1 text-base leading-tight group-hover:text-rose-700 transition-colors">
                  Bridge the gap from idea to action with Office Tasks
                </h4>
                <button className="text-xs font-bold text-rose-600 mt-3 group-hover:text-rose-700">Learn how</button>
              </div>
            </div>
          </>
        )}

        <div>
          <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">
            {search ? 'Search Results' : 'All Apps'}
          </h3>
          
          {(filteredProd.length > 0 || !search) && (
            <div className="mb-6">
              {!search && <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-3">Productivity & HR</h4>}
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {filteredProd.map((app) => (
                  <button 
                    key={app.name}
                    onClick={() => handleAppClick(app.id)}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${app.bg} ${app.color} group-hover:scale-110 transition-transform`}>
                      <app.icon size={16} />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">{app.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {(filteredEnterprise.length > 0 || !search) && (
            <div>
              {!search && <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-3 mt-6">Enterprise Modules</h4>}
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                {filteredEnterprise.map((app) => {
                  const hasAccess = companyData?.apps?.[app.dbKey]?.enabled === true;
                  return (
                    <button 
                      key={app.name}
                      onClick={() => handleAppClick(app.id, true, app.dbKey)}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group w-full"
                    >
                      <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${app.bg} ${app.color} group-hover:scale-110 transition-transform`}>
                        <app.icon size={16} />
                      </div>
                      <span className="flex-1 text-[13px] font-semibold text-slate-700 group-hover:text-slate-900 leading-tight">{app.name}</span>
                      
                      {!hasAccess && (
                        <div className="shrink-0 text-slate-300 group-hover:text-indigo-500 transition-colors mr-1">
                          <Lock size={12} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          {(filteredProd.length === 0 && filteredEnterprise.length === 0) && (
            <div className="py-8 text-center text-slate-400 text-sm font-medium">
              No applications found matching "{search}"
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
