import React, { useState } from "react";
import { Plus, MoreVertical } from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

export default function NotesUtility() {
  const { notes, setNotes } = useWorkspace();
  const [text, setText] = useState("");

  const handleAddNote = () => {
    if (!text.trim()) return;
    const newNote = {
      id: Date.now(),
      title: "Quick Note",
      snippet: text,
      date: "Just now",
      color: "bg-indigo-100 text-indigo-800"
    };
    setNotes([newNote, ...notes]);
    setText("");
  };

  return (
    <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
      <div className="relative">
        <textarea 
          placeholder="Jot down a quick note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleAddNote();
            }
          }}
          className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-none h-24 text-sm transition-all"
        />
        <button 
          type="button" 
          onClick={handleAddNote} 
          className="absolute bottom-2 right-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus size={16} />
        </button>
      </div>

      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recent Notes</h4>
          <span className="text-xs text-indigo-500 font-semibold cursor-pointer hover:text-indigo-700">View All</span>
        </div>

        {notes.map(note => (
          <div key={note.id} className="p-3 rounded-xl border border-slate-100 hover:border-slate-300 hover:shadow-sm transition cursor-pointer group bg-white">
            <div className="flex justify-between items-start mb-1">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${note.color}`}>
                {note.title}
              </span>
              <button className="text-slate-300 group-hover:text-slate-500 transition">
                <MoreVertical size={14} />
              </button>
            </div>
            <p className="text-sm text-slate-600 line-clamp-2 mt-2">{note.snippet}</p>
            <p className="text-[10px] text-slate-400 mt-2 font-medium">{note.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
