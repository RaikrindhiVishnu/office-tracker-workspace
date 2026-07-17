import React, { useState } from "react";
import { Check, Plus, Clock } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function RemindersUtility() {
  const { reminders, setReminders } = useWorkspace();
  const [text, setText] = useState("");

  const handleAddReminder = () => {
    if (!text.trim()) return;
    const newReminder = {
      id: Date.now(),
      text,
      time: "Just now",
      overdue: false,
      checked: false
    };
    setReminders([newReminder, ...reminders]);
    setText("");
  };

  const toggleCheck = (id: number) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, checked: !r.checked } : r));
  };

  return (
    <div className="space-y-5 animate-in slide-in-from-right-4 duration-300">
      
      <div className="flex items-center gap-2 mb-2">
        <input 
          type="text" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddReminder()}
          placeholder="Add a new reminder..."
          className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
        <button onClick={handleAddReminder} className="p-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          <Plus size={16} />
        </button>
      </div>

      <div className="space-y-1">
        {reminders.map(reminder => (
          <div 
            key={reminder.id} 
            className={`flex gap-3 p-3 rounded-xl transition-all cursor-pointer border ${reminder.checked ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200'}`}
            onClick={() => toggleCheck(reminder.id)}
          >
            <div className={`shrink-0 w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 transition-colors
              ${reminder.checked ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 bg-white text-transparent'}
            `}>
              <Check size={14} />
            </div>
            
            <div className="flex-1">
              <p className={`text-sm font-semibold transition-colors ${reminder.checked ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                {reminder.text}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <Clock size={12} className={reminder.overdue && !reminder.checked ? 'text-rose-500' : 'text-slate-400'} />
                <span className={`text-xs font-medium ${reminder.overdue && !reminder.checked ? 'text-rose-600' : 'text-slate-500'}`}>
                  {reminder.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center pt-4 border-t border-slate-100">
        <button 
          onClick={() => setReminders(reminders.filter(r => !r.checked))}
          className="text-xs font-bold text-slate-400 hover:text-slate-700 transition"
        >
          Clear Completed
        </button>
      </div>
    </div>
  );
}
