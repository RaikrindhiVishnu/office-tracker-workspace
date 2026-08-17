"use client";

import React, { useState } from "react";
import { 
  Building2, Search, Filter, MoreVertical, ShieldAlert, Activity, CheckCircle2, 
  XCircle, Cloud, ArrowDownToLine, Users, Play, Clock, Zap, Trash2
} from "lucide-react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

import TenantDetailView from "./TenantDetailView";

export default function CompanyManagement({ companies }: { companies: any[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCompany, setSelectedCompany] = useState<any>(null);

  const filteredCompanies = companies.filter(c => {
    const matchSearch = (c.companyName || c.name || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === "all" || (c.plan?.status || c.status || "active") === statusFilter;
    return matchSearch && matchStatus;
  });

  if (selectedCompany) {
    // Find the latest company data from the props array to ensure toggles stay in sync
    const liveCompanyData = companies.find(c => c.id === selectedCompany.id) || selectedCompany;
    return <TenantDetailView company={liveCompanyData} onBack={() => setSelectedCompany(null)} />;
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this company? This action cannot be undone and deletes the company record.")) {
      try {
        await deleteDoc(doc(db, "companies", id));
        // Note: Real-time listener in superadmin page will automatically update the list.
      } catch (err) {
        console.error("Failed to delete company:", err);
        alert("Failed to delete company.");
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12 relative">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Company Management</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">Manage tenants, subscriptions, and platform access.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search companies..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none w-64 shadow-sm"
            />
          </div>
          
          <select 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 appearance-none pr-8 relative"
            style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="trialing">In Trial</option>
            <option value="suspended">Suspended</option>
            <option value="cancelled">Cancelled</option>
          </select>
          
          <button onClick={() => alert("This action is not available in the demo.")} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-xl text-sm font-bold shadow-sm hover:bg-indigo-100 transition-colors">
            <ArrowDownToLine size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Building2 size={20}/></div>
          <div><div className="text-2xl font-black text-slate-800">{companies.length}</div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Tenants</div></div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Zap size={20}/></div>
          <div><div className="text-2xl font-black text-slate-800">{companies.filter(c => c.plan?.status === 'active').length}</div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Now</div></div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Clock size={20}/></div>
          <div><div className="text-2xl font-black text-slate-800">{companies.filter(c => c.plan?.status === 'trialing').length}</div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">In Trial</div></div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center"><ShieldAlert size={20}/></div>
          <div><div className="text-2xl font-black text-slate-800">{companies.filter(c => c.plan?.status === 'suspended').length}</div><div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">At Risk / Suspended</div></div>
        </div>
      </div>

      {/* Rich Data Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-extrabold">
                <th className="p-4 pl-6">Company</th>
                <th className="p-4">Plan & Revenue</th>
                <th className="p-4">Users</th>
                <th className="p-4">Health Score</th>
                <th className="p-4">Apps Installed</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCompanies.map(company => {
                const name = company.companyName || company.name || "Unknown";
                const initial = name.charAt(0).toUpperCase();
                const planName = company.plan?.name || "Free";
                const status = (company.plan?.status || company.status || "active").toLowerCase();
                const numApps = company.apps ? Object.values(company.apps).filter((a: any) => a.enabled).length : 0;
                const employees = company.plan?.seats || 10;
                
                // Simulated metrics for demo
                const revenue = planName === 'Enterprise' ? 14900 : planName === 'Business' ? 8900 : planName === 'Professional' ? 2900 : 0;
                const healthScore = status === 'active' ? 92 : status === 'trialing' ? 78 : 45;
                const healthColor = healthScore > 85 ? 'text-emerald-500' : healthScore > 60 ? 'text-amber-500' : 'text-rose-500';

                return (
                  <tr 
                    key={company.id} 
                    onClick={() => setSelectedCompany(company)}
                    className="hover:bg-indigo-50/50 transition-colors group cursor-pointer"
                  >
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-100 border border-slate-200 flex items-center justify-center text-indigo-700 font-black text-lg shadow-sm">
                          {initial}
                        </div>
                        <div>
                          <div className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{name}</div>
                          <div className="text-xs text-slate-400 font-bold mt-0.5">ID: {company.id.substring(0,8)}...</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{planName}</div>
                      <div className="text-xs font-bold text-slate-400 mt-0.5">₹{revenue.toLocaleString()}/mo</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1.5 font-bold text-slate-700">
                        <Users size={14} className="text-slate-400" /> {employees} / {employees + 5}
                      </div>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(employees / (employees+5)) * 100}%` }}></div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`flex items-center gap-2 font-black ${healthColor}`}>
                        <Activity size={16} /> {healthScore}/100
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 mt-0.5">Excellent usage</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs border border-purple-100 group-hover:bg-purple-100 transition-colors">
                          {numApps}
                        </div>
                        <div className="text-xs text-slate-500 font-medium leading-tight">Modules<br/>Active</div>
                      </div>
                    </td>
                    <td className="p-4">
                      {status === 'active' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider border border-emerald-100"><CheckCircle2 size={12}/> Active</span>}
                      {status === 'trialing' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider border border-blue-100"><Play size={12}/> 14 Days Left</span>}
                      {status === 'suspended' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-[10px] font-black uppercase tracking-wider border border-rose-100"><ShieldAlert size={12}/> Suspended</span>}
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedCompany(company); }}
                          className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
                        >
                          <MoreVertical size={16} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDelete(company.id); }}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-100 rounded-lg transition-colors"
                          title="Delete Company"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              
              {filteredCompanies.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400 font-medium">
                    <Building2 size={48} className="mx-auto mb-4 opacity-20" />
                    No companies found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="text-xs font-bold text-slate-500">Showing 1 to {filteredCompanies.length} of {filteredCompanies.length} entries</div>
          <div className="flex items-center gap-1">
            <button onClick={() => alert("This action is not available in the demo.")} className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 text-xs font-bold" disabled>Prev</button>
            <button onClick={() => alert("This action is not available in the demo.")} className="px-3 py-1.5 rounded-lg border border-indigo-600 bg-indigo-600 text-white text-xs font-bold">1</button>
            <button onClick={() => alert("This action is not available in the demo.")} className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs font-bold">Next</button>
          </div>
        </div>
      </div>

    </div>
  );
}
