"use client";

import React from "react";
import { Server, Activity, CheckCircle2, AlertTriangle, ShieldAlert, Cloud, Database, Mail, Zap, Lock, HardDrive, Cpu, Radio, GitBranch, Terminal, DollarSign, Users, Building2, Star, MessageSquare } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from "recharts";

const latencyData = Array.from({length: 20}, (_, i) => ({ time: i, val: 20 + Math.random() * 30 }));
const cpuData = Array.from({length: 20}, (_, i) => ({ time: i, val: 40 + Math.random() * 20 }));

function StatusCard({ name, status, latency, uptime, icon: Icon }: any) {
  const isHealthy = status === "healthy";
  const isWarning = status === "warning";
  
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between group">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isHealthy ? 'bg-emerald-50 text-emerald-600' : isWarning ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
          <Icon size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-800">{name}</h4>
          <div className="flex items-center gap-3 mt-1 text-xs font-bold">
            <span className={isHealthy ? "text-emerald-600" : isWarning ? "text-amber-600" : "text-rose-600"}>
              {status.toUpperCase()}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">{uptime} Uptime</span>
          </div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-black text-slate-800">{latency}</div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Latency</div>
      </div>
    </div>
  );
}

export default function PlatformHealth() {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      
      {/* ── Section 2: Platform Health ── */}
      <div>
        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2"><Activity className="text-blue-500" /> Infrastructure Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <StatusCard name="Authentication" status="healthy" latency="45ms" uptime="99.99%" icon={Lock} />
          <StatusCard name="Firestore DB" status="healthy" latency="120ms" uptime="99.95%" icon={Database} />
          <StatusCard name="Cloud Storage" status="warning" latency="450ms" uptime="99.90%" icon={HardDrive} />
          <StatusCard name="Cloud Functions" status="healthy" latency="230ms" uptime="99.99%" icon={Terminal} />
          <StatusCard name="Email Service" status="healthy" latency="80ms" uptime="100%" icon={Mail} />
          <StatusCard name="Payment Gateway" status="healthy" latency="150ms" uptime="100%" icon={Zap} />
          <StatusCard name="AI Services" status="warning" latency="1.2s" uptime="98.50%" icon={Cpu} />
          <StatusCard name="Background Jobs" status="healthy" latency="10ms" uptime="99.99%" icon={GitBranch} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ── Section 8: Infrastructure Charts ── */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2"><Radio className="text-emerald-400"/> Global API Latency</h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-slate-800 rounded-lg text-xs font-bold text-slate-300">1H</span>
                <span className="px-3 py-1 bg-indigo-600 rounded-lg text-xs font-bold text-white">24H</span>
                <span className="px-3 py-1 bg-slate-800 rounded-lg text-xs font-bold text-slate-300">7D</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={latencyData}>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="val" stroke="#10b981" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
            <h3 className="font-bold text-lg flex items-center gap-2 mb-6"><Cpu className="text-blue-400"/> Compute Load</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cpuData}>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── Section 3: Real-time Activity Feed ── */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm h-[800px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2"><Activity className="text-slate-400" /> Live Feed</h3>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-4 space-y-6 [&::-webkit-scrollbar]:hidden">
            {[
              { type: "payment", user: "Acme Corp", action: "paid invoice #INV-102", time: "Just now", icon: DollarSign, color: "text-emerald-600 bg-emerald-50" },
              { type: "alert", user: "System", action: "AI Token usage threshold reached", time: "2 mins ago", icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
              { type: "user", user: "Jane Doe", action: "joined workspace TechGy", time: "5 mins ago", icon: Users, color: "text-blue-600 bg-blue-50" },
              { type: "security", user: "Admin", action: "failed login attempt (IP: 192.168...)", time: "12 mins ago", icon: ShieldAlert, color: "text-rose-600 bg-rose-50" },
              { type: "company", user: "Globex Inc", action: "created a new workspace", time: "18 mins ago", icon: Building2, color: "text-indigo-600 bg-indigo-50" },
              { type: "app", user: "TechGy", action: "installed CRM Module", time: "25 mins ago", icon: Cloud, color: "text-purple-600 bg-purple-50" },
              { type: "payment", user: "Stark Ind", action: "upgraded to Enterprise Plan", time: "1 hour ago", icon: Star, color: "text-emerald-600 bg-emerald-50" },
              { type: "support", user: "Wayne Ent", action: "opened critical support ticket", time: "2 hours ago", icon: MessageSquare, color: "text-rose-600 bg-rose-50" },
            ].map((feed, i) => (
              <div key={i} className="flex gap-4 relative">
                {i !== 7 && <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-slate-100" />}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 border-2 border-white ${feed.color}`}>
                  <feed.icon size={16} />
                </div>
                <div>
                  <p className="text-sm text-slate-800 mt-1"><span className="font-bold">{feed.user}</span> {feed.action}</p>
                  <p className="text-xs text-slate-400 font-bold mt-1">{feed.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
