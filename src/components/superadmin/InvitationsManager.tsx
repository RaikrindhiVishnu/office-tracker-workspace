"use client";

import React, { useState } from "react";
import { Mail, Plus, Search, Building2, UserCircle, Send, CheckCircle2, Clock } from "lucide-react";
import { createInvitation } from "@/lib/invitations";

export default function InvitationsManager({ companies }: { companies: any[] }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("employee");
  const [department, setDepartment] = useState("");
  const [companyId, setCompanyId] = useState(companies.length > 0 ? companies[0].id : "");
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !companyId) return;
    
    setStatus("loading");
    try {
      const invite = await createInvitation(email, role, department || "General", companyId);
      
      // Simulating a real email send for the demo
      console.log(`Invite link generated: http://localhost:3000/invite/${invite.token}`);
      
      setStatus("success");
      setMessage(`Invitation sent to ${email}`);
      
      // Reset form
      setEmail("");
      setRole("employee");
      setDepartment("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Failed to send invitation.");
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2 flex items-center gap-3">
            <Mail className="text-indigo-600" size={32} />
            Invitations & Onboarding
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Generate secure invite links for new employees to join their company workspace.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Plus className="text-indigo-600" /> Send New Invitation
          </h2>

          <form onSubmit={handleSendInvite} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Employee Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="employee@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-medium"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Target Workspace (Company)</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select
                    value={companyId}
                    onChange={(e) => setCompanyId(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-medium appearance-none"
                    required
                  >
                    {companies.map(c => (
                      <option key={c.id} value={c.id}>{c.companyName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Role / Access Level</label>
                <div className="relative">
                  <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-medium appearance-none"
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Company Admin</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Department</label>
                <input 
                  type="text" 
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. Engineering, Sales..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            {status === "success" && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-3 font-semibold">
                <CheckCircle2 size={20} />
                {message}
              </div>
            )}

            {status === "error" && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-3 font-semibold">
                <Clock size={20} />
                {message}
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button onClick={() => alert("This action is not available in the demo.")}
                type="submit"
                disabled={status === "loading" || companies.length === 0}
                className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Generating Invite..." : "Send Secure Invite"}
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
