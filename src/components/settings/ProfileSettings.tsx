"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Phone, Camera, Save, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function ProfileSettings() {
  const { userData } = useAuth();
  
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [timezone, setTimezone] = useState("UTC");
  
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");

  useEffect(() => {
    if (userData) {
      setName((userData.name as string) || "");
      setPhone((userData.phone as string) || "");
      setTimezone((userData.timezone as string) || "UTC");
    }
  }, [userData]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData?.uid) return;
    
    setStatus("saving");
    try {
      const userRef = doc(db, "users", userData.uid);
      await updateDoc(userRef, {
        name,
        phone,
        timezone,
      });
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error("Failed to update profile", err);
      setStatus("idle");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Profile Settings</h2>
      
      <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
        <div className="relative group cursor-pointer">
          <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(${userData?.photoURL || ''})` }}>
            {!userData?.photoURL && <User size={40} className="text-slate-400" />}
          </div>
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
            <Camera className="text-white" size={24} />
          </div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-lg">{userData?.name || "User"}</h3>
          <p className="text-slate-500 font-medium text-sm">{userData?.role?.toUpperCase() || "EMPLOYEE"}</p>
          <button className="mt-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
            Change Avatar
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="email" 
                value={userData?.email || ""}
                disabled
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 font-medium cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Timezone</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium appearance-none"
            >
              <option value="UTC">UTC (Universal Coordinated Time)</option>
              <option value="EST">EST (Eastern Standard Time)</option>
              <option value="PST">PST (Pacific Standard Time)</option>
              <option value="IST">IST (Indian Standard Time)</option>
              <option value="GMT">GMT (Greenwich Mean Time)</option>
            </select>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-end gap-4">
          {status === "saved" && (
            <span className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <CheckCircle2 size={16} /> Saved Successfully
            </span>
          )}
          <button
            type="submit"
            disabled={status === "saving"}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2"
          >
            <Save size={18} />
            {status === "saving" ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
