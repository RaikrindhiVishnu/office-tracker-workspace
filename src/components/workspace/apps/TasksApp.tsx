"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { X, Search, CheckCircle2, Circle, MoreVertical, Filter, ArrowUpDown } from "lucide-react";

export default function TasksApp() {
  const { activeModule, setActiveModule } = useWorkspace();
  const { userData } = useAuth();
  
  const [tasks, setTasks] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // New Task State
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Fetch users for resolving names
    import("firebase/firestore").then(({ getDocs, collection }) => {
      getDocs(collection(db, "users")).then(snap => {
        setUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }).catch(console.error);
    });
  }, []);

  useEffect(() => {
    if (!userData?.uid) return;
    const q = query(
      collection(db, "workspace_tasks"),
      where("userId", "==", userData.uid)
    );
    
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setTasks(fetched);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return unsub;
  }, [userData]);

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid || !title) return;
    
    setIsSaving(true);
    try {
      await addDoc(collection(db, "workspace_tasks"), {
        userId: userData.uid,
        title,
        assignee: assignee || userData.displayName || "Me",
        dueDate: dueDate || null,
        status: "Open",
        createdAt: serverTimestamp()
      });
      setActiveModule("today"); 
      setTitle("");
      setAssignee("");
      setDueDate("");
    } catch (error) {
      console.error("Error saving task:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleTaskStatus = async (task: any) => {
    const newStatus = task.status === "Open" ? "Completed" : "Open";
    await updateDoc(doc(db, "workspace_tasks", task.id), { status: newStatus });
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this task?")) {
      await deleteDoc(doc(db, "workspace_tasks", id));
    }
  };

  const getDayString = (date: Date) => date.toISOString().split('T')[0];
  const todayStr = getDayString(new Date());
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = getDayString(tomorrow);
  
  const endOfWeek = new Date();
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  const isCompleted = (t: any) => t.status === "Completed";

  // Grouping
  const activeTasks = tasks.filter(t => !isCompleted(t));
  
  const delayedTasks = activeTasks.filter(t => t.dueDate && t.dueDate < todayStr);
  const todayTasks = activeTasks.filter(t => !t.dueDate || t.dueDate === todayStr);
  const tomorrowTasks = activeTasks.filter(t => t.dueDate === tomorrowStr);
  const thisWeekTasks = activeTasks.filter(t => t.dueDate && t.dueDate > tomorrowStr && new Date(t.dueDate) <= endOfWeek);
  
  const renderTaskCard = (task: any) => {
    return (
      <div key={task.id} className="bg-white border border-slate-200 p-3 rounded shadow-sm hover:shadow-md transition cursor-pointer group mb-2">
        <div className="flex gap-2">
          <button onClick={() => toggleTaskStatus(task)} className="text-slate-300 hover:text-green-500 mt-0.5 shrink-0 transition">
            <Circle className="w-4 h-4" />
          </button>
          <div className="flex-1">
            <div className="text-[13px] font-medium text-slate-800 leading-tight">{task.title}</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-5 h-5 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-[9px] font-bold">
                {task.assignee.substring(0,2).toUpperCase()}
              </span>
              {task.dueDate && <span className="text-[11px] text-red-500 font-medium">Due Date: {task.dueDate}</span>}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa] relative">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3 text-[13px]">
          <span className="font-semibold text-slate-800">Agenda</span>
          <span className="text-slate-300">•</span>
          <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-medium text-[11px] uppercase tracking-wider">Due Date</span>
          <span className="text-slate-600 font-medium">Newest on top</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between px-6 bg-white border-b border-gray-200 text-[13px] font-medium">
        <div className="flex items-center">
          <button className="py-2.5 px-4 text-blue-600 border-b-2 border-blue-600 flex items-center gap-2">
            <div className="w-3.5 h-3.5 border-2 border-blue-600 rounded-sm flex items-center justify-center before:w-1 before:h-2 before:border-b-2 before:border-r-2 before:border-blue-600 before:rotate-45 before:-mt-1"></div>
            Board
          </button>
          <button className="py-2.5 px-4 text-slate-600 hover:text-slate-900 flex items-center gap-2">
            <div className="flex flex-col gap-0.5">
              <div className="w-3 h-0.5 bg-slate-400"></div>
              <div className="w-3 h-0.5 bg-slate-400"></div>
              <div className="w-3 h-0.5 bg-slate-400"></div>
            </div>
            List
          </button>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <button className="flex items-center gap-1.5 hover:text-slate-800 transition">
            <ArrowUpDown className="w-4 h-4" /> Sort
          </button>
          <button className="hover:text-slate-800 transition">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-4">
        <div className="flex gap-4 h-full min-w-max">
          
          {/* Delayed Column */}
          <div className="w-72 bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="h-1 w-full bg-teal-400"></div>
            <div className="p-3 font-bold text-[13px] text-slate-800 flex justify-between">
              Delayed
              {delayedTasks.length > 0 && <span className="text-slate-400">{delayedTasks.length}</span>}
            </div>
            <div className="flex-1 overflow-y-auto p-2 bg-slate-50/50">
              {delayedTasks.map(renderTaskCard)}
            </div>
          </div>

          {/* Today Column */}
          <div className="w-72 bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="h-1 w-full bg-pink-400"></div>
            <div className="p-3 font-bold text-[13px] text-slate-800 flex justify-between">
              Today
              {todayTasks.length > 0 && <span className="text-slate-400">{todayTasks.length}</span>}
            </div>
            <div className="flex-1 overflow-y-auto p-2 bg-slate-50/50">
              {todayTasks.map(renderTaskCard)}
            </div>
          </div>

          {/* Tomorrow Column */}
          <div className="w-72 bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="h-1 w-full bg-blue-400"></div>
            <div className="p-3 font-bold text-[13px] text-slate-800 flex justify-between">
              Tomorrow
              {tomorrowTasks.length > 0 && <span className="text-slate-400">{tomorrowTasks.length}</span>}
            </div>
            <div className="flex-1 overflow-y-auto p-2 bg-slate-50/50">
              {tomorrowTasks.map(renderTaskCard)}
            </div>
          </div>

          {/* This week Column */}
          <div className="w-72 bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="h-1 w-full bg-orange-400"></div>
            <div className="p-3 font-bold text-[13px] text-slate-800 flex justify-between">
              This week
              {thisWeekTasks.length > 0 && <span className="text-slate-400">{thisWeekTasks.length}</span>}
            </div>
            <div className="flex-1 overflow-y-auto p-2 bg-slate-50/50">
              {thisWeekTasks.map(renderTaskCard)}
            </div>
          </div>

        </div>
      </div>

      {/* New Task Overlay */}
      {activeModule === "new-task" && (
        <div className="absolute top-0 right-0 bottom-0 w-[400px] bg-white border-l border-slate-200 shadow-2xl flex flex-col z-20 animate-in slide-in-from-right-8 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-blue-600 text-white">
            <h2 className="font-semibold text-[15px]">New Task</h2>
            <button onClick={() => setActiveModule("today")} className="hover:bg-white/20 p-1 rounded transition">
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSaveTask} className="flex-1 flex flex-col p-6 overflow-y-auto">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Task Title <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Assignee</label>
                <input 
                  type="text" 
                  value={assignee}
                  onChange={e => setAssignee(e.target.value)}
                  placeholder="e.g. Sharat"
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8 pt-4 border-t border-slate-100">
              <button 
                type="submit" 
                disabled={isSaving}
                className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Task"}
              </button>
              <button 
                type="button"
                onClick={() => setActiveModule("today")}
                className="border border-slate-300 text-slate-700 px-6 py-2 rounded text-sm font-medium hover:bg-slate-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
