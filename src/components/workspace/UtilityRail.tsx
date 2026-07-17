"use client";

import React from "react";
import { Settings, StickyNote, CalendarDays, FileBox, Bot, UserCheck, PlusCircle, Megaphone, Bell, Palette, MessageCircleQuestion } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function UtilityRail() {
  const { activeUtility, setActiveUtility, announcements, reminders } = useWorkspace();

  const unreadAnnouncementsCount = announcements.filter(a => a.unread).length;
  const unreadRemindersCount = reminders.filter(r => !r.checked).length;

  const utilities = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "notes", label: "Quick Notes", icon: StickyNote },
    { id: "calendar", label: "Mini Calendar", icon: CalendarDays },
    { id: "files", label: "Files", icon: FileBox },
    { id: "ai", label: "AI Assistant", icon: Bot },
    { id: "attendance", label: "Quick Attendance", icon: UserCheck },
    { id: "create", label: "Create New", icon: PlusCircle },
    { id: "announcements", label: "Announcements", icon: Megaphone, badge: unreadAnnouncementsCount > 0 },
    { id: "reminders", label: "Reminders", icon: Bell, badgeCount: unreadRemindersCount > 0 ? unreadRemindersCount : undefined },
    { id: "theme", label: "Theme", icon: Palette },
    { id: "help", label: "Chat / Help", icon: MessageCircleQuestion },
  ];

  const handleUtilityClick = (id: string) => {
    setActiveUtility(activeUtility === id ? null : id);
  };

  return (
    <div className="w-12 bg-white border-l border-slate-200 flex flex-col items-center py-4 space-y-3 h-full shrink-0 z-40">
      {utilities.map((util) => {
        const Icon = util.icon;
        const isActive = activeUtility === util.id;
        return (
          <button
            key={util.id}
            onClick={() => handleUtilityClick(util.id)}
            className={`relative p-2 rounded-lg transition group ${
              isActive ? "bg-blue-50 text-blue-600" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            }`}
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
            
            {util.badge && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white" />
            )}
            
            {util.badgeCount && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                {util.badgeCount}
              </span>
            )}
            
            {/* Tooltip */}
            <span className="absolute right-12 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl transition-opacity">
              {util.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
