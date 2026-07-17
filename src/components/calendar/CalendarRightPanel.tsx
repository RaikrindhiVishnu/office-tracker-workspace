import React from 'react';
import { Clock, CheckCircle2, Gift, Users, Plus, FileCheck } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';

export default function CalendarRightPanel() {
  const { setActiveModule } = useWorkspace();

  return (
    <div className="w-72 bg-slate-50 border-l border-gray-200 flex flex-col h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <div className="p-5">
        
        {/* Quick Action */}
        <button 
          onClick={() => setActiveModule('new-event')}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg shadow-sm transition font-medium text-sm mb-6"
        >
          <Plus className="w-4 h-4" /> Quick Create Event
        </button>

        {/* Today's Agenda */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Today's Agenda</h3>
          <div className="space-y-3">
            <div className="flex gap-3 items-start p-3 bg-white border border-gray-100 rounded-lg shadow-sm border-l-4 border-l-blue-500">
              <div className="text-xs font-semibold text-gray-500 w-10 pt-0.5">09:30</div>
              <div>
                <div className="text-sm font-semibold text-gray-800">Team Standup</div>
                <div className="text-[11px] text-gray-500 flex items-center gap-1 mt-1">
                  <Users className="w-3 h-3" /> Zoom
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 items-start p-3 bg-white border border-gray-100 rounded-lg shadow-sm border-l-4 border-l-green-500">
              <div className="text-xs font-semibold text-gray-500 w-10 pt-0.5">11:00</div>
              <div>
                <div className="text-sm font-semibold text-gray-800">Client Call</div>
                <div className="text-[11px] text-gray-500 flex items-center gap-1 mt-1">
                  <Users className="w-3 h-3" /> Google Meet
                </div>
              </div>
            </div>

            <div className="flex gap-3 items-start p-3 bg-white border border-gray-100 rounded-lg shadow-sm border-l-4 border-l-orange-500">
              <div className="text-xs font-semibold text-gray-500 w-10 pt-0.5">14:00</div>
              <div>
                <div className="text-sm font-semibold text-gray-800">Project Review</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Due */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center justify-between">
            Tasks Due <span className="bg-red-100 text-red-600 px-1.5 py-0.5 rounded text-[10px]">2</span>
          </h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md cursor-pointer transition">
              <CheckCircle2 className="w-4 h-4 text-gray-400" />
              <span className="text-[13px] text-gray-700 font-medium">Submit Q3 Report</span>
            </div>
            <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-md cursor-pointer transition">
              <CheckCircle2 className="w-4 h-4 text-gray-400" />
              <span className="text-[13px] text-gray-700 font-medium">Review PR #1042</span>
            </div>
          </div>
        </div>

        {/* Birthdays */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5 text-pink-500" /> Birthdays Today
          </h3>
          <div className="flex items-center gap-3 bg-white p-3 border border-gray-100 rounded-lg shadow-sm">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-400 to-orange-400 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              H
            </div>
            <div>
              <div className="text-[13px] font-bold text-gray-800">Harish</div>
              <button className="text-[11px] text-blue-600 hover:underline font-medium mt-0.5">Wish Happy Birthday</button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
