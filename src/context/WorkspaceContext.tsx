"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type GlobalAppId = "home" | "mail" | "calendar" | "tasks" | "notes" | "contacts" | "bookmarks" | "web-apps" | "chat" | "analytics" | "admin" | "projects" | "admin-portal" | "employee-portal" | "sales-analytics" | "operations-analytics" | "financial-suite" | "executive-desk" | "hr-management" | "support-portal" | "marketplace" | "upgrade" | "plans";

export interface Note {
  id: number;
  title: string;
  snippet: string;
  date: string;
  color: string;
}

export interface Reminder {
  id: number;
  text: string;
  time: string;
  overdue: boolean;
  checked: boolean;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  time: string;
  icon: any;
  color: string;
  bg: string;
  unread: boolean;
}

export interface WorkspaceState {
  activeApp: GlobalAppId;
  activeModule: string;
  activeUtility: string | null;
  isAppLauncherOpen: boolean;
  isSidebarCollapsed: boolean;
  isPlansModalOpen: boolean;
  isUpgradeModalOpen: boolean;
  selectedCalendars: string[];
  companyData?: any;
  
  // Utility Panel Global States
  isDarkMode: boolean;
  activeTheme: string;
  notes: Note[];
  reminders: Reminder[];
  announcements: Announcement[];
  isCheckedIn: boolean;
  checkInTime: string | null;
}

interface WorkspaceContextValue extends WorkspaceState {
  setActiveApp: (app: GlobalAppId) => void;
  setActiveModule: (module: string) => void;
  setActiveUtility: (utility: string | null) => void;
  setAppLauncherOpen: (isOpen: boolean) => void;
  setSidebarCollapsed: (isCollapsed: boolean) => void;
  setPlansModalOpen: (isOpen: boolean) => void;
  setUpgradeModalOpen: (isOpen: boolean) => void;
  setSelectedCalendars: (calendars: string[]) => void;
  
  // Utility Panel Setters
  setIsDarkMode: (val: boolean) => void;
  setActiveTheme: (val: string) => void;
  setNotes: (notes: Note[]) => void;
  setReminders: (reminders: Reminder[]) => void;
  setAnnouncements: (announcements: Announcement[]) => void;
  setIsCheckedIn: (val: boolean) => void;
  setCheckInTime: (time: string | null) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export const DEFAULT_CALENDARS = [
  "My Calendar", "Team Calendar", "Company Calendar", "Holidays", 
  "Birthdays", "Meetings", "Leaves", "Tasks", "Deadlines", "Interviews"
];

import { useAuth } from "@/context/AuthContext";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { companyId } = useAuth();
  const [activeApp, setActiveApp] = useState<GlobalAppId>("mail"); // Default to mail
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [activeUtility, setActiveUtility] = useState<string | null>(null);

  // Initialize from localStorage after mount to avoid hydration mismatch
  useEffect(() => {
    const savedApp = localStorage.getItem("workspace_activeApp") as GlobalAppId;
    if (savedApp) {
      setActiveApp(savedApp);
    }
  }, []);
  const [isAppLauncherOpen, setAppLauncherOpen] = useState(false);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isPlansModalOpen, setPlansModalOpen] = useState(false);
  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [selectedCalendars, setSelectedCalendars] = useState<string[]>(DEFAULT_CALENDARS);
  const [companyData, setCompanyData] = useState<any>(null);

  // Utility Global States
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTheme, setActiveTheme] = useState("indigo");
  const [notes, setNotes] = useState<Note[]>([
    { id: 1, title: "Q3 Planning", snippet: "Discuss OKRs with the product team...", date: "2 hrs ago", color: "bg-amber-100 text-amber-800" },
    { id: 2, title: "Server Migration", snippet: "Need to update DNS records before Friday.", date: "Yesterday", color: "bg-blue-100 text-blue-800" },
    { id: 3, title: "Personal Tasks", snippet: "Call the bank, schedule dental appointment.", date: "Mon", color: "bg-emerald-100 text-emerald-800" },
  ]);
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: 1, text: "Submit monthly expense report", time: "Today, 5:00 PM", overdue: false, checked: false },
    { id: 2, text: "Review Q3 Marketing slides", time: "Tomorrow, 10:00 AM", overdue: false, checked: false },
    { id: 3, text: "Call John about the contract", time: "Yesterday", overdue: true, checked: false },
  ]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: 1,
      title: "Q3 Townhall Meeting",
      content: "Join us tomorrow at 10 AM EST for the quarterly company all-hands meeting. Link in calendar.",
      time: "2 hours ago",
      icon: null, // Will use string or simple mapping in component
      color: "text-indigo-600",
      bg: "bg-indigo-100",
      unread: true
    },
    {
      id: 2,
      title: "Welcome New Hires!",
      content: "Please welcome Sarah and John to the engineering team. Say hi on the #general channel.",
      time: "Yesterday",
      icon: null,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
      unread: false
    }
  ]);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);

  // Dark Mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Theme effect
  useEffect(() => {
    document.documentElement.className = document.documentElement.className.replace(/theme-\w+/g, '');
    document.documentElement.classList.add(`theme-${activeTheme}`);
  }, [activeTheme]);

  useEffect(() => {
    localStorage.setItem("workspace_activeApp", activeApp);
  }, [activeApp]);

  useEffect(() => {
    if (!companyId) return;
    const unsub = onSnapshot(doc(db, "companies", companyId), (doc) => {
      if (doc.exists()) {
        setCompanyData({ id: doc.id, ...doc.data() });
      }
    });
    return () => unsub();
  }, [companyId]);

  return (
    <WorkspaceContext.Provider
      value={{
        activeApp,
        activeModule,
        activeUtility,
        isAppLauncherOpen,
        isSidebarCollapsed,
        isPlansModalOpen,
        isUpgradeModalOpen,
        selectedCalendars,
        companyData, // Expose company data
        
        // Utility Global States
        isDarkMode,
        activeTheme,
        notes,
        reminders,
        announcements,
        isCheckedIn,
        checkInTime,

        setActiveApp,
        setActiveModule,
        setActiveUtility,
        setAppLauncherOpen,
        setSidebarCollapsed,
        setPlansModalOpen,
        setUpgradeModalOpen,
        setSelectedCalendars,
        
        // Utility Setters
        setIsDarkMode,
        setActiveTheme,
        setNotes,
        setReminders,
        setAnnouncements,
        setIsCheckedIn,
        setCheckInTime,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
