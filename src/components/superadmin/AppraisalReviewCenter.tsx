"use client";

import React, { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Star, CheckCircle, XCircle, Search, Calendar, User } from "lucide-react";

interface Appraisal {
  id: string;
  uid: string;
  userName: string;
  userEmail: string;
  period: string;
  achievements: string;
  challenges: string;
  goals: string;
  selfRating: number;
  status: string;
  managerFeedback?: string;
  managerRating?: number;
}

export default function AppraisalReviewCenter() {
  const [appraisals, setAppraisals] = useState<Appraisal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppraisal, setSelectedAppraisal] = useState<Appraisal | null>(null);
  const [feedback, setFeedback] = useState("");
  const [managerRating, setManagerRating] = useState(3);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "appraisals"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      setAppraisals(snap.docs.map(d => ({ id: d.id, ...d.data() } as Appraisal)));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleReview = async (status: "Approved" | "Needs Revision") => {
    if (!selectedAppraisal) return;
    setSubmitting(true);
    try {
      await updateDoc(doc(db, "appraisals", selectedAppraisal.id), {
        status,
        managerFeedback: feedback,
        managerRating: managerRating,
      });
      setSelectedAppraisal(null);
      setFeedback("");
      setManagerRating(3);
    } catch (err) {
      console.error(err);
      alert("Failed to update appraisal.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-8 flex justify-center"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Star className="text-amber-500" /> Appraisal Review Center
          </h2>
          <p className="text-slate-500 font-medium">Review and approve employee self-evaluations.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* List */}
        <div className="md:col-span-1 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="Search employees..." className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none text-sm" />
          </div>

          <div className="space-y-3">
            {appraisals.length === 0 ? (
              <p className="text-slate-500 text-center py-8">No appraisals submitted yet.</p>
            ) : (
              appraisals.map(a => (
                <div 
                  key={a.id} 
                  onClick={() => { setSelectedAppraisal(a); setFeedback(a.managerFeedback || ""); setManagerRating(a.managerRating || a.selfRating); }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-colors ${selectedAppraisal?.id === a.id ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-slate-200 hover:border-indigo-300'}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900">{a.userName}</h3>
                    <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider ${
                      a.status === 'Pending Review' ? 'bg-amber-100 text-amber-700' :
                      a.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                      {a.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mb-2"><Calendar size={12}/> {a.period}</p>
                  <div className="flex items-center gap-1 text-amber-500 text-xs">
                    {[...Array(5)].map((_, i) => <Star key={i} fill={i < a.selfRating ? "currentColor" : "none"} size={12} />)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Details */}
        <div className="md:col-span-2">
          {selectedAppraisal ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <div className="flex justify-between items-start mb-8 pb-6 border-b border-slate-100">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{selectedAppraisal.userName}'s Appraisal</h3>
                  <p className="text-slate-500 font-medium flex items-center gap-1"><User size={14}/> {selectedAppraisal.userEmail}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Self Rating</p>
                  <div className="flex items-center justify-end gap-1 text-amber-500 mt-1">
                    {[...Array(5)].map((_, i) => <Star key={i} fill={i < selectedAppraisal.selfRating ? "currentColor" : "none"} size={20} />)}
                  </div>
                </div>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Key Achievements</h4>
                  <p className="text-slate-600 bg-slate-50 p-4 rounded-xl leading-relaxed">{selectedAppraisal.achievements}</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Challenges Faced</h4>
                  <p className="text-slate-600 bg-slate-50 p-4 rounded-xl leading-relaxed">{selectedAppraisal.challenges}</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Upcoming Goals</h4>
                  <p className="text-slate-600 bg-slate-50 p-4 rounded-xl leading-relaxed">{selectedAppraisal.goals}</p>
                </div>
              </div>

              {selectedAppraisal.status === 'Pending Review' ? (
                <div className="border-t border-slate-200 pt-8 mt-8">
                  <h4 className="font-black text-lg text-slate-900 mb-4">Manager Review</h4>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Manager Rating (1-5)</label>
                    <div className="flex items-center gap-2 text-amber-500 cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          fill={star <= managerRating ? "currentColor" : "none"} 
                          size={28} 
                          onClick={() => setManagerRating(star)}
                          className="hover:scale-110 transition-transform"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Feedback & Comments</label>
                    <textarea 
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
                      placeholder="Write constructive feedback for the employee..."
                    />
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => handleReview("Approved")}
                      disabled={submitting}
                      className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-colors"
                    >
                      <CheckCircle size={18}/> Approve Appraisal
                    </button>
                    <button 
                      onClick={() => handleReview("Needs Revision")}
                      disabled={submitting}
                      className="flex-1 py-3 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <XCircle size={18}/> Request Revision
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-t border-slate-200 pt-8 mt-8">
                  <div className={`p-4 rounded-xl border ${selectedAppraisal.status === 'Approved' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
                    <h4 className="font-bold flex items-center gap-2 mb-2">
                      {selectedAppraisal.status === 'Approved' ? <CheckCircle size={18}/> : <XCircle size={18}/>}
                      {selectedAppraisal.status} by Manager
                    </h4>
                    <p className="text-sm font-medium mb-3">{selectedAppraisal.managerFeedback}</p>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      Manager Rating: 
                      <span className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => <Star key={i} fill={i < (selectedAppraisal.managerRating || 0) ? "currentColor" : "none"} size={14} />)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full bg-slate-50 rounded-3xl border border-dashed border-slate-300 flex items-center justify-center text-slate-400">
              <div className="text-center">
                <Star size={48} className="mx-auto mb-4 opacity-20" />
                <p className="font-medium">Select an appraisal to review</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
