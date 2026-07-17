"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { Mail } from "@/lib/mail";
import { Filter, Paperclip, MoreVertical, Search, Menu } from "lucide-react";

import MailList from "@/components/mail/MailList";
import ComposeMailModal from "@/components/mail/ComposeMailModal";
import MailViewer from "@/components/mail/MailViewer";



export default function MailApp() {
  const { userData } = useAuth();
  const { activeModule, setActiveModule } = useWorkspace();
  
  // Normalize module name to match folder names (e.g. "inbox" -> "Inbox")
  // If activeModule is not a valid folder (like "compose"), fallback to "inbox" for the background query
  const isValidFolder = ["inbox", "sent", "drafts", "archive", "trash", "spam"].includes(activeModule || "");
  const normalizedModule = isValidFolder ? activeModule : "inbox";
  const activeFolder = (normalizedModule.charAt(0).toUpperCase() + normalizedModule.slice(1)) as Mail["folder"];

  const [mails, setMails] = useState<Mail[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedMails, setSelectedMails] = useState<string[]>([]);
  const [viewingMail, setViewingMail] = useState<Mail | null>(null);
  
  const isComposing = activeModule === "compose";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  const handleMailSent = () => {
    setActiveModule("inbox");
    setToastMessage("Mail sent successfully!");
    setTimeout(() => setToastMessage(""), 3000);
  };

  useEffect(() => {
    if (!userData?.uid) return;
    
    // Construct query based on folder
    let q;
    const mailsRef = collection(db, "mails");
    
    if (activeFolder === "Sent") {
      q = query(mailsRef, where("senderId", "==", userData.uid), orderBy("createdAt", "desc"));
    } else {
      // For Inbox, Drafts, Archive, Trash, Spam (receiver perspective usually)
      q = query(mailsRef, where("receiverId", "==", userData.uid), where("folder", "==", activeFolder), orderBy("createdAt", "desc"));
    }
    
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() } as Mail));
      setMails(fetched);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching mails: ", error);
      // Fallback for missing index or rules (since this is demo)
      if (error.message?.toLowerCase().includes("index") || error.code === 'failed-precondition') {
        console.warn("Firestore Index missing. Falling back to client-side filtering.");
        // Try without orderBy if index is missing
        const fallbackQ = activeFolder === "Sent" 
          ? query(mailsRef, where("senderId", "==", userData.uid))
          : query(mailsRef, where("receiverId", "==", userData.uid), where("folder", "==", activeFolder));
          
        onSnapshot(fallbackQ, (fbSnap) => {
           let fetchedFb = fbSnap.docs.map(d => ({ id: d.id, ...d.data() } as Mail));
           fetchedFb.sort((a,b) => ((b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0)));
           setMails(fetchedFb);
           setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    return unsub;
  }, [userData, activeFolder]);

  // Filter by search
  const filteredMails = mails.filter(m => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (m.subject?.toLowerCase().includes(q) || 
            m.senderName?.toLowerCase().includes(q) || 
            m.body?.toLowerCase().includes(q));
  });

  const unreadCounts = {
    Inbox: mails.filter(m => !m.isRead).length,
    Sent: 0, Drafts: 0, Archive: 0, Trash: 0, Spam: 0
  };

  const toggleSelect = (id: string) => {
    setSelectedMails(prev => prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedMails.length === filteredMails.length) {
      setSelectedMails([]);
    } else {
      setSelectedMails(filteredMails.map(m => m.id!));
    }
  };

  return (
    <div className="flex h-full bg-white font-sans overflow-hidden relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-gray-900 text-white px-4 py-2 rounded shadow-lg text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          {toastMessage}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        
        {viewingMail ? (
           <MailViewer 
             mail={viewingMail} 
             onBack={() => setViewingMail(null)} 
             onClose={() => setViewingMail(null)} 
           />
        ) : (
          <>
            {/* Header / Search Toolbar */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white">
              <div className="flex items-center gap-4 flex-1">
                <button className="md:hidden text-gray-500 hover:text-gray-800">
                  <Menu className="w-5 h-5" />
                </button>
                <div className="relative w-full max-w-2xl">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search in mail..." 
                    className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 rounded-md py-2 pl-10 pr-4 text-sm transition"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* List Action Toolbar */}
            <div className="flex items-center px-4 py-2 border-b border-gray-200 bg-white">
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer ml-1"
                  checked={selectedMails.length === filteredMails.length && filteredMails.length > 0}
                  onChange={toggleSelectAll}
                />
                <button className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition text-[13px] font-medium">
                  <Filter className="w-4 h-4" /> Views
                </button>
                <button className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition text-[13px] font-medium">
                  <Paperclip className="w-4 h-4" /> Attachment options
                </button>
                <button className="text-gray-500 hover:text-gray-800 transition">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mail List Component */}
            <MailList 
              mails={filteredMails} 
              loading={loading} 
              selectedMails={selectedMails} 
              toggleSelect={toggleSelect}
              onMailClick={(mail) => setViewingMail(mail)}
              emptyMessage={searchQuery ? "No emails match your search." : `Your ${activeFolder.toLowerCase()} is empty.`}
            />
          </>
        )}

        {/* Compose Overlay Panel */}
        {isComposing && (
          <ComposeMailModal 
            onClose={() => setActiveModule("inbox")} 
            onSuccess={handleMailSent} 
          />
        )}
        
      </div>
    </div>
  );
}
