"use client";

import React, { useState } from "react";
import { Bookmark, Search, Plus, ExternalLink, MoreVertical, Trash2, Edit } from "lucide-react";

interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  description: string;
}

const initialBookmarks: BookmarkItem[] = [
  { id: "1", title: "HR Portal", url: "/employee", category: "Internal", description: "Company HR and payroll system" },
  { id: "2", title: "Design System", url: "https://figma.com", category: "Design", description: "UI Component Library" },
  { id: "3", title: "GitHub Repo", url: "https://github.com", category: "Development", description: "Main application repository" },
  { id: "4", title: "Employee Handbook", url: "/docs", category: "Internal", description: "Company policies and guidelines" },
];

export default function BookmarksApp() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(initialBookmarks);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(bookmarks.map(b => b.category)))];

  const filteredBookmarks = bookmarks.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || b.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string) => {
    setBookmarks(bookmarks.filter(b => b.id !== id));
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-hidden font-sans">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6 shrink-0">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
              <Bookmark size={20} className="fill-current" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-800">Bookmarks</h1>
              <p className="text-sm text-slate-500 font-medium">Save and organize your favorite links across the enterprise.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition shadow-sm shadow-indigo-200">
            <Plus size={18} />
            Add Bookmark
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-bold transition ${
                  activeCategory === cat 
                    ? "bg-slate-800 text-white" 
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search bookmarks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBookmarks.map(bookmark => (
            <div key={bookmark.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xl hover:shadow-slate-200/50 hover:border-indigo-200 transition-all group flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-black uppercase tracking-wider">
                  {bookmark.category}
                </span>
                <div className="relative">
                  <button className="text-slate-400 hover:text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg mb-1">{bookmark.title}</h3>
              <p className="text-slate-500 text-sm font-medium line-clamp-2 mb-6 flex-1">
                {bookmark.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <a 
                  href={bookmark.url}
                  target={bookmark.url.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-indigo-600 font-bold text-sm hover:text-indigo-700"
                >
                  Open Link
                  <ExternalLink size={14} />
                </a>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md">
                    <Edit size={14} />
                  </button>
                  <button onClick={() => handleDelete(bookmark.id)} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredBookmarks.length === 0 && (
            <div className="col-span-full py-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                <Bookmark size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-700">No bookmarks found</h3>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your search or add a new bookmark.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
