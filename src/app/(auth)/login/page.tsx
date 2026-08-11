"use client";

import { useState } from "react";
import {
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { doc, getDocFromServer } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getRoleRedirect } from "@/lib/roleRouting";
import { Eye, EyeOff, Loader2, ArrowRight, ShieldCheck, Zap, LayoutDashboard, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DASHBOARDS = [
  { id: "employee", label: "Employee Portal", desc: "Attendance, leaves & updates", icon: "👥", url: "/employee" },
  { id: "admin", label: "Admin Portal", desc: "System settings, payroll & approvals", icon: "🛡️", url: "/admin" },
  { id: "hr", label: "HR Management", desc: "Staff directory & new joiners", icon: "💼", url: "/hr" },
  { id: "sales", label: "Sales Analytics", desc: "Lead pipeline & KPIs", icon: "📈", url: "/analytics/sales" },
  { id: "finance", label: "Financial Suite", desc: "Billing & payroll reports", icon: "💰", url: "/analytics/finance" },
  { id: "executive", label: "Executive Desk", desc: "Corporate metrics & reports", icon: "👔", url: "/analytics/executive" },
];

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [step, setStep] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Post-login modal state
  const [showDashboardSelector, setShowDashboardSelector] = useState(false);
  const [defaultDestination, setDefaultDestination] = useState("");

  const handleLogin = async (e?: React.FormEvent): Promise<void> => {
    if (e) e.preventDefault();
    if (!email.trim() || !password.trim()) { setError("Please enter your email and password."); return; }
    try {
      setLoading(true); setError(""); setSuccess(""); setStep("");
      setStep("Verifying credentials...");
      
      try {
        await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      } catch (pErr) {
        console.warn("Could not set persistence:", pErr);
      }
      
      const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password.trim());

      setStep("Loading your profile...");
      const tokenResult = await cred.user.getIdTokenResult(true);
      const isSuperAdmin = tokenResult.claims.superAdmin === true;

      let role = "";
      let department = "";
      let userData = null;

      if (isSuperAdmin) {
        role = "SUPERADMIN";
      } else {
        const userSnap = await getDocFromServer(doc(db, "users", cred.user.uid));
        if (!userSnap.exists()) throw new Error(`PROFILE_NOT_FOUND_FOR_UID: ${cred.user.uid} (${cred.user.email})`);

        userData = userSnap.data();
        role = (userData?.accountType || userData?.role || "").toString().trim().toUpperCase();
        department = (userData?.department || "").toString().trim().toUpperCase();
      }

      if (userData?.mustChangePassword === true) { router.replace("/change-password"); return; }

      setStep("Access granted.");
      if (!role) throw new Error("INVALID_ROLE");
      let destination = getRoleRedirect(role, department);
      if (typeof window !== "undefined") {
        const redir = new URLSearchParams(window.location.search).get("redirect");
        if (redir) destination = redir;
      }
      
      // If superadmin, just route directly. Otherwise show selector
      if (role === "SUPERADMIN") {
        router.replace(destination);
      } else {
        setDefaultDestination(destination);
        setShowDashboardSelector(true);
      }
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      setStep("");
      if (e.message?.startsWith("PROFILE_NOT_FOUND_FOR_UID")) setError(`User profile not found.\n${e.message}\nContact your administrator.`);
      else if (e.message === "INVALID_ROLE") setError("Your account has no valid role. Contact admin.");
      else if (e.code === "auth/invalid-credential" || e.code === "auth/wrong-password") setError("Invalid email or password.");
      else if (e.code === "auth/user-not-found") setError("No account found with this email.");
      else if (e.code === "auth/too-many-requests") setError("Too many attempts. Account locked temporarily.");
      else if (e.code === "auth/network-request-failed") setError("Network error. Check your connection.");
      else if (e.code === "unavailable") setError("Cannot reach database. Check your connection.");
      else setError(`Login failed: ${e.code || e.message || "Please try again."}`);
    } finally { 
      if (!step.includes("Redirecting")) setLoading(false); 
    }
  };

  const handlePasswordReset = async (): Promise<void> => {
    if (!email.trim()) { setError("Enter your email address first."); return; }
    try {
      setLoading(true); setError(""); setSuccess(""); setStep("Sending reset email...");
      const res = await fetch("/api/send-password-reset", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email.trim().toLowerCase() }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send reset email.");
      setSuccess("Password reset email sent! Check your inbox.");
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e.message || "Failed to send reset email.");
    } finally { setLoading(false); setStep(""); }
  };

  return (
    <div className="min-h-screen w-full flex font-sans bg-white selection:bg-indigo-500/30">
      {/* ── Left Side (Branding & Matter) ── */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-slate-900 z-0"></div>
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-3xl mix-blend-screen animate-pulse"></div>
        
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-600/30">
              OT
            </div>
            <span className="font-black text-2xl tracking-tight">OfficeTracker <span className="text-indigo-400">OS</span></span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-black mb-6 leading-tight">
              Manage your entire team in one unified space.
            </h1>
            <p className="text-lg text-slate-300 font-medium mb-12 leading-relaxed">
              Join thousands of forward-thinking companies that rely on OfficeTracker to streamline operations, enhance communication, and boost productivity.
            </p>

            <div className="space-y-6">
              {[
                { icon: <ShieldCheck size={24} className="text-emerald-400" />, title: "Enterprise-grade Security", desc: "Your data is encrypted and protected at all times." },
                { icon: <Zap size={24} className="text-amber-400" />, title: "Lightning Fast Automations", desc: "Save hours every week with automated workflows." },
                { icon: <LayoutDashboard size={24} className="text-indigo-400" />, title: "Real-time Analytics", desc: "Make informed decisions with powerful dashboards." },
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        
        <div className="relative z-10 text-sm text-slate-500 font-medium">
          © {new Date().getFullYear()} OfficeTracker Inc. All rights reserved.
        </div>
      </div>

      {/* ── Right Side (Login Form) ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-12 relative">
        <div className="w-full max-w-md">
          
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-indigo-600/30">OT</div>
            <span className="font-black text-2xl tracking-tight text-slate-900">OfficeTracker <span className="text-indigo-600">OS</span></span>
          </div>

          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Welcome back</h2>
            <p className="text-slate-500 font-medium text-lg">Please enter your details to sign in.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <span className="shrink-0 mt-0.5">⚠️</span>
              <p className="whitespace-pre-line">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <span className="shrink-0">✅</span>
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 focus:bg-white transition-all outline-none font-medium text-slate-900"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-900">Password</label>
                <button
                  type="button"
                  onClick={handlePasswordReset}
                  className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 pr-12 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 focus:bg-white transition-all outline-none font-medium text-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                  rememberMe ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 hover:border-indigo-400 bg-white'
                }`}
              >
                {rememberMe && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"></polyline></svg>}
              </button>
              <label className="text-sm font-bold text-slate-700 cursor-pointer select-none" onClick={() => setRememberMe(!rememberMe)}>
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <>
                  <Loader2 size={24} className="animate-spin" />
                  {step || "Signing in..."}
                </>
              ) : (
                <>
                  Log into Account
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              Don't have an account?{" "}
              <Link href="/pricing" className="text-indigo-600 font-bold hover:underline">
                View Pricing
              </Link>
            </p>
          </div>

        </div>
      </div>

      {/* ── Post-Login Dashboard Selector Modal ── */}
      <AnimatePresence>
        {showDashboardSelector && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 pb-6 border-b border-slate-100 bg-slate-50/50">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 text-2xl">
                  👋
                </div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Which dashboard would you like to enter today?</h2>
                <p className="text-slate-500 mt-2 font-medium">Select a portal to continue to your workspace.</p>
              </div>

              <div className="p-8 overflow-y-auto">
                <div className="grid sm:grid-cols-2 gap-4">
                  {DASHBOARDS.map((db) => (
                    <button
                      key={db.id}
                      onClick={() => router.replace(db.url)}
                      className={`text-left p-4 rounded-2xl border transition-all group flex items-start gap-4 ${
                        defaultDestination === db.url 
                          ? 'bg-indigo-50 border-indigo-200 ring-2 ring-indigo-600/20' 
                          : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-600/5'
                      }`}
                    >
                      <div className="text-3xl mt-1">{db.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-900">{db.label}</h3>
                          {defaultDestination === db.url && (
                            <span className="text-[9px] font-black uppercase tracking-wider bg-indigo-600 text-white px-2 py-0.5 rounded-full">Recommended</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">{db.desc}</p>
                      </div>
                      <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors mt-2" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}