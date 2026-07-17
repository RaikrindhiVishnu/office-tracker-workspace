"use client";

import React from "react";
import { Search, Bell, Grid, Menu } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { useAuth } from "@/context/AuthContext";
import NavbarBreakStatus from "@/components/NavbarBreakStatus";

export default function WorkspaceHeader() {
  const { activeApp, activeModule, setAppLauncherOpen, isAppLauncherOpen, isSidebarCollapsed, setSidebarCollapsed } = useWorkspace();
  const { user } = useAuth();

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 shrink-0 z-40 relative">
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle or sidebar toggle */}
        <button 
          onClick={() => setSidebarCollapsed(!isSidebarCollapsed)}
          className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-[15px] font-bold text-slate-800 capitalize flex items-center gap-2">
          {activeApp === "home" ? activeModule.replace(/-/g, " ") : activeApp.replace(/-/g, " ")}
        </h1>
      </div>

      <div className="flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input 
            type="text" 
            placeholder={`Search ${activeApp === "home" ? "HRMS" : activeApp}...`}
            className="w-full h-8 pl-9 pr-3 bg-slate-100 border-none rounded-md text-sm focus:ring-1 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {user && <NavbarBreakStatus uid={user.uid} />}
        
        {/* Utility panel icons usually go here or in the UtilityRail. 
            We keep 9-dot launcher in header */}
        <button 
          onClick={() => setAppLauncherOpen(!isAppLauncherOpen)}
          className={`p-2 rounded-lg transition-colors ${isAppLauncherOpen ? "bg-slate-100 text-blue-600" : "text-slate-500 hover:bg-slate-100"}`}
        >
          <Grid className="w-5 h-5" />
        </button>

        <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-sm ml-2">
          {user?.email?.[0]?.toUpperCase() || "U"}
        </div>
      </div>
    </header>
  );
}
