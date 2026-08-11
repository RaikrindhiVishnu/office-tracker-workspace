"use client";

import React, { useState } from "react";
import { Building2, Save, CheckCircle2, Globe, Clock, UploadCloud } from "lucide-react";

export default function CompanySettings() {
  const [companyName, setCompanyName] = useState("Acme Corp");
  const [domain, setDomain] = useState("acme.com");
  const [defaultTimezone, setDefaultTimezone] = useState("UTC");
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    // Simulate API call to update company document in Firestore
    setTimeout(() => {
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <Building2 className="text-indigo-600" />
        Workspace & Company Settings
      </h2>
      <p className="text-slate-500 font-medium mb-8">
        These settings affect all users within your workspace. Only Workspace Admins can modify these values.
      </p>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Branding & Identity */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
            Branding & Identity
          </h3>
          
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col items-center justify-center text-indigo-600 cursor-pointer hover:bg-indigo-100 transition-colors">
              <UploadCloud size={24} className="mb-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Logo</span>
            </div>
            <div>
              <p className="font-bold text-slate-800">Company Logo</p>
              <p className="text-sm text-slate-500 font-medium max-w-sm mt-1 mb-3">
                Upload a square logo. This will be displayed in the sidebar for all your employees.
              </p>
              <button type="button" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors bg-indigo-50 px-4 py-2 rounded-lg">
                Upload Image
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Company Name</label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Primary Domain</label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Configuration */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2 mt-8">
            Global Configuration
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Default Workspace Timezone</label>
              <div className="relative">
                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select
                  value={defaultTimezone}
                  onChange={(e) => setDefaultTimezone(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium appearance-none"
                >
                  <option value="UTC">UTC (Universal Coordinated Time)</option>
                  <option value="EST">EST (Eastern Standard Time)</option>
                  <option value="PST">PST (Pacific Standard Time)</option>
                  <option value="IST">IST (Indian Standard Time)</option>
                  <option value="GMT">GMT (Greenwich Mean Time)</option>
                </select>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">
                New users will default to this timezone unless they override it in their personal profile.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex items-center justify-end gap-4 border-t border-slate-100">
          {status === "saved" && (
            <span className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <CheckCircle2 size={16} /> Workspace Settings Saved
            </span>
          )}
          <button
            type="submit"
            disabled={status === "saving"}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
          >
            <Save size={18} />
            {status === "saving" ? "Saving..." : "Save Workspace"}
          </button>
        </div>
      </form>
    </div>
  );
}
