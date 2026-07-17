import React, { useState } from "react";
import { Check } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function ThemeUtility() {
  const { activeTheme, setActiveTheme } = useWorkspace();
  
  const themes = [
    { id: "indigo", name: "Default (Indigo)", color: "bg-indigo-600" },
    { id: "blue", name: "Ocean Blue", color: "bg-blue-500" },
    { id: "emerald", name: "Emerald Green", color: "bg-emerald-500" },
    { id: "rose", name: "Rose Red", color: "bg-rose-500" },
    { id: "purple", name: "Amethyst Purple", color: "bg-purple-500" },
    { id: "slate", name: "Midnight Slate", color: "bg-slate-800" },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Accent Color</h4>
        <div className="grid grid-cols-3 gap-3">
          {themes.map(theme => (
            <button
              key={theme.id}
              onClick={() => setActiveTheme(theme.id)}
              className={`flex flex-col items-center gap-2 p-2 rounded-xl border-2 transition-all
                ${activeTheme === theme.id ? 'border-indigo-500 bg-indigo-50/50' : 'border-transparent hover:bg-slate-50'}
              `}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${theme.color} shadow-sm`}>
                {activeTheme === theme.id && <Check size={16} />}
              </div>
              <span className="text-[10px] font-bold text-slate-600 text-center">{theme.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Interface Density</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
            <input type="radio" name="density" defaultChecked className="text-indigo-600 focus:ring-indigo-500" />
            <div>
              <p className="text-sm font-bold text-slate-800">Comfortable</p>
              <p className="text-xs text-slate-500">More space between elements</p>
            </div>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
            <input type="radio" name="density" className="text-indigo-600 focus:ring-indigo-500" />
            <div>
              <p className="text-sm font-bold text-slate-800">Compact</p>
              <p className="text-xs text-slate-500">Fit more data on the screen</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
