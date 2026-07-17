import React, { useState, useEffect } from "react";
import { Clock, MapPin, CheckCircle2 } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function AttendanceUtility() {
  const { isCheckedIn, setIsCheckedIn, checkInTime, setCheckInTime } = useWorkspace();
  const [elapsed, setElapsed] = useState("00:00");

  useEffect(() => {
    if (!isCheckedIn || !checkInTime) {
      setElapsed("00:00");
      return;
    }
    const interval = setInterval(() => {
      const diff = Date.now() - new Date(checkInTime).getTime();
      const hrs = Math.floor(diff / 3600000).toString().padStart(2, '0');
      const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
      setElapsed(`${hrs}:${mins}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [isCheckedIn, checkInTime]);

  const handleToggle = () => {
    if (!isCheckedIn) {
      setCheckInTime(new Date().toISOString());
    }
    setIsCheckedIn(!isCheckedIn);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      
      <div className="text-center">
        <h4 className="text-sm font-bold text-slate-500 mb-1">Today's Total Hours</h4>
        <div className="text-4xl font-black text-slate-900 tracking-tight">
          {isCheckedIn ? elapsed : "00:00"}
        </div>
      </div>

      <button 
        onClick={handleToggle}
        className={`w-full py-4 rounded-2xl font-black text-lg transition-all shadow-lg flex items-center justify-center gap-3
          ${isCheckedIn 
            ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-rose-500/25' 
            : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/25'
          }`}
      >
        <Clock size={24} />
        {isCheckedIn ? "Check Out" : "Check In Now"}
      </button>

      {isCheckedIn && (
        <div className="flex items-center gap-2 justify-center text-sm font-medium text-emerald-600 bg-emerald-50 p-2 rounded-lg border border-emerald-100 animate-in fade-in duration-300">
          <CheckCircle2 size={16} />
          Checked in at 09:00 AM
        </div>
      )}

      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">This Week's Log</h4>
        
        <div className="flex justify-between items-center text-sm p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="font-semibold text-slate-700">Today</div>
          <div className="text-slate-500 font-medium">{isCheckedIn ? "09:00 AM - Present" : "--:--"}</div>
        </div>
        <div className="flex justify-between items-center text-sm p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="font-semibold text-slate-700">Yesterday</div>
          <div className="text-slate-500 font-medium">09:12 AM - 05:45 PM</div>
        </div>
        <div className="flex justify-between items-center text-sm p-3 rounded-lg hover:bg-slate-50 transition">
          <div className="font-semibold text-slate-700">Wednesday</div>
          <div className="text-slate-500 font-medium">08:55 AM - 06:10 PM</div>
        </div>
      </div>

      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
        <MapPin size={18} className="text-slate-400 mt-0.5 shrink-0" />
        <div>
          <h5 className="text-sm font-bold text-slate-700">Remote Work Detected</h5>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Your IP address indicates you are working outside the office network. 
            Remote punches require manager approval.
          </p>
        </div>
      </div>
    </div>
  );
}
