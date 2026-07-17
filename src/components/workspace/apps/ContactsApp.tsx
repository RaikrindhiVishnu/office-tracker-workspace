"use client";

import React, { useState, useEffect } from "react";
import { useWorkspace } from "@/context/WorkspaceContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, orderBy, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { Search, User as UserIcon, X, Trash2, Mail, Phone, Briefcase } from "lucide-react";

export default function ContactsApp() {
  const { activeModule, setActiveModule } = useWorkspace();
  const { userData } = useAuth();
  
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<any | null>(null);

  // New Contact State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!userData?.uid) return;
    const q = query(
      collection(db, "workspace_contacts"),
      where("userId", "==", userData.uid),
      orderBy("createdAt", "desc")
    );
    
    const unsub = onSnapshot(q, (snap) => {
      const fetched = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setContacts(fetched);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return unsub;
  }, [userData]);

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid || !name) return;
    
    setIsSaving(true);
    try {
      await addDoc(collection(db, "workspace_contacts"), {
        userId: userData.uid,
        name,
        email,
        phone,
        company,
        type: activeModule === "org-contacts" ? "organization" : "personal",
        createdAt: serverTimestamp()
      });
      setActiveModule("my-contacts");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
    } catch (error) {
      console.error("Error saving contact:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this contact?")) {
      await deleteDoc(doc(db, "workspace_contacts", id));
      if (selectedContact?.id === id) {
        setSelectedContact(null);
      }
    }
  };

  // Filter contacts based on sidebar selection
  const filteredContacts = contacts.filter(c => {
    if (activeModule === "org-contacts") return c.type === "organization";
    if (activeModule === "archived") return c.status === "archived";
    if (activeModule === "inactive") return c.status === "inactive";
    return c.type !== "organization" && c.status !== "archived" && c.status !== "inactive"; // Default to My Contacts
  });

  return (
    <div className="flex h-full bg-white relative">
      {/* Middle Pane: Contact List */}
      <div className="w-[300px] border-r border-gray-200 flex flex-col h-full bg-slate-50">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {activeModule.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()) || "My Contacts"}
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input 
              type="text" 
              placeholder="Search contacts" 
              className="w-full bg-gray-100 border-none rounded-md pl-9 pr-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-sm text-gray-500">Loading...</div>
          ) : filteredContacts.length === 0 ? (
            <div className="p-4 text-sm text-gray-500 text-center mt-10">No contacts found.</div>
          ) : (
            filteredContacts.map(c => (
              <div 
                key={c.id} 
                onClick={() => setSelectedContact(c)}
                className={`flex items-center gap-3 p-3 border-b border-gray-100 cursor-pointer transition ${selectedContact?.id === c.id ? "bg-blue-50" : "hover:bg-gray-100"}`}
              >
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 shrink-0">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <div className="font-medium text-sm text-gray-900 truncate">{c.name}</div>
                  <div className="text-xs text-gray-500 truncate">{c.email || c.company}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Pane: Contact Details */}
      <div className="flex-1 bg-white overflow-y-auto">
        {selectedContact ? (
          <div className="p-8">
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-400">
                  <UserIcon className="w-12 h-12" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">{selectedContact.name}</h1>
                  <div className="text-blue-600 font-medium text-sm mb-3">{selectedContact.email}</div>
                  <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
                    <button className="hover:text-gray-900 transition">Edit</button>
                    <span>|</span>
                    <button className="hover:text-gray-900 transition">Archive</button>
                    <span>|</span>
                    <button onClick={() => handleDelete(selectedContact.id)} className="hover:text-red-600 transition">Delete</button>
                    <span>|</span>
                    <button className="hover:text-gray-900 transition">History</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-gray-100 pt-6 max-w-2xl">
              <h3 className="font-bold text-gray-900 mb-4">General</h3>
              <div className="grid grid-cols-3 gap-y-4 text-sm">
                <div className="text-gray-500">Email Address:</div>
                <div className="col-span-2 text-blue-600 font-medium">{selectedContact.email || "-"}</div>
                
                <div className="text-gray-500">Phone:</div>
                <div className="col-span-2 text-gray-900">{selectedContact.phone || "-"}</div>
                
                <div className="text-gray-500">Company:</div>
                <div className="col-span-2 text-gray-900">{selectedContact.company || "-"}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <UserIcon className="w-16 h-16 mb-4 text-gray-200" />
            <p>Select a contact to view details</p>
          </div>
        )}
      </div>

      {/* New Contact Overlay */}
      {activeModule === "new-contact" && (
        <div className="absolute top-0 right-0 bottom-0 w-[450px] bg-white border-l border-gray-200 shadow-2xl flex flex-col z-20 animate-in slide-in-from-right-8 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-blue-600 text-white">
            <h2 className="font-semibold text-[15px]">New Contact</h2>
            <button onClick={() => setActiveModule("my-contacts")} className="hover:bg-white/20 p-1 rounded transition">
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSaveContact} className="flex-1 flex flex-col p-6 overflow-y-auto">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Name <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                <input 
                  type="text" 
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Company</label>
                <input 
                  type="text" 
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button 
                type="submit" 
                disabled={isSaving}
                className="bg-blue-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Contact"}
              </button>
              <button 
                type="button"
                onClick={() => setActiveModule("my-contacts")}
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
