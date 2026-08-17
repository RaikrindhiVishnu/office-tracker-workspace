"use client";

import React from "react";
import { Settings, Server, Globe, Shield, Bell, Save } from "lucide-react";

export default function PlatformSettings() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Platform Settings</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">Configure global OS parameters, integrations, and environment variables.</p>
        </div>
        <button onClick={() => alert("This action is not available in the demo.")} className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-sm hover:bg-indigo-700 transition-colors">
          <Save size={18} /> Save Global Config
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Settings Navigation */}
        <div className="space-y-2">
          {[
            { id: 'general', label: 'General Configuration', icon: Settings, active: true },
            { id: 'infrastructure', label: 'Infrastructure & DB', icon: Server, active: false },
            { id: 'localization', label: 'Global Localization', icon: Globe, active: false },
            { id: 'security', label: 'Security & Auth', icon: Shield, active: false },
            { id: 'notifications', label: 'System Notifications', icon: Bell, active: false },
          ].map((item) => (
            <button onClick={() => alert("This action is not available in the demo.")} key={item.id} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${item.active ? 'bg-white shadow-sm border border-slate-200 text-indigo-600' : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'}`}>
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6">General Configuration</h3>
          
          <div className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Platform Name</label>
              <input type="text" defaultValue="OfficeTracker OS" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Support Email Address</label>
              <input type="email" defaultValue="support@officetracker.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" />
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4">Maintenance Mode</h4>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50">
                <div>
                  <div className="font-bold text-slate-800 text-sm">Enable Global Maintenance Mode</div>
                  <div className="text-xs text-slate-500 font-medium mt-1">Prevents all non-Super Admin users from logging into the platform.</div>
                </div>
                <button onClick={() => alert("This action is not available in the demo.")} className="relative inline-flex h-6 w-11 items-center rounded-full bg-slate-200 transition-colors focus:outline-none">
                  <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4">Public Signups</h4>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50">
                <div>
                  <div className="font-bold text-slate-800 text-sm">Allow Self-Serve Registration</div>
                  <div className="text-xs text-slate-500 font-medium mt-1">If disabled, new tenants can only be created manually by a Super Admin.</div>
                </div>
                <button onClick={() => alert("This action is not available in the demo.")} className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 transition-colors focus:outline-none">
                  <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
