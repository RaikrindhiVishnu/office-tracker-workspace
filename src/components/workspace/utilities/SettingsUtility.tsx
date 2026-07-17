import React, { useState } from "react";
import { User, Bell, Moon, Volume2, Shield, ChevronRight } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function SettingsUtility() {
  const { isDarkMode, setIsDarkMode } = useWorkspace();
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  const Toggle = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={`w-10 h-5 rounded-full p-0.5 transition-colors ${checked ? 'bg-indigo-500' : 'bg-slate-300'}`}
    >
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:bg-slate-100 transition cursor-pointer group">
        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
          VR
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition">Vishnu Raikrindhi</h4>
          <p className="text-xs text-slate-500">Super Admin</p>
        </div>
        <ChevronRight size={16} className="text-slate-400 group-hover:text-indigo-500 transition" />
      </div>

      <div className="space-y-1">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Preferences</h4>
        
        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <Moon size={16} className="text-slate-400" />
            <span className="font-medium">Dark Mode</span>
          </div>
          <Toggle checked={isDarkMode} onChange={() => setIsDarkMode(!isDarkMode)} />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <Bell size={16} className="text-slate-400" />
            <span className="font-medium">Notifications</span>
          </div>
          <Toggle checked={notifications} onChange={() => setNotifications(!notifications)} />
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <Volume2 size={16} className="text-slate-400" />
            <span className="font-medium">Sound Alerts</span>
          </div>
          <Toggle checked={sound} onChange={() => setSound(!sound)} />
        </div>
      </div>

      <div className="space-y-1 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Account</h4>
        
        <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition text-left text-sm text-slate-700 font-medium">
          <User size={16} className="text-slate-400" />
          Edit Profile
        </button>
        <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition text-left text-sm text-slate-700 font-medium">
          <Shield size={16} className="text-slate-400" />
          Privacy & Security
        </button>
      </div>
    </div>
  );
}
