"use client";

import React from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import {
  LayoutGrid, Users, FileCheck, Calendar, Clock, Folder, Receipt,
  Palmtree, User, HelpCircle, History, BarChart, Briefcase, MessageSquare,
  Inbox, Send, Archive, Trash2, AlertCircle, FileText, Settings, Plus,
  ListTodo, Clock3, CheckCircle, Tag, FileClock, Paperclip, AlertTriangle, File
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";

export default function ContextualSidebar() {
  const { activeApp, setActiveApp, activeModule, setActiveModule, isSidebarCollapsed, selectedCalendars, setSelectedCalendars } = useWorkspace();
  const { userData } = useAuth();
  
  const isLead = userData?.accountType === "LEAD" || userData?.role === "lead";

  const handleModuleClick = (moduleId: string) => {
    setActiveModule(moduleId);
  };

  const toggleCalendarSelection = (calendarName: string) => {
    if (selectedCalendars.includes(calendarName)) {
      setSelectedCalendars(selectedCalendars.filter(c => c !== calendarName));
    } else {
      setSelectedCalendars([...selectedCalendars, calendarName]);
    }
  };

  const renderHomeSidebar = () => {
    const items = [
      { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
      ...(isLead ? [{ id: "team", label: "Team Tasks", icon: Users }] : []),
      { id: "tasks", label: "My Tasks", icon: FileCheck },
      { id: "daily-sheet", label: "Daily Sheet", icon: Calendar },
      { id: "attendance", label: "Attendance", icon: Clock },
      { id: "projects", label: "Projects", icon: Folder },
      { id: "payslips", label: "Payslips", icon: Receipt },
      { id: "appraisals", label: "Appraisals", icon: BarChart },
      { id: "jobs", label: "Jobs", icon: Briefcase },
      { id: "policies", label: "Policies", icon: Folder },
      { id: "feedback", label: "Feedback", icon: MessageSquare },
      { id: "expenses", label: "Expenses", icon: Receipt },
      { id: "purchase-requests", label: "Purchase Requests", icon: Receipt },
      { id: "advance-salary", label: "Advance Salary", icon: Receipt },
      { id: "enhanced-leave", label: "Apply Leave", icon: Palmtree },
      { id: "regularization", label: "Regularization", icon: History },
      { id: "documents", label: "Documents", icon: Folder },
      { id: "profile", label: "Profile", icon: User },
      { id: "settings", label: "Settings", icon: Settings },
      { id: "help", label: "Help", icon: HelpCircle },
    ];

    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="px-3 py-4 space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleModuleClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 relative group ${isActive ? "bg-blue-600/10 text-blue-600 font-bold" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-500"}`} />
                <span className="text-[13px] tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMailSidebar = () => {
    const labels = [
      { id: "hr", label: "HR", color: "text-purple-400" },
      { id: "finance", label: "Finance", color: "text-green-400" },
      { id: "projects", label: "Projects", color: "text-blue-400" },
      { id: "management", label: "Management", color: "text-yellow-400" },
      { id: "personal", label: "Personal", color: "text-pink-400" },
      { id: "important", label: "Important", color: "text-red-400" },
    ];

    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="p-4 space-y-6">
          <div className="space-y-2">
            <button
              onClick={() => handleModuleClick('compose')}
              className="w-full bg-[#1b62cc] text-white rounded py-2 flex items-center justify-center font-medium hover:bg-blue-600 transition shadow-sm text-sm"
            >
              New Mail
            </button>
            <button className="w-full text-[#1b62cc] text-sm hover:underline text-left px-2 py-1">
              Create a group
            </button>
          </div>

          <div>
            <div className="text-[11px] font-bold text-gray-400 mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>FOLDERS</span>
              <div className="flex gap-2">
                <Settings className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
                <Plus className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
              </div>
            </div>
            <div className="space-y-0.5">
              {[
                { id: "inbox", label: "Inbox", badge: "2" },
                { id: "drafts", label: "Drafts" },
                { id: "templates", label: "Templates" },
                { id: "snoozed", label: "Snoozed" },
                { id: "sent", label: "Sent" },
                { id: "spam", label: "Spam" },
                { id: "trash", label: "Trash" },
                { id: "archive", label: "Archive" },
                { id: "outbox", label: "Outbox" },
                { id: "newsletter", label: "Newsletter" },
                { id: "notification", label: "Notification" },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => handleModuleClick(f.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === f.id || (activeModule === "dashboard" && f.id === "inbox")
                      ? "bg-white/10 text-white font-medium"
                      : "text-gray-300 hover:bg-white/5"
                    }`}
                >
                  <span>{f.label}</span>
                  {f.badge && <span className="text-[10px] font-bold bg-white/10 px-1.5 rounded text-gray-300">{f.badge}</span>}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-gray-400 mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>LABELS</span>
              <Plus className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
            </div>
            <div className="space-y-0.5">
              {labels.map(label => (
                <button
                  key={label.id}
                  className="w-full flex items-center px-2 py-1.5 rounded-md text-[13px] text-gray-300 hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-3">
                    <Tag className={`w-4 h-4 ${label.color}`} />
                    <span>{label.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-gray-400 mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>VIEWS</span>
            </div>
            <div className="space-y-0.5">
              {[
                { id: "unread", label: "Unread", badge: "2" },
                { id: "all-messages", label: "All messages" },
                { id: "flagged", label: "Flagged" },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => handleModuleClick(f.id)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === f.id ? "bg-white/10 text-white font-medium" : "text-gray-300 hover:bg-white/5"
                    }`}
                >
                  <span>{f.label}</span>
                  {f.badge && <span className="text-[10px] font-bold bg-white/10 px-1.5 rounded text-gray-300">{f.badge}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCalendarSidebar = () => {
    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="p-4 space-y-6">
          <button onClick={() => handleModuleClick('new-event')} className="w-full bg-blue-600 text-white rounded-lg py-2.5 flex items-center justify-center gap-2 font-medium hover:bg-blue-700 transition shadow-sm">
            <Plus className="w-4 h-4" /> New Event
          </button>

          <div>
            <div className="text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>My Calendars</span>
              <Plus className="w-3.5 h-3.5 cursor-pointer hover:text-slate-600" />
            </div>
            <div className="space-y-0.5">
              {[
                "My Calendar", "Team Calendar", "Company Calendar", "Holidays",
                "Birthdays", "Meetings", "Leaves", "Tasks", "Deadlines", "Interviews"
              ].map(c => (
                <label key={c} className="w-full flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-slate-100 cursor-pointer transition">
                  <input
                    type="checkbox"
                    checked={selectedCalendars?.includes(c) || false}
                    onChange={() => toggleCalendarSelection(c)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5 cursor-pointer"
                  />
                  <span className="text-[13px] text-slate-600 font-medium">{c}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider">Quick Actions</div>
            <div className="space-y-0.5">
              {[
                { id: "quick-add", label: "Quick Add", icon: Plus },
                { id: "upcoming", label: "Upcoming Events", icon: Calendar },
                { id: "today", label: "Today's Schedule", icon: Clock },
                { id: "reminders", label: "Reminders", icon: AlertCircle },
                { id: "recent", label: "Recently Created", icon: History },
              ].map(v => {
                const Icon = v.icon;
                const isActive = activeModule === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => handleModuleClick(v.id)}
                    className={`w-full flex items-center gap-3 px-2 py-2 rounded-md text-[13px] transition ${isActive ? "bg-blue-100 text-blue-700 font-medium" : "text-slate-600 hover:bg-slate-100"
                      }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                    <span>{v.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider">Views</div>
            <div className="space-y-0.5">
              {["Day", "Week", "Month", "Agenda"].map(v => (
                <button
                  key={v}
                  onClick={() => handleModuleClick(v.toLowerCase())}
                  className={`w-full text-left px-2 py-2 rounded-md text-[13px] transition ${activeModule === v.toLowerCase() || (activeModule === "calendar" && v === "Week")
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-slate-600 hover:bg-slate-100"
                    }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTasksSidebar = () => {
    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="p-4 space-y-4">
          <button onClick={() => handleModuleClick('new-task')} className="w-full bg-blue-600 text-white rounded-lg py-2.5 flex items-center justify-center gap-2 font-medium hover:bg-blue-700 transition">
            <Plus className="w-4 h-4" /> New Task
          </button>

          <div>
            <div className="text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider">My Tasks</div>
            <div className="space-y-0.5">
              {["Today", "Upcoming", "Assigned to Me", "Created by Me", "Overdue", "Completed"].map(t => (
                <button key={t} onClick={() => handleModuleClick(t.toLowerCase().replace(/ /g, "-"))} className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === t.toLowerCase().replace(/ /g, "-") ? "bg-slate-200/50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div 
              onClick={() => handleModuleClick('projects')}
              className="text-xs font-bold text-slate-400 mb-2 px-2 uppercase tracking-wider flex justify-between cursor-pointer hover:text-slate-600 transition"
            >
              <span>Projects</span>
              <Plus className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContactsSidebar = () => {
    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="p-4 space-y-6">
          <button onClick={() => handleModuleClick('new-contact')} className="w-full bg-[#1b62cc] text-white rounded py-2 flex items-center justify-center font-medium hover:bg-blue-600 transition shadow-sm text-sm">
            New Contact
          </button>

          <div>
            <div className="text-[11px] font-bold text-[#1b62cc] mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>PERSONAL</span>
            </div>
            <div className="space-y-0.5">
              {["My Contacts", "Archived", "Inactive"].map(v => (
                <button key={v} onClick={() => handleModuleClick(v.toLowerCase().replace(/ /g, "-"))} className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === v.toLowerCase().replace(/ /g, "-") ? "bg-slate-200/50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[#1b62cc] mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>ORGANIZATION</span>
            </div>
            <div className="space-y-0.5">
              {["Org Contacts"].map(v => (
                <button key={v} onClick={() => handleModuleClick(v.toLowerCase().replace(/ /g, "-"))} className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === v.toLowerCase().replace(/ /g, "-") ? "bg-slate-200/50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderNotesSidebar = () => {
    return (
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="p-4 space-y-6">
          <button onClick={() => handleModuleClick('new-note')} className="w-full bg-[#1b62cc] text-white rounded py-2 flex items-center justify-center font-medium hover:bg-blue-600 transition shadow-sm text-sm">
            New Note
          </button>

          <div>
            <div className="text-[11px] font-bold text-[#1b62cc] mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>VIEWS</span>
            </div>
            <div className="space-y-0.5">
              {["Created by Me", "Favorites", "Shared with me", "My Personal Notes"].map(v => (
                <button key={v} onClick={() => handleModuleClick(v.toLowerCase().replace(/ /g, "-"))} className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === v.toLowerCase().replace(/ /g, "-") ? "bg-slate-200/50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold text-[#1b62cc] mb-2 px-2 uppercase tracking-wider flex justify-between">
              <span>NOTEBOOK</span>
            </div>
            <div className="space-y-0.5">
              {["All Notes", "All Boards", "Shared with me", "Tags", "Notebooks"].map(v => (
                <button key={v} onClick={() => handleModuleClick(v.toLowerCase().replace(/ /g, "-"))} className={`w-full text-left px-2 py-1.5 rounded-md text-[13px] transition ${activeModule === v.toLowerCase().replace(/ /g, "-") ? "bg-slate-200/50 text-slate-900 font-medium" : "text-slate-600 hover:bg-slate-100"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isSidebarCollapsed) return null;

  const { isDarkMode } = useWorkspace();
  const isMail = activeApp === "mail";

  return (
    <div className={`w-56 flex flex-col h-full shrink-0 ${isMail && !isDarkMode ? "bg-[#212b36] text-gray-200 border-none" : "bg-slate-50 border-r border-slate-200"}`}>
      <div className={`h-14 flex items-center px-4 font-bold capitalize ${isMail && !isDarkMode ? "text-white text-lg tracking-wide" : "text-slate-800 border-b border-slate-200"}`}>
        {activeApp === "home" ? "Office Tracker" : activeApp.replace("-", " ")}
      </div>

      {activeApp === "home" && renderHomeSidebar()}
      {activeApp === "mail" && renderMailSidebar()}
      {activeApp === "calendar" && renderCalendarSidebar()}
      {activeApp === "tasks" && renderTasksSidebar()}
      {activeApp === "contacts" && renderContactsSidebar()}
      {activeApp === "notes" && renderNotesSidebar()}
      {(["bookmarks", "web-apps", "chat", "analytics", "admin", "projects", "admin-portal", "employee-portal", "sales-analytics", "operations-analytics", "financial-suite", "executive-desk", "hr-management", "support-portal"].includes(activeApp)) && (
        <div className="p-4 text-sm text-slate-500 text-center mt-10">
          Module content for {activeApp.replace("-", " ")} will appear here.
        </div>
      )}
    </div>
  );
}
