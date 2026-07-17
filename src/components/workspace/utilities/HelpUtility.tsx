import React, { useState } from "react";
import { Search, Book, MessageCircle, ExternalLink } from "lucide-react";

export default function HelpUtility() {
  const [search, setSearch] = useState("");
  const allArticles = [
    "How to configure payroll settings",
    "Setting up custom email domains",
    "Managing user roles and permissions"
  ];
  
  const articles = allArticles.filter(a => a.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search help articles..."
          className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        />
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Suggested Articles</h4>
        {articles.length === 0 ? (
          <p className="text-xs text-slate-500">No articles found.</p>
        ) : (
          articles.map((article, i) => (
            <button key={i} className="w-full text-left p-3 text-sm font-semibold text-slate-700 bg-white border border-slate-100 rounded-xl hover:border-indigo-200 hover:text-indigo-600 transition shadow-sm flex items-center justify-between group">
              {article}
              <ExternalLink size={14} className="text-slate-300 group-hover:text-indigo-400" />
            </button>
          ))
        )}
      </div>

      <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
        <button className="flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition group">
          <Book size={24} className="text-slate-400 group-hover:text-indigo-500 mb-2 transition" />
          <span className="text-xs font-bold text-slate-700">Documentation</span>
        </button>
        <button className="flex flex-col items-center justify-center p-4 bg-indigo-50 border border-indigo-100 rounded-xl hover:bg-indigo-100 transition group">
          <MessageCircle size={24} className="text-indigo-500 group-hover:scale-110 mb-2 transition-transform" />
          <span className="text-xs font-bold text-indigo-700">Live Chat</span>
        </button>
      </div>

    </div>
  );
}
