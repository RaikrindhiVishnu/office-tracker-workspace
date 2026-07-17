import React from "react";
import { Megaphone, PartyPopper, AlertTriangle, Info } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function AnnouncementsUtility() {
  const { announcements, setAnnouncements } = useWorkspace();

  const handleMarkAllRead = () => {
    setAnnouncements(announcements.map(a => ({ ...a, unread: false })));
  };

  const icons = [Megaphone, PartyPopper, AlertTriangle];

  return (
    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-900">Company Board</h3>
        <button onClick={handleMarkAllRead} className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Mark all read</button>
      </div>

      <div className="space-y-3">
        {announcements.map((ann, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div key={ann.id} className={`p-4 rounded-xl border transition-all ${ann.unread ? 'bg-white border-indigo-200 shadow-sm' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex gap-3">
                <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-1 ${ann.bg} ${ann.color}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-sm font-bold ${ann.unread ? 'text-slate-900' : 'text-slate-700'}`}>
                      {ann.title}
                    </h4>
                    {ann.unread && <span className="shrink-0 w-2 h-2 rounded-full bg-indigo-500 mt-1.5" />}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {ann.content}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-3 font-semibold uppercase tracking-wider">
                    {ann.time}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex gap-3 mt-6">
        <Info size={20} className="text-blue-500 shrink-0" />
        <p className="text-xs text-blue-800 leading-relaxed font-medium">
          Only Super Admins and HR Managers can post company-wide announcements.
        </p>
      </div>
    </div>
  );
}
