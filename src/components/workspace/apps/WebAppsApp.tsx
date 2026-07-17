"use client";

import React from "react";
import { Plus, Globe } from "lucide-react";

export default function WebAppsApp() {
  return (
    <div className="flex-1 flex flex-col h-full bg-white relative">
      <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4 shrink-0 bg-white sticky top-0 z-20">
        <h2 className="text-lg font-semibold text-slate-800">Connected Web Apps</h2>
        <button className="h-8 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-md flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Connect App
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 flex flex-col">
        <div className="flex-1 border border-slate-200 rounded-lg flex items-center justify-center bg-slate-50 text-slate-400">
          <div className="text-center">
            <Globe className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p>No 3rd-party apps connected yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
