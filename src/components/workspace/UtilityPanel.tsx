"use client";

import React from "react";
import { X } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

// Import all utility panels
import SettingsUtility from "./utilities/SettingsUtility";
import NotesUtility from "./utilities/NotesUtility";
import CalendarUtility from "./utilities/CalendarUtility";
import FilesUtility from "./utilities/FilesUtility";
import AIUtility from "./utilities/AIUtility";
import AttendanceUtility from "./utilities/AttendanceUtility";
import CreateUtility from "./utilities/CreateUtility";
import AnnouncementsUtility from "./utilities/AnnouncementsUtility";
import RemindersUtility from "./utilities/RemindersUtility";
import ThemeUtility from "./utilities/ThemeUtility";
import HelpUtility from "./utilities/HelpUtility";

export default function UtilityPanel() {
  const { activeUtility, setActiveUtility } = useWorkspace();

  if (!activeUtility) return null;

  // Format header title (e.g., "quick-notes" -> "Quick Notes")
  const formattedTitle = activeUtility
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="w-[340px] bg-white border-l border-slate-200 flex flex-col h-full shrink-0 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.05)] z-30 transition-transform transform translate-x-0">
      <div className="h-14 flex items-center justify-between px-5 border-b border-slate-100 shrink-0">
        <h3 className="font-black text-slate-800 text-lg tracking-tight">{formattedTitle}</h3>
        <button 
          onClick={() => setActiveUtility(null)}
          className="p-1.5 bg-slate-50 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-5 scrollbar-thin scrollbar-thumb-slate-200">
        
        {activeUtility === "settings" && <SettingsUtility />}
        {activeUtility === "notes" && <NotesUtility />}
        {activeUtility === "calendar" && <CalendarUtility />}
        {activeUtility === "files" && <FilesUtility />}
        {activeUtility === "ai" && <AIUtility />}
        {activeUtility === "attendance" && <AttendanceUtility />}
        {activeUtility === "create" && <CreateUtility />}
        {activeUtility === "announcements" && <AnnouncementsUtility />}
        {activeUtility === "reminders" && <RemindersUtility />}
        {activeUtility === "theme" && <ThemeUtility />}
        {activeUtility === "help" && <HelpUtility />}

        {/* Fallback for undefined utilities */}
        {!["settings", "notes", "calendar", "files", "ai", "attendance", "create", "announcements", "reminders", "theme", "help"].includes(activeUtility) && (
          <p className="text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100">
            This utility panel is currently under construction.
          </p>
        )}
      </div>
    </div>
  );
}
