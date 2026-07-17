"use client";

import React from "react";
import { Mail, Calendar, CheckSquare, FileText, Users, Bookmark, Globe, LayoutDashboard } from "lucide-react";
import { useWorkspace, GlobalAppId } from "@/context/WorkspaceContext";

const apps = [
  { id: "mail", label: "Office Mail", icon: Mail },
  { id: "calendar", label: "Company Calendar", icon: Calendar },
  { id: "tasks", label: "My Tasks", icon: CheckSquare },
  { id: "notes", label: "Personal/Work Notes", icon: FileText },
  { id: "contacts", label: "Contacts", icon: Users },
  { id: "home", label: "HRMS (Core)", icon: LayoutDashboard },
  { id: "bookmarks", label: "Saved Items", icon: Bookmark },
  { id: "web-apps", label: "Connected Tools", icon: Globe },
];

export default function GlobalAppRail() {
  const { activeApp, setActiveApp, isDarkMode } = useWorkspace();

  return (
    <div className={`w-16 flex flex-col items-center py-4 space-y-4 h-full shrink-0 z-50 ${isDarkMode ? 'bg-slate-50' : 'bg-[#1A1C29]'}`}>
      {/* Brand Icon or Logo can go here */}
      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black mb-4 shadow-lg text-lg tracking-tighter">
        O1
      </div>

      <div className="flex-1 flex flex-col items-center space-y-2 w-full">
        {apps.map((app) => {
          const Icon = app.icon;
          const isActive = activeApp === app.id;
          return (
            <button
              key={app.id}
              onClick={() => setActiveApp(app.id as GlobalAppId)}
              title={app.label}
              className={`relative group w-12 h-12 rounded-xl flex flex-col items-center justify-center transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : isDarkMode
                    ? "text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              {/* Tooltip */}
              <span className="absolute left-14 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl transition-opacity">
                {app.label}
              </span>
              {/* Active Indicator Line */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-md" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
