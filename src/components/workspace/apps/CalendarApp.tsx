"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { ChevronLeft, ChevronRight, Bell, PanelRight } from "lucide-react";
import { CalendarEvent } from "@/lib/calendar";
import EventFormModal from "@/components/calendar/EventFormModal";
import CalendarRightPanel from "@/components/calendar/CalendarRightPanel";

export default function CalendarApp() {
  const { activeModule, setActiveModule } = useWorkspace();
  const { userData } = useAuth();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [upcomingReminders, setUpcomingReminders] = useState<CalendarEvent[]>([]);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);

  // New Event Form State
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [duration, setDuration] = useState("1"); // hours
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!userData?.uid) return;
    const q = query(
      collection(db, "calendarEvents"),
      where("createdBy", "==", userData.uid)
    );
    
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() } as CalendarEvent));
      setEvents(fetched);
      setLoading(false);

      // Dummy client-side reminder logic for demo (checks if any event starts soon)
      const now = new Date();
      const upcoming = fetched.filter(e => {
        if (!e.startDate || !e.startTime || e.allDay) return false;
        const eventDate = new Date(`${e.startDate}T${e.startTime}`);
        const diffMins = (eventDate.getTime() - now.getTime()) / (1000 * 60);
        return diffMins > 0 && diffMins <= 30; // Within 30 mins
      });
      setUpcomingReminders(upcoming);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return unsub;
  }, [userData]);



  const handleDelete = async (id: string) => {
    if (confirm("Delete this event?")) {
      await deleteDoc(doc(db, "calendarEvents", id));
    }
  };

  const [currentDate, setCurrentDate] = useState(new Date());

  // Generate week days for the header based on currentDate
  const startOfWeek = new Date(currentDate);
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
  
  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return {
      dateObj: d,
      dayStr: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dateNum: d.getDate(),
      fullDateStr: d.toISOString().split('T')[0] // YYYY-MM-DD
    };
  });

  const hours = Array.from({ length: 12 }).map((_, i) => i + 8); // 8 AM to 7 PM

  const navigatePrevious = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const navigateNext = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const navigateToday = () => {
    setCurrentDate(new Date());
  };

  const colorClasses: Record<string, string> = {
    Blue: "bg-blue-500 hover:bg-blue-600",
    Green: "bg-green-500 hover:bg-green-600",
    Orange: "bg-orange-500 hover:bg-orange-600",
    Purple: "bg-purple-500 hover:bg-purple-600",
    Red: "bg-red-500 hover:bg-red-600",
  };

  const today = new Date();

  return (
    <div className="flex h-full bg-white relative overflow-hidden">
      {/* Real-time Reminder Toast Overlay (Demo) */}
      {upcomingReminders.length > 0 && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-2">
          {upcomingReminders.map(rem => (
            <div key={rem.id} className="bg-slate-900 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-5">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Bell className="w-4 h-4 text-blue-400 animate-pulse" />
              </div>
              <div>
                <div className="text-sm font-bold">{rem.title}</div>
                <div className="text-xs text-gray-300">Starts at {rem.startTime}</div>
              </div>
              <button className="ml-4 px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs font-medium transition">Join / View</button>
            </div>
          ))}
        </div>
      )}

      {/* Main Content (Grid) */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
          <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1.5 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50 transition">
            Today
          </button>
          <div className="flex items-center gap-2">
            <button onClick={navigatePrevious} className="p-1 hover:bg-gray-100 rounded transition"><ChevronLeft className="w-5 h-5" /></button>
            <button onClick={navigateNext} className="p-1 hover:bg-gray-100 rounded transition"><ChevronRight className="w-5 h-5" /></button>
          </div>
          <h2 className="text-lg font-medium text-gray-800 ml-2">
            {startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - 
            {new Date(startOfWeek.getTime() + 6*24*60*60*1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </h2>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
            className={`p-1.5 rounded transition ${isRightPanelOpen ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            title="Toggle Agenda Panel"
          >
            <PanelRight className="w-5 h-5" />
          </button>
          <select className="border border-gray-300 rounded px-3 py-1.5 text-sm font-medium bg-white focus:outline-none">
            <option>Week</option>
            <option>Month</option>
            <option>Day</option>
          </select>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto flex flex-col">
        {/* Days Header */}
        <div className="flex border-b border-gray-200 sticky top-0 bg-white z-10">
          <div className="w-16 shrink-0 border-r border-gray-200 flex flex-col items-center justify-center text-[10px] text-gray-500 bg-gray-50">
            <div>GMT</div>
            <div>+05:30</div>
          </div>
          {weekDays.map(day => (
            <div key={day.dateNum} className="flex-1 flex flex-col items-center justify-center py-3 border-r border-gray-200">
              <span className={`text-xl ${day.dateNum === today.getDate() ? 'text-blue-600 font-bold' : 'text-gray-700 font-medium'}`}>
                {day.dateNum}
              </span>
              <span className={`text-xs ${day.dateNum === today.getDate() ? 'text-blue-600 font-semibold' : 'text-gray-500 font-medium'}`}>
                {day.dayStr}
              </span>
            </div>
          ))}
        </div>

        {/* Time Slots */}
        <div className="flex-1 relative">
          {hours.map(hour => (
            <div key={hour} className="flex border-b border-gray-100 h-16 group">
              <div className="w-16 shrink-0 border-r border-gray-200 flex justify-center py-2 text-xs text-gray-500 font-medium bg-gray-50/50">
                {hour > 12 ? `${hour - 12}pm` : hour === 12 ? "12pm" : `${hour}am`}
              </div>
              {weekDays.map((day, dayIndex) => {
                // Find events for this specific slot
                const slotEvents = events.filter(e => {
                  if (e.startDate !== day.fullDateStr || e.allDay) return false;
                  if (!e.startTime) return false;
                  const eventHour = parseInt(e.startTime.split(':')[0]);
                  return eventHour === hour;
                });

                return (
                  <div key={dayIndex} className="flex-1 border-r border-gray-100 relative hover:bg-blue-50/30 transition">
                    {slotEvents.map(event => {
                      const bgColor = colorClasses[event.color || "Blue"] || colorClasses["Blue"];
                      // Quick approximation of height: 1 hr = 100%
                      // For a real calendar, calculate exact top and height based on startTime and duration.
                      // For this demo, let's assume all events are 1 hour if not specified.
                      return (
                        <div 
                          key={event.id}
                          onClick={() => handleDelete(event.id!)}
                          className={`absolute left-1 right-1 top-1 text-white text-[11px] p-1.5 rounded shadow-sm cursor-pointer overflow-hidden ${bgColor}`}
                          style={{ height: `calc(100% - 8px)`, zIndex: 5 }}
                          title={`${event.title} (${event.category})`}
                        >
                          <div className="font-bold truncate">{event.title}</div>
                          <div className="truncate opacity-90">{event.startTime} - {event.endTime}</div>
                        </div>
                      )
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      </div>

      {/* Right Panel */}
      {isRightPanelOpen && <CalendarRightPanel />}

      {/* New Event Overlay Modal */}
      {activeModule === "new-event" && (
        <EventFormModal 
          onClose={() => setActiveModule("week")}
          onSuccess={() => setActiveModule("week")}
          initialDate={today.toISOString().split('T')[0]}
        />
      )}
    </div>
  );
}
