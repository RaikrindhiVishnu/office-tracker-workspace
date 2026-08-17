"use client";

import React from "react";
import { Shield, ShieldAlert, Key, UserX, AlertTriangle, Fingerprint, Activity, Clock, Server } from "lucide-react";

export default function SecurityCenter() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Security Center</h2>
        <p className="text-slate-500 text-sm mt-1 font-medium">Monitor authentication, threat intelligence, and audit logs.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Failed Logins (24h)</div>
            <div className="text-2xl font-black text-slate-900">142</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center"><AlertTriangle size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Blocked Users</div>
            <div className="text-2xl font-black text-slate-900">14</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center"><UserX size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Active Sessions</div>
            <div className="text-2xl font-black text-slate-900">1,204</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Activity size={24}/></div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">API Abuse Attempts</div>
            <div className="text-2xl font-black text-slate-900">3</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Server size={24}/></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Audit Logs */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2"><Fingerprint className="text-slate-400" /> Platform Audit Log</h3>
            <button onClick={() => alert("This action is not available in the demo.")} className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { action: "Admin Privileges Granted", user: "john.doe@acme.com", time: "10 mins ago", color: "text-amber-500", bg: "bg-amber-50", icon: Key },
              { action: "Multiple Failed Logins", user: "unknown (IP: 192.168.1.1)", time: "1 hour ago", color: "text-rose-500", bg: "bg-rose-50", icon: ShieldAlert },
              { action: "Workspace Suspended", user: "System Automation", time: "2 hours ago", color: "text-purple-500", bg: "bg-purple-50", icon: Shield },
              { action: "Password Policy Updated", user: "Super Admin", time: "5 hours ago", color: "text-blue-500", bg: "bg-blue-50", icon: Key },
            ].map((log, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${log.bg} ${log.color}`}>
                  <log.icon size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{log.action}</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{log.user}</p>
                </div>
                <div className="ml-auto text-xs font-bold text-slate-400 flex items-center gap-1">
                  <Clock size={12}/> {log.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Security Policies */}
        <div className="bg-slate-900 rounded-3xl shadow-xl p-8 text-white relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <h3 className="text-xl font-black mb-8 flex items-center gap-2"><Shield className="text-indigo-400" /> Global Policies</h3>
          
          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
              <div>
                <h4 className="font-bold">Require 2FA for all Super Admins</h4>
                <p className="text-sm text-slate-400 mt-1">Enforce two-factor authentication.</p>
              </div>
              <button onClick={() => alert("This action is not available in the demo.")} className="w-12 h-6 bg-indigo-500 rounded-full relative"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span></button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
              <div>
                <h4 className="font-bold">Password Complexity Enforcement</h4>
                <p className="text-sm text-slate-400 mt-1">Require 12 chars, symbols, and numbers.</p>
              </div>
              <button onClick={() => alert("This action is not available in the demo.")} className="w-12 h-6 bg-indigo-500 rounded-full relative"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span></button>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-md">
              <div>
                <h4 className="font-bold">Block Suspicious IPs Automatically</h4>
                <p className="text-sm text-slate-400 mt-1">Uses AI threat intelligence database.</p>
              </div>
              <button onClick={() => alert("This action is not available in the demo.")} className="w-12 h-6 bg-slate-700 rounded-full relative"><span className="absolute left-1 top-1 w-4 h-4 bg-slate-400 rounded-full"></span></button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
