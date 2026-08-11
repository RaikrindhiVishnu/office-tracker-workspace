"use client";

import React, { useState } from "react";
import { Bell, Mail, Smartphone, Save, CheckCircle2 } from "lucide-react";

export default function NotificationSettings() {
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  
  const [preferences, setPreferences] = useState({
    chat_mentions_email: true,
    chat_mentions_push: true,
    leave_updates_email: true,
    leave_updates_push: true,
    payroll_email: true,
    payroll_push: false,
    daily_digest_email: true,
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setStatus("saving");
    // Simulate API call
    setTimeout(() => {
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Notification Preferences</h2>
      <p className="text-slate-500 font-medium mb-8">Choose how you want to be notified about activity in your workspace.</p>

      <div className="space-y-6">
        
        {/* Chat & Collaboration */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
            <Bell size={16} className="text-indigo-600" /> Chat & Collaboration
          </h3>
          
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-bold text-slate-800">Mentions & Direct Messages</p>
              <p className="text-sm text-slate-500 font-medium">When someone @mentions you or sends a DM.</p>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <Mail size={18} className={preferences.chat_mentions_email ? "text-indigo-600" : "text-slate-400"} />
                <input 
                  type="checkbox" 
                  checked={preferences.chat_mentions_email}
                  onChange={() => handleToggle("chat_mentions_email")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <Smartphone size={18} className={preferences.chat_mentions_push ? "text-indigo-600" : "text-slate-400"} />
                <input 
                  type="checkbox" 
                  checked={preferences.chat_mentions_push}
                  onChange={() => handleToggle("chat_mentions_push")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>

        {/* HR & Admin */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 mt-8 flex items-center gap-2">
            <Bell size={16} className="text-indigo-600" /> HR & Administration
          </h3>
          
          <div className="flex items-center justify-between py-3 border-b border-slate-50">
            <div>
              <p className="font-bold text-slate-800">Leave & Attendance Updates</p>
              <p className="text-sm text-slate-500 font-medium">When your leave request is approved or rejected.</p>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={preferences.leave_updates_email}
                  onChange={() => handleToggle("leave_updates_email")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={preferences.leave_updates_push}
                  onChange={() => handleToggle("leave_updates_push")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between py-3">
            <div>
              <p className="font-bold text-slate-800">Payroll & Finance</p>
              <p className="text-sm text-slate-500 font-medium">When a new payslip is available or expense approved.</p>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={preferences.payroll_email}
                  onChange={() => handleToggle("payroll_email")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
              <label className="flex flex-col items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={preferences.payroll_push}
                  onChange={() => handleToggle("payroll_push")}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-600 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="pt-8 flex items-center justify-end gap-4">
          {status === "saved" && (
            <span className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <CheckCircle2 size={16} /> Saved Successfully
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={status === "saving"}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
          >
            <Save size={18} />
            {status === "saving" ? "Saving..." : "Save Preferences"}
          </button>
        </div>
      </div>
    </div>
  );
}
