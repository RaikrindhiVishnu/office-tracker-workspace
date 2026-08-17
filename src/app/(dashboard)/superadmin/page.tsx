"use client";

import { useState, useEffect } from "react";
import { collection, query, onSnapshot, orderBy, updateDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { 
  Building2, Users, DollarSign, Activity, Search, X, Shield, 
  Settings, Bell, Key, Trash2, ArrowLeft,
  Mail, Calendar, CheckSquare, FileText, Bookmark, MessageSquare, Briefcase, BarChart3, LogOut, LayoutGrid, CreditCard, Store, BrainCircuit, ActivitySquare, Grid3X3, Star
} from "lucide-react";
import CommandCenter from "@/components/superadmin/CommandCenter";
import PlatformHealth from "@/components/superadmin/PlatformHealth";
import CompanyManagement from "@/components/superadmin/CompanyManagement";
import AppStoreAnalytics from "@/components/superadmin/AppStoreAnalytics";
import BillingCenter from "@/components/superadmin/BillingCenter";
import SecurityCenter from "@/components/superadmin/SecurityCenter";
import PlatformAnalytics from "@/components/superadmin/PlatformAnalytics";
import AIControlCenter from "@/components/superadmin/AIControlCenter";
import PlatformSettings from "@/components/superadmin/PlatformSettings";
import AppLauncher from "@/components/superadmin/AppLauncher";
import InvitationsManager from "@/components/superadmin/InvitationsManager";
import AppraisalReviewCenter from "@/components/superadmin/AppraisalReviewCenter";

// ── Types ─────────────────────────────────────────────────────────────────────
interface AppConfig { enabled: boolean; }
interface PlanData {
  id: string; name: string; billing: string; status: string;
  seats: number; trialEndsAt: any; subscriptionEndsAt: any;
}
interface WorkspaceData {
  status: string; maintenanceMode: boolean; allowLogin: boolean;
}
interface Company {
  id: string;
  companyName: string;
  ownerId: string;
  createdAt: any;
  plan?: PlanData;
  workspace?: WorkspaceData;
  apps?: Record<string, AppConfig>;
}

export default function SuperAdminPage() {
  const { isSuperAdmin, loading, logout, userData } = useAuth();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAppLauncher, setShowAppLauncher] = useState(false);

  // Fetch Companies globally for the entire OS
  useEffect(() => {
    if (!isSuperAdmin) return;
    const q = query(collection(db, "companies"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setCompanies(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Company)));
    });
    return () => unsub();
  }, [isSuperAdmin]);

  if (loading) {
    return <div className="h-screen w-full flex items-center justify-center bg-slate-50"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }
  if (!isSuperAdmin) return null;

  const mrr = companies.reduce((acc, c) => acc + (c.plan?.id === "professional" ? 149*20 : c.plan?.id === "business" ? 299*50 : 0), 0);

  return (
    <div className="h-screen w-full flex bg-slate-50 overflow-hidden font-sans text-slate-900">
      
      {/* ── Fixed Sidebar ── */}
      <aside className="w-[280px] h-full bg-white border-r border-slate-200 flex flex-col shadow-sm z-20">
        
        <div className="h-16 flex items-center px-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-indigo-200 shadow-lg">OT</div>
            <span className="font-black text-lg tracking-tight text-slate-900">OfficeTracker <span className="text-indigo-600">OS</span></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 [&::-webkit-scrollbar]:hidden">
          
          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-3">Command Center</h4>
            <div className="space-y-1">
              <SidebarItem icon={<LayoutGrid size={18} />} label="Dashboard" id="dashboard" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Building2 size={18} />} label="Companies" id="companies" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Mail size={18} />} label="Invitations" id="invitations" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Star size={18} />} label="Appraisals" id="appraisals" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Store size={18} />} label="App Store" id="appstore" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<CreditCard size={18} />} label="Billing & Plans" id="billing" active={activeTab} set={setActiveTab} />
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-3">Infrastructure</h4>
            <div className="space-y-1">
              <SidebarItem icon={<ActivitySquare size={18} />} label="Platform Health" id="health" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Shield size={18} />} label="Security Center" id="security" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<BarChart3 size={18} />} label="Analytics" id="analytics" active={activeTab} set={setActiveTab} />
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-3">Automation & AI</h4>
            <div className="space-y-1">
              <SidebarItem icon={<BrainCircuit size={18} />} label="AI Control Center" id="ai" active={activeTab} set={setActiveTab} />
              <SidebarItem icon={<Settings size={18} />} label="Platform Settings" id="settings" active={activeTab} set={setActiveTab} />
            </div>
          </div>

        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-colors text-sm font-bold">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content Area ── */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-slate-50">
        
        {/* Sticky Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex-1 flex items-center">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search companies, users, or settings... (Cmd+K)" className="w-full h-9 pl-10 pr-4 bg-slate-100 border-transparent rounded-lg text-sm font-medium focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all placeholder-slate-400" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-black text-emerald-600 uppercase tracking-widest hidden md:block">All Systems Operational</span>
            </div>
            
            {/* App Launcher */}
            <div className="relative">
              <button 
                onClick={() => { setShowAppLauncher(true); setShowNotifications(false); setShowProfile(false); }}
                className="relative text-slate-400 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-indigo-50"
              >
                <Grid3X3 size={20} />
              </button>
              
              <AppLauncher isOpen={showAppLauncher} onClose={() => setShowAppLauncher(false)} />
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                className="relative text-slate-400 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-indigo-50"
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 animate-in fade-in slide-in-from-top-4 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="font-bold text-slate-900">Notifications</h3>
                    <button onClick={() => alert("This action is not available in the demo.")} className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Mark all read</button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                          <Bell size={14} className="text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-800 font-medium">New workspace created: <span className="font-bold">Acme Corp</span></p>
                          <p className="text-xs text-slate-400 mt-1">{i * 5} mins ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-slate-100 bg-slate-50/50 hover:bg-slate-100 cursor-pointer text-xs font-bold text-slate-600 transition-colors">
                    View All Notifications
                  </div>
                </div>
              )}
            </div>

            <div className="h-6 w-px bg-slate-200"></div>
            
            {/* Profile Menu */}
            <div className="relative">
              <div 
                className="flex items-center gap-3 cursor-pointer group p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              >
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{userData?.name || "Super Admin"}</div>
                  <div className="text-[11px] font-bold text-indigo-500 tracking-wide uppercase">Platform Owner</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md transition-transform group-hover:scale-105">SA</div>
              </div>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 animate-in fade-in slide-in-from-top-4 overflow-hidden p-2">
                  <div className="p-3 mb-2 border-b border-slate-100">
                    <p className="text-sm font-bold text-slate-900">{userData?.name || "Super Admin"}</p>
                    <p className="text-xs text-slate-500">{userData?.email || "admin@officetracker.com"}</p>
                  </div>
                  <button onClick={() => alert("This action is not available in the demo.")} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                    <Settings size={16} /> Account Settings
                  </button>
                  <button onClick={() => alert("This action is not available in the demo.")} className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                    <Shield size={16} /> Security & 2FA
                  </button>
                  <div className="h-px bg-slate-100 my-2"></div>
                  <button 
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Scrollable Canvas */}
        <main className="flex-1 relative z-10 overflow-y-auto flex flex-col p-8">
          {activeTab === "dashboard" && <CommandCenter companies={companies} mrr={mrr} />}
          {activeTab === "companies" && <CompanyManagement companies={companies} />}
          {activeTab === "invitations" && <InvitationsManager companies={companies} />}
          {activeTab === "appraisals" && <AppraisalReviewCenter />}
          {activeTab === "appstore" && <AppStoreAnalytics companies={companies} />}
          {activeTab === "billing" && <BillingCenter companies={companies} mrr={mrr} />}
          {activeTab === "health" && <PlatformHealth />}
          {activeTab === "security" && <SecurityCenter />}
          {activeTab === "analytics" && <PlatformAnalytics />}
          {activeTab === "ai" && <AIControlCenter />}
          {activeTab === "settings" && <PlatformSettings />}
        </main>

      </main>
    </div>
  );
}

// ── Shared UI ─────────────────────────────────────────────────────────────────
function SidebarItem({ icon, label, id, active, set }: any) {
  const isActive = active === id;
  return (
    <button 
      onClick={() => set(id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
        isActive 
          ? "bg-indigo-50 text-indigo-600" 
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
      }`}
    >
      <span className={isActive ? "text-indigo-600" : "text-slate-400"}>{icon}</span>
      {label}
    </button>
  );
}