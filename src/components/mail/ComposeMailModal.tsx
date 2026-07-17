import React, { useState, useEffect } from 'react';
import { X, Paperclip, Send as SendIcon } from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { sendMail } from '@/lib/mail';
import { useAuth } from '@/context/AuthContext';

interface User {
  uid: string;
  name: string;
  email: string;
}

interface ComposeMailModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function ComposeMailModal({ onClose, onSuccess }: ComposeMailModalProps) {
  const { userData } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  
  const [receiverId, setReceiverId] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snap = await getDocs(collection(db, "users"));
        const fetchedUsers = snap.docs.map(d => {
          const data = d.data();
          return { uid: d.id, name: data.name || data.email, email: data.email };
        });
        setUsers(fetchedUsers.filter(u => u.uid !== userData?.uid));
      } catch (err) {
        console.error("Error fetching users for mail:", err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, [userData]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid || !receiverId || !subject) return;

    const receiver = users.find(u => u.uid === receiverId);
    if (!receiver) return;

    setIsSending(true);
    try {
      // 1. Send real email via API
      try {
        const res = await fetch('/api/send-custom-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: subject,
            body: body,
            recipients: [{ email: receiver.email, name: receiver.name }],
            sentBy: userData.email || userData.uid,
          })
        });
        if (!res.ok) {
          console.warn("Failed to send real email via API");
        }
      } catch (err) {
        console.warn("Error calling email API:", err);
      }

      // 2. Save to internal Firestore mailbox
      await sendMail({
        senderId: userData.uid,
        senderEmail: userData.email || "",
        senderName: userData.name || userData.email || "",
        receiverId: receiver.uid,
        receiverEmail: receiver.email,
        receiverName: receiver.name,
        subject: subject,
        body: body,
        folder: "Inbox",
        isRead: false,
        isStarred: false,
        priority: "Normal",
        labels: [],
      });
      
      onSuccess();
    } catch (error) {
      console.error("Error sending mail:", error);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="absolute top-0 right-0 bottom-0 w-[600px] bg-white border-l border-gray-200 shadow-2xl flex flex-col z-50 animate-in slide-in-from-right-8 duration-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-blue-600 text-white">
        <h2 className="font-semibold text-[15px]">New Mail</h2>
        <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition">
          <X className="w-4 h-4" />
        </button>
      </div>
      
      <form onSubmit={handleSend} className="flex-1 flex flex-col p-4 overflow-y-auto">
        <div className="mb-4">
          <label className="block text-xs font-medium text-gray-500 mb-1">To <span className="text-red-500">*</span></label>
          <select 
            required
            value={receiverId}
            onChange={e => setReceiverId(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            disabled={loadingUsers}
          >
            <option value="">Select Employee...</option>
            {users.map(u => (
              <option key={u.uid} value={u.uid}>{u.name} ({u.email})</option>
            ))}
          </select>
        </div>
        
        <div className="mb-4">
          <label className="block text-xs font-medium text-gray-500 mb-1">Subject <span className="text-red-500">*</span></label>
          <input 
            type="text" 
            required
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Subject"
          />
        </div>
        
        <div className="flex-1 mb-4 flex flex-col">
          <label className="block text-xs font-medium text-gray-500 mb-1">Message</label>
          <div className="border border-gray-300 rounded overflow-hidden flex-1 flex flex-col">
            <div className="bg-gray-50 border-b border-gray-300 px-2 py-1.5 flex gap-2">
              <button type="button" className="p-1 hover:bg-gray-200 rounded text-sm font-bold">B</button>
              <button type="button" className="p-1 hover:bg-gray-200 rounded text-sm italic">I</button>
              <button type="button" className="p-1 hover:bg-gray-200 rounded text-sm underline">U</button>
              <div className="w-px h-4 bg-gray-300 self-center mx-1"></div>
              <button type="button" className="p-1 hover:bg-gray-200 rounded text-gray-600"><Paperclip className="w-4 h-4" /></button>
            </div>
            <textarea 
              value={body}
              onChange={e => setBody(e.target.value)}
              className="w-full flex-1 p-3 text-sm focus:outline-none resize-none"
              placeholder="Write your email here..."
            />
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-3">
            <button 
              type="submit" 
              disabled={isSending}
              className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
            >
              <SendIcon className="w-4 h-4" />
              {isSending ? "Sending..." : "Send"}
            </button>
            <button 
              type="button"
              onClick={onClose}
              className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-sm font-medium hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
          <button type="button" className="text-gray-400 hover:text-gray-600 transition">
             <Paperclip className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
