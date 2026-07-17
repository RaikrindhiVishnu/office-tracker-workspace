import React, { useState } from "react";
import { CheckSquare, Calendar, FileText, UserPlus, Send, MessageSquare, CheckCircle2 } from "lucide-react";

export default function CreateUtility() {
  const [toast, setToast] = useState<string | null>(null);

  const actions = [
    { id: 1, label: "New Task", icon: CheckSquare, color: "text-emerald-600", bg: "bg-emerald-100" },
    { id: 2, label: "Schedule Event", icon: Calendar, color: "text-purple-600", bg: "bg-purple-100" },
    { id: 3, label: "Create Doc", icon: FileText, color: "text-blue-600", bg: "bg-blue-100" },
    { id: 4, label: "Add Contact", icon: UserPlus, color: "text-orange-600", bg: "bg-orange-100" },
    { id: 5, label: "Send Email", icon: Send, color: "text-indigo-600", bg: "bg-indigo-100" },
    { id: 6, label: "New Channel", icon: MessageSquare, color: "text-rose-600", bg: "bg-rose-100" },
  ];

  const handleCreate = (label: string) => {
    setToast(`${label} created successfully!`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300 relative">
      
      {toast && (
        <div className="absolute top-0 left-0 right-0 p-3 bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-xl animate-in slide-in-from-top-2 fade-in z-50">
          <CheckCircle2 size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      <div className="text-center pb-4 border-b border-slate-100">
        <h3 className="text-lg font-black text-slate-900 mb-1">What would you like to create?</h3>
        <p className="text-sm text-slate-500">Quickly add new items to your workspace.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map(action => {
          const Icon = action.icon;
          return (
            <button 
              key={action.id} 
              onClick={() => handleCreate(action.label)}
              className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 hover:shadow-md hover:-translate-y-1 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${action.bg} ${action.color}`}>
                <Icon size={24} />
              </div>
              <span className="text-xs font-bold text-slate-700 group-hover:text-indigo-600 transition">{action.label}</span>
            </button>
          )
        })}
      </div>

      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Recent Templates</h4>
        <div className="space-y-2">
          <button className="w-full text-left p-2 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition">
            📄 Weekly Meeting Agenda
          </button>
          <button className="w-full text-left p-2 text-sm font-medium text-slate-700 hover:bg-slate-200 rounded-lg transition">
            📊 Monthly Sales Report
          </button>
        </div>
      </div>

    </div>
  );
}
