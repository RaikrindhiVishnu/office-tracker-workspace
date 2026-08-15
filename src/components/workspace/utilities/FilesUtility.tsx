import React, { useState } from "react";
import { FileText, Image as ImageIcon, FileSpreadsheet, Search, MoreHorizontal } from "lucide-react";

export default function FilesUtility() {
  const [search, setSearch] = useState("");
  const allFiles = [
    { id: 1, name: "Q3_Financial_Report.pdf", size: "2.4 MB", date: "10 mins ago", type: "pdf", icon: FileText, color: "text-rose-500", bg: "bg-rose-100" },
    { id: 2, title: "Marketing_Assets_v2.png", size: "12 MB", date: "2 hrs ago", type: "image", icon: ImageIcon, color: "text-indigo-500", bg: "bg-indigo-100" },
    { id: 3, name: "Employee_Roster_Jul2026.xlsx", size: "450 KB", date: "Yesterday", type: "sheet", icon: FileSpreadsheet, color: "text-emerald-500", bg: "bg-emerald-100" },
    { id: 4, name: "Onboarding_Guide.pdf", size: "1.2 MB", date: "Yesterday", type: "pdf", icon: FileText, color: "text-rose-500", bg: "bg-rose-100" },
  ];

  const recentFiles = allFiles.filter(f => 
    ((f.name || f.title) ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files..."
          className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        />
      </div>

      <div className="flex justify-between items-center px-1">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recent Files</h4>
        <button className="text-xs text-indigo-500 font-semibold hover:text-indigo-700">Open Drive</button>
      </div>

      <div className="space-y-2">
        {recentFiles.map(file => {
          const Icon = file.icon;
          return (
            <div key={file.id} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:border-slate-300 hover:shadow-sm transition cursor-pointer group">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${file.bg} ${file.color}`}>
                <Icon size={18} />
              </div>
              <div className="flex-1 overflow-hidden">
                <h5 className="text-sm font-semibold text-slate-800 truncate group-hover:text-indigo-600 transition">
                  {file.name || file.title}
                </h5>
                <p className="text-xs text-slate-500 flex gap-2">
                  <span>{file.size}</span>
                  <span>•</span>
                  <span>{file.date}</span>
                </p>
              </div>
              <button className="text-slate-300 hover:text-slate-600 p-1 rounded-md opacity-0 group-hover:opacity-100 transition">
                <MoreHorizontal size={16} />
              </button>
            </div>
          )
        })}
      </div>
      
      <label className="w-full py-3 bg-indigo-50 text-indigo-600 font-bold text-sm rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100 border-dashed cursor-pointer flex items-center justify-center">
        + Upload New File
        <input type="file" className="hidden" />
      </label>
    </div>
  );
}
