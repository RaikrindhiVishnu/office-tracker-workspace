import React, { useState } from "react";
import { User, Bell, Building2, Shield, Settings2 } from "lucide-react";
import ProfileSettings from "@/components/settings/ProfileSettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import CompanySettings from "@/components/settings/CompanySettings";
import { useAuth } from "@/context/AuthContext";

export default function SettingsView({ user }: any) {
  const [activeTab, setActiveTab] = useState("profile");
  const { isSuperAdmin, userData } = useAuth();
  
  const isCompanyAdmin = isSuperAdmin || userData?.role === "admin";

  return (
    <div className="flex-1 h-[calc(100vh-80px)] flex flex-col md:flex-row bg-slate-50 rounded-2xl overflow-hidden shadow-inner border border-slate-200">
      
      {/* Settings Navigation */}
      <div className="w-full md:w-64 bg-white border-r border-slate-200 shrink-0 h-full overflow-y-auto">
        <div className="p-6 pb-2">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Settings2 className="text-indigo-600" />
            Settings
          </h1>
        </div>
        
        <div className="p-4 space-y-1">
          <h3 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 mt-4">Personal</h3>
          
          <button 
            onClick={() => setActiveTab("profile")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === "profile" ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            <User size={18} className={activeTab === "profile" ? "text-indigo-600" : "text-slate-400"} />
            My Profile
          </button>
          
          <button 
            onClick={() => setActiveTab("notifications")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === "notifications" ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
          >
            <Bell size={18} className={activeTab === "notifications" ? "text-indigo-600" : "text-slate-400"} />
            Notifications
          </button>
          
          {isCompanyAdmin && (
            <>
              <h3 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 mt-8">Workspace</h3>
              <button 
                onClick={() => setActiveTab("company")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${activeTab === "company" ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}
              >
                <Building2 size={18} className={activeTab === "company" ? "text-indigo-600" : "text-slate-400"} />
                Company Settings
              </button>
            </>
          )}
        </div>
      </div>
      
      {/* Settings Content Area */}
      <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "notifications" && <NotificationSettings />}
          {activeTab === "company" && isCompanyAdmin && <CompanySettings />}
        </div>
      </div>
    </div>
  );
}
