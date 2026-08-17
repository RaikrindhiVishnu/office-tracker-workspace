"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, Users, Calendar, CheckSquare, FileText, Bookmark, 
  MessageSquare, BarChart3, Settings, LayoutGrid, X, Mail
} from "lucide-react";

export default function AppLauncher({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const apps = [
    { name: "Office Mail", icon: Mail, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Company Calendar", icon: Calendar, color: "text-purple-500", bg: "bg-purple-50" },
    { name: "Tasks (ToDo)", icon: CheckSquare, color: "text-emerald-500", bg: "bg-emerald-50" },
    { name: "Notes", icon: FileText, color: "text-amber-500", bg: "bg-amber-50" },
    { name: "Office Tracker", icon: Users, color: "text-indigo-500", bg: "bg-indigo-50" },
    { name: "Bookmarks", icon: Bookmark, color: "text-rose-500", bg: "bg-rose-50" },
    { name: "Cliq Chat", icon: MessageSquare, color: "text-sky-500", bg: "bg-sky-50" },
    { name: "Analytics", icon: BarChart3, color: "text-orange-500", bg: "bg-orange-50" },
    { name: "Admin Panel", icon: Settings, color: "text-slate-600", bg: "bg-slate-100" },
    { name: "Projects", icon: LayoutGrid, color: "text-teal-500", bg: "bg-teal-50" },
  ];

  const filteredApps = apps.filter(app => app.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 z-50 h-full w-[400px] bg-white shadow-2xl border-l border-slate-200 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-6 overflow-y-auto flex-1 font-sans">
          
          <div className="flex justify-between items-center mb-6">
            <div className="relative flex-1 mr-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Applications" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 bg-white border border-slate-200 rounded-full text-sm font-medium focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all placeholder-slate-400"
              />
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {!search && (
            <>
              <div className="mb-6">
                <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3">Featured App</h3>
                <div className="border border-slate-200 rounded-2xl p-4 flex items-start gap-4 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors cursor-pointer group">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 border border-indigo-100 group-hover:bg-white transition-colors">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Office Tracker</h4>
                    <p className="text-xs text-slate-500 font-medium mt-1">Enterprise HR, attendance & tasks.</p>
                    <button onClick={() => alert("This action is not available in the demo.")} className="text-xs font-bold text-indigo-600 mt-2 hover:text-indigo-700">Try it for free</button>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-5 hover:border-rose-200 transition-colors cursor-pointer group">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Productivity</span>
                  <h4 className="font-black text-slate-900 mt-1 text-base leading-tight group-hover:text-rose-700 transition-colors">
                    Bridge the gap from idea to action with Office Tasks
                  </h4>
                  <button onClick={() => alert("This action is not available in the demo.")} className="text-xs font-bold text-rose-600 mt-3 group-hover:text-rose-700">Learn how</button>
                </div>
              </div>
            </>
          )}

          <div>
            <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">
              {search ? 'Search Results' : 'All Apps'}
            </h3>
            
            {!search && (
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-3">Productivity & HR</h4>
            )}

            <div className="grid grid-cols-2 gap-x-2 gap-y-1">
              {filteredApps.map((app) => (
                <button onClick={() => alert("This action is not available in the demo.")} 
                  key={app.name}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${app.bg} ${app.color} group-hover:scale-110 transition-transform`}>
                    <app.icon size={16} />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900">{app.name}</span>
                </button>
              ))}
              
              {filteredApps.length === 0 && (
                <div className="col-span-2 py-8 text-center text-slate-400 text-sm font-medium">
                  No applications found matching "{search}"
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
