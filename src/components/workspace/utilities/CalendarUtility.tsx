import React from "react";
import { ChevronLeft, ChevronRight, Video, Users } from "lucide-react";

export default function CalendarUtility() {
  const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  
  // Dummy calendar grid (simplistic for UI demo)
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-bold text-slate-800">July 2026</h4>
          <div className="flex gap-1">
            <button className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded transition"><ChevronLeft size={16} /></button>
            <button className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded transition"><ChevronRight size={16} /></button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map(d => (
            <div key={d} className="text-center text-[10px] font-bold text-slate-400">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {/* Offset for July */}
          <div className="aspect-square"></div>
          <div className="aspect-square"></div>
          {dates.map(date => {
            const isToday = date === 17;
            const hasEvent = [4, 12, 17, 24, 28].includes(date);
            return (
              <button 
                key={date}
                className={`relative aspect-square flex items-center justify-center text-xs rounded-full transition-all
                  ${isToday ? 'bg-indigo-600 text-white font-bold shadow-md' : 'text-slate-700 hover:bg-slate-100'}
                `}
              >
                {date}
                {hasEvent && !isToday && <span className="absolute bottom-1 w-1 h-1 bg-rose-500 rounded-full" />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Schedule</h4>
        
        <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl relative overflow-hidden group hover:shadow-sm transition">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l-xl"></div>
          <p className="text-xs font-bold text-indigo-600 mb-1">10:00 AM - 11:30 AM</p>
          <h5 className="text-sm font-bold text-slate-800 mb-2">Product Sync</h5>
          <div className="flex gap-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1"><Video size={12}/> Zoom</span>
            <span className="flex items-center gap-1"><Users size={12}/> 4</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl relative overflow-hidden group hover:shadow-sm transition">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-300 rounded-l-xl group-hover:bg-slate-400 transition"></div>
          <p className="text-xs font-bold text-slate-500 mb-1">2:00 PM - 3:00 PM</p>
          <h5 className="text-sm font-bold text-slate-700 mb-2">Design Review</h5>
          <div className="flex gap-2 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1"><Video size={12}/> Meet</span>
            <span className="flex items-center gap-1"><Users size={12}/> 2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
