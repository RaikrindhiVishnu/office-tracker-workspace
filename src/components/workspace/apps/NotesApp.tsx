"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, orderBy, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { X, Search, FileText, Trash2, Edit3, MoreVertical, LayoutGrid, List } from "lucide-react";

export default function NotesApp() {
  const { activeModule, setActiveModule } = useWorkspace();
  const { userData } = useAuth();
  
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // New Note State
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!userData?.uid) return;
    const q = query(
      collection(db, "workspace_notes"),
      where("userId", "==", userData.uid),
      orderBy("createdAt", "desc")
    );
    
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setNotes(fetched);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return unsub;
  }, [userData]);

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid || (!title && !content)) return;
    
    setIsSaving(true);
    try {
      await addDoc(collection(db, "workspace_notes"), {
        userId: userData.uid,
        title,
        content,
        color: "bg-white",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setActiveModule("all-notes");
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error saving note:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this note?")) {
      await deleteDoc(doc(db, "workspace_notes", id));
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] relative">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
        <h1 className="text-xl font-bold text-gray-800">
          {activeModule.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()) || "All Notes"}
        </h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search notes..." 
              className="w-64 bg-gray-100 border-none rounded-md pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center border border-gray-200 rounded overflow-hidden">
            <button 
              onClick={() => setViewMode("grid")}
              className={`p-2 transition ${viewMode === "grid" ? "bg-gray-200" : "bg-white hover:bg-gray-50"}`}
            >
              <LayoutGrid className="w-4 h-4 text-gray-600" />
            </button>
            <button 
              onClick={() => setViewMode("list")}
              className={`p-2 transition ${viewMode === "list" ? "bg-gray-200" : "bg-white hover:bg-gray-50"}`}
            >
              <List className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="text-center text-gray-500 mt-10">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <FileText className="w-16 h-16 mb-4 text-gray-300" />
            <p>Note down your ideas. Save and share them</p>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" : "flex flex-col gap-3 max-w-4xl mx-auto"}>
            {notes.map(note => (
              <div 
                key={note.id} 
                className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition relative group"
              >
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition flex items-center gap-1">
                  <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(note.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2 pr-12 truncate">{note.title || "Untitled Note"}</h3>
                <p className="text-gray-600 text-sm whitespace-pre-wrap line-clamp-6">{note.content}</p>
                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-400 font-medium">
                  {note.createdAt?.toDate ? note.createdAt.toDate().toLocaleDateString() : 'Just now'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Note Overlay */}
      {activeModule === "new-note" && (
        <div className="absolute top-0 right-0 bottom-0 w-[500px] bg-white border-l border-gray-200 shadow-2xl flex flex-col z-20 animate-in slide-in-from-right-8 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-blue-600 text-white">
            <h2 className="font-semibold text-[15px]">New Note</h2>
            <button onClick={() => setActiveModule("all-notes")} className="hover:bg-white/20 p-1 rounded transition">
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSaveNote} className="flex-1 flex flex-col p-6 overflow-y-auto">
            <div className="flex-1 flex flex-col space-y-4">
              <div>
                <input 
                  type="text" 
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Note Title"
                  className="w-full border-b border-gray-200 px-2 py-3 text-lg font-bold focus:outline-none focus:border-blue-500 transition placeholder:text-gray-300"
                />
              </div>
              <div className="flex-1">
                <textarea 
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  placeholder="Take a note..."
                  className="w-full h-full resize-none p-2 focus:outline-none text-gray-700 leading-relaxed"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <button 
                type="submit" 
                disabled={isSaving || (!title && !content)}
                className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Note"}
              </button>
              <button 
                type="button"
                onClick={() => setActiveModule("all-notes")}
                className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-sm font-medium hover:bg-gray-50 transition"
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
