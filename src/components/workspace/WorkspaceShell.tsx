"use client";

import React from "react";
import GlobalAppRail from "./GlobalAppRail";
import ContextualSidebar from "./ContextualSidebar";
import WorkspaceHeader from "./WorkspaceHeader";
import UtilityRail from "./UtilityRail";
import UtilityPanel from "./UtilityPanel";
import AppLauncherDrawer from "./AppLauncherDrawer";
import { useWorkspace } from "@/context/WorkspaceContext";
import MailApp from "./apps/MailApp";
import ContactsApp from "./apps/ContactsApp";
import NotesApp from "./apps/NotesApp";
import CalendarApp from "./apps/CalendarApp";
import TasksApp from "./apps/TasksApp";
import MarketplaceApp from "./apps/MarketplaceApp";
import BookmarksApp from "./apps/BookmarksApp";

import PlansApp from "./apps/PlansApp";

function DummyApp({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-slate-500 bg-slate-50">
      <div className="w-24 h-24 mb-6 opacity-20 bg-slate-300 rounded-2xl flex items-center justify-center">
        <svg className="w-10 h-10 text-slate-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
      <p className="text-sm">{desc}</p>
    </div>
  );
}

function UpgradePlanScreen() {
  const { setPlansModalOpen, isUpgradeModalOpen, setUpgradeModalOpen } = useWorkspace();

  if (!isUpgradeModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={() => setUpgradeModalOpen(false)}
      />

      <div className="relative bg-white rounded-3xl p-10 max-w-lg w-full text-center shadow-xl border border-slate-200 animate-in zoom-in-95 duration-300">
        <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-3">Module Locked</h2>
        <p className="text-slate-500 font-medium mb-8">
          Your organization's current plan does not include access to this Enterprise Module. 
          Please contact your administrator to upgrade your subscription.
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => setUpgradeModalOpen(false)}
            className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
          >
            Go Back
          </button>
          <button 
            onClick={() => {
              setUpgradeModalOpen(false);
              setPlansModalOpen(true);
            }}
            className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20"
          >
            View Upgrade Plans
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const { isAppLauncherOpen, setAppLauncherOpen, activeApp } = useWorkspace();

  return (
    <div className="h-screen w-full flex overflow-hidden bg-white font-sans text-slate-900">
      {/* 1. Far-left Global Application Rail */}
      <GlobalAppRail />

      {/* 2. Contextual Sidebar */}
      <ContextualSidebar />

      {/* Main Column */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Workspace Header */}
        <WorkspaceHeader />

        {/* 9-dot Launcher Overlay */}
        <AppLauncherDrawer />

        {/* Click outside launcher to close */}
        {isAppLauncherOpen && (
          <div
            className="absolute inset-0 z-40 bg-transparent"
            onClick={() => setAppLauncherOpen(false)}
          />
        )}

        {/* 3. Main Application Content */}
        <main className="flex-1 overflow-auto bg-slate-50 relative z-10 p-4">
          {activeApp === "home" ? children : null}
          {activeApp === "mail" ? <MailApp /> : null}
          {activeApp === "contacts" ? <ContactsApp /> : null}
          {activeApp === "notes" ? <NotesApp /> : null}
          {activeApp === "calendar" ? <CalendarApp /> : null}
          {activeApp === "tasks" ? <TasksApp /> : null}
          {activeApp === "marketplace" ? <MarketplaceApp /> : null}

          {/* Newly Added Missing Apps Placeholders */}
          {activeApp === "bookmarks" ? <BookmarksApp /> : null}
          {activeApp === "chat" ? <DummyApp title="Cliq Chat" desc="Real-time messaging and collaboration for your team." /> : null}
          {activeApp === "analytics" ? <DummyApp title="Analytics" desc="Insights and metrics to drive business decisions." /> : null}
          {(activeApp as string) === "admin-legacy" ? <DummyApp title="Admin Panel" desc="Configure workspace settings, users, and security policies." /> : null}
          {activeApp === "admin" ? <DummyApp title="Admin Portal" desc="System settings, payroll & approvals." /> : null}
          {(activeApp as string) === "employee" ? <DummyApp title="Employee Portal" desc="Attendance, leaves & updates." /> : null}
          {(activeApp as string) === "sales" ? <DummyApp title="Sales Analytics" desc="Lead pipeline & KPIs." /> : null}
          {(activeApp as string) === "operations" ? <DummyApp title="Operations Analytics" desc="Workflows, logistics & efficiency." /> : null}
          {(activeApp as string) === "finance" ? <DummyApp title="Financial Suite" desc="Billing & payroll reports." /> : null}
          {(activeApp as string) === "executive" ? <DummyApp title="Executive Desk" desc="Corporate metrics & reports." /> : null}
          {(activeApp as string) === "hr" ? <DummyApp title="HR Management" desc="Staff directory & new joiners." /> : null}
          {(activeApp as string) === "support" ? <DummyApp title="Support Portal" desc="Tickets & support SLA hub." /> : null}
        </main>

        {/* Global Modals */}
        <UpgradePlanScreen />
        <PlansApp />
      </div>

      {/* 4. Utility Panel Drawer (Slide out from right) */}
      <UtilityPanel />

      {/* 5. Far-right Utility Rail */}
      <UtilityRail />
    </div>
  );
}
