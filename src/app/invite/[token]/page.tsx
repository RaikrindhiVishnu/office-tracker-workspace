"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getInvitationByToken, markInvitationAccepted, Invitation } from "@/lib/invitations";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { Building2, ArrowRight, Lock, User, Briefcase, Mail } from "lucide-react";

export default function InviteAcceptancePage() {
  const params = useParams() as { token: string };
  const { token } = params;
  const router = useRouter();

  const [invite, setInvite] = useState<Invitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchInvite = async () => {
      if (!token) return;
      try {
        const inv = await getInvitationByToken(token as string);
        if (!inv) {
          setError("This invitation link is invalid or does not exist.");
        } else if (inv.status !== "pending") {
          setError(`This invitation has already been ${inv.status}.`);
        } else if (inv.expiresAt.toDate() < new Date()) {
          setError("This invitation has expired.");
        } else {
          setInvite(inv);
        }
      } catch (err: any) {
        setError("An error occurred while fetching the invitation.");
      } finally {
        setLoading(false);
      }
    };
    fetchInvite();
  }, [token]);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!invite || !name || !password) return;

    setIsSubmitting(true);
    setError("");

    try {
      // 1. Create Firebase Auth user
      const userCred = await createUserWithEmailAndPassword(auth, invite.email, password);
      
      // 2. Update Auth Profile
      await updateProfile(userCred.user, { displayName: name });

      // 3. Create User Document in Firestore
      await setDoc(doc(db, "users", userCred.user.uid), {
        email: invite.email,
        name: name,
        role: invite.role,
        department: invite.department,
        companyId: invite.companyId,
        accountType: invite.role.toUpperCase(),
        createdAt: new Date(),
        status: "active"
      });

      // 4. Mark Invitation as Accepted
      if (invite.id) {
        await markInvitationAccepted(invite.id);
      }

      // 5. Redirect to Dashboard
      router.push("/login?invite_success=true");
    } catch (err: any) {
      setError(err.message || "Failed to create account.");
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-20 px-4">
      <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-600/20 mb-8">
        <Building2 size={24} />
      </div>

      <div className="bg-white max-w-md w-full rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-8">
        
        {error ? (
          <div className="text-center">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock size={32} />
            </div>
            <h1 className="text-2xl font-black text-slate-900 mb-4">Invalid Invitation</h1>
            <p className="text-slate-500 font-medium mb-8 leading-relaxed">
              {error}
            </p>
            <button
              onClick={() => router.push("/")}
              className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
            >
              Return Home
            </button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-black text-slate-900 mb-2">Join Your Workspace</h1>
              <p className="text-slate-500 font-medium text-sm">
                You have been invited to join the platform as a <span className="font-bold text-indigo-600 capitalize">{invite?.role}</span> in <span className="font-bold text-slate-700">{invite?.department}</span>.
              </p>
            </div>

            <form onSubmit={handleJoin} className="space-y-5">
              
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">Email Address (Locked)</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    value={invite?.email || ""}
                    disabled
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 font-medium cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-700">Create Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    required
                    minLength={8}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? "Creating Account..." : "Create Account & Join"}
                {!isSubmitting && <ArrowRight size={18} />}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
