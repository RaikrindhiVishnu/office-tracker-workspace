"use client";

import { useState, useEffect, use } from "react";
import {
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import {
  doc,
  getDocFromServer,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getRoleRedirect } from "@/lib/roleRouting";
import { 
  Eye, EyeOff, Shield, Users, TrendingUp, Settings, 
  CreditCard, Briefcase, UserCheck, Headphones, ArrowLeft, 
  Loader2, Mail, Lock, Building2, CheckCircle2, XCircle
} from "lucide-react";

// ── Portal definitions ──────────────────────────────────────────────────────
const ALL_PORTALS = [
  { id: "admin", label: "Admin Portal", desc: "System settings, payroll & approvals", icon: Shield, color: "text-rose-600", bg: "bg-rose-50 border-rose-100" },
  { id: "employee", label: "Employee Portal", desc: "Attendance, leaves & updates", icon: Users, color: "text-blue-600", bg: "bg-blue-50 border-blue-100" },
  { id: "sales", label: "Sales Analytics", desc: "Lead pipeline & KPIs", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-100" },
  { id: "operations", label: "Operations Analytics", desc: "Workflows, logistics & efficiency", icon: Settings, color: "text-slate-600", bg: "bg-slate-50 border-slate-200" },
  { id: "finance", label: "Financial Suite", desc: "Billing & payroll reports", icon: CreditCard, color: "text-amber-600", bg: "bg-amber-50 border-amber-100" },
  { id: "executive", label: "Executive Desk", desc: "Corporate metrics & reports", icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-50 border-indigo-100" },
  { id: "hr", label: "HR Management", desc: "Staff directory & new joiners", icon: UserCheck, color: "text-pink-600", bg: "bg-pink-50 border-pink-100" },
  { id: "support", label: "Support Portal", desc: "Tickets & support SLA hub", icon: Headphones, color: "text-cyan-600", bg: "bg-cyan-50 border-cyan-100" },
];

export default function WorkspaceLoginPage({ params }: { params: Promise<{ companyId: string }> }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const companyId = unwrappedParams.companyId;

  const [company, setCompany] = useState<any>(null);
  const [loadingCompany, setLoadingCompany] = useState(true);
  const [companyError, setCompanyError] = useState("");

  const [selectedPortal, setSelectedPortal] = useState<any | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [step, setStep] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  useEffect(() => {
    async function fetchCompany() {
      try {
        const cRef = doc(db, "companies", companyId);
        const snap = await getDocFromServer(cRef);
        if (snap.exists()) {
          setCompany({ id: snap.id, ...snap.data() });
        } else {
          setCompanyError("Workspace not found.");
        }
      } catch (e: any) {
        setCompanyError(e.message || "Failed to load workspace.");
      } finally {
        setLoadingCompany(false);
      }
    }
    fetchCompany();
  }, [companyId]);

  const selectPortal = (portal: any) => {
    setTransitioning(true);
    setTimeout(() => { setSelectedPortal(portal); setError(""); setSuccess(""); setTransitioning(false); }, 260);
  };

  const goBack = () => {
    setTransitioning(true);
    setTimeout(() => { setSelectedPortal(null); setError(""); setSuccess(""); setStep(""); setTransitioning(false); }, 260);
  };

  const handleLogin = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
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

        if (userData.companyId !== companyId) {
          await auth.signOut();
          throw new Error("NOT_PART_OF_WORKSPACE");
        }
      }

      if (userData?.mustChangePassword === true) { router.replace("/change-password"); return; }

      setStep("Redirecting...");
      if (!role) throw new Error("INVALID_ROLE");
      let destination = getRoleRedirect(role, department);
      if (typeof window !== "undefined") {
        const redir = new URLSearchParams(window.location.search).get("redirect");
        if (redir) destination = redir;
      }
      router.replace(destination);
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      setStep("");
      if (e.message?.startsWith("PROFILE_NOT_FOUND_FOR_UID")) setError(`User profile not found. Contact your administrator.`);
      else if (e.message === "INVALID_ROLE") setError("Your account has no valid role. Contact admin.");
      else if (e.message === "NOT_PART_OF_WORKSPACE") setError("You do not have access to this workspace.");
      else if (e.code === "auth/invalid-credential" || e.code === "auth/wrong-password") setError("Invalid email or password.");
      else if (e.code === "auth/user-not-found") setError("No account found with this email.");
      else if (e.code === "auth/too-many-requests") setError("Too many attempts. Account locked temporarily.");
      else if (e.code === "auth/network-request-failed") setError("Network error. Check your connection.");
      else if (e.code === "unavailable") setError("Cannot reach database. Check your connection.");
      else setError(`Login failed: ${e.code || e.message || "Please try again."}`);
    } finally { setLoading(false); }
  };

  if (loadingCompany) {
    return <div className="h-screen flex items-center justify-center bg-slate-50"><Loader2 className="animate-spin text-indigo-600" size={32} /></div>;
  }
  if (companyError) {
    return <div className="h-screen flex flex-col items-center justify-center bg-slate-50 text-rose-600 font-bold text-xl"><XCircle size={48} className="mb-4" /> {companyError}</div>;
  }

  const companyApps = company?.apps || {};
  const activePortals = ALL_PORTALS.filter(portal => companyApps[portal.id]?.enabled === true);

  const companyName = company?.companyName || company?.name || "Enterprise Portal";
  const initial = companyName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-white flex font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* ── LEFT COLUMN (Interactive Area) ── */}
      <div className="w-full lg:w-[55%] xl:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 py-12 relative z-10 bg-white">
        
        {/* Brand Header */}
        <div className={`transition-all duration-500 ease-out ${transitioning ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'} mb-10`}>
          <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center rounded-xl font-black text-xl mb-6 shadow-md shadow-slate-900/10">
            {initial}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            {selectedPortal ? `Sign in to ${selectedPortal.label}` : `Welcome to ${companyName}`}
          </h1>
          <p className="text-slate-500 font-medium">
            {selectedPortal 
              ? `Enter your credentials to access the ${companyName} ${selectedPortal.label}.` 
              : "Please select the portal you wish to access."}
          </p>
        </div>

        {/* Dynamic Content Area (Portals or Form) */}
        <div className={`transition-all duration-500 ease-out ${transitioning ? 'opacity-0 translate-y-4 scale-95' : 'opacity-100 translate-y-0 scale-100'}`}>
          
          {/* View 1: Portal Selection */}
          {!selectedPortal && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              {activePortals.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center text-slate-500">
                  <Shield size={32} className="mx-auto mb-3 text-slate-300" />
                  <p className="font-bold text-slate-600">No portals enabled</p>
                  <p className="text-sm mt-1">Please contact your administrator to grant access to modules.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activePortals.map((portal, idx) => (
                    <button
                      key={portal.id}
                      onClick={() => selectPortal(portal)}
                      className="group flex flex-col text-left p-5 rounded-2xl border border-slate-200 hover:border-indigo-600 bg-white hover:shadow-xl hover:shadow-indigo-600/10 transition-all duration-300 relative overflow-hidden"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${portal.bg} border transition-colors group-hover:bg-indigo-50 group-hover:border-indigo-100`}>
                        <portal.icon size={20} className={`${portal.color} group-hover:text-indigo-600`} />
                      </div>
                      <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{portal.label}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{portal.desc}</p>
                      
                      <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:-translate-y-1 group-hover:translate-x-1 opacity-0 group-hover:opacity-100">
                        <ArrowLeft className="rotate-135" size={14} />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* View 2: Login Form */}
          {selectedPortal && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-md">
              
              <button 
                onClick={goBack}
                disabled={loading}
                className="mb-6 flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors disabled:opacity-50"
              >
                <ArrowLeft size={16} /> Back to portals
              </button>

              {/* Status Messages */}
              {error && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex gap-3 text-rose-700 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                  <XCircle className="shrink-0 mt-0.5" size={18} />
                  <p>{error}</p>
                </div>
              )}
              {success && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex gap-3 text-emerald-700 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                  <CheckCircle2 className="shrink-0 mt-0.5" size={18} />
                  <p>{success}</p>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Mail size={18} />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      disabled={loading}
                      placeholder="name@company.com"
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all outline-none text-slate-900 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <Lock size={18} />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      disabled={loading}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all outline-none text-slate-900 font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={rememberMe} 
                      onChange={e => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                    />
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Remember me</span>
                  </label>
                  <button type="button" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold shadow-lg shadow-slate-900/20 transition-all active:scale-[0.98] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? (
                    <><Loader2 size={18} className="animate-spin" /> {step || "Signing in..."}</>
                  ) : (
                    "Sign In Securely"
                  )}
                </button>

              </form>
            </div>
          )}

        </div>
        
        {/* Footer */}
        <div className="absolute bottom-8 left-8 sm:left-16 lg:left-24 xl:left-32 right-8 text-xs font-medium text-slate-400">
          <p>© {new Date().getFullYear()} {companyName}. Powered by Enterprise OS.</p>
        </div>
      </div>

      {/* ── RIGHT COLUMN (Branding / Visual) ── */}
      <div className="hidden lg:flex w-[45%] xl:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        {/* Subtle geometric background patterns */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur-3xl transform -translate-y-1/2"></div>
          <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-emerald-500 to-blue-600 rounded-full blur-3xl transform translate-y-1/2"></div>
        </div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMCAwbDI0IDI0Wk0yNCAwbC0yNCAyNFoiIHN0cm9rZT0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA0KSIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvc3ZnPg==')] opacity-30"></div>

        <div className="relative z-10 w-full max-w-lg">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-lg flex items-center justify-center">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-black text-white">Enterprise Grade Security</h3>
            </div>
            <p className="text-slate-300 font-medium leading-relaxed mb-8">
              You are accessing a secure corporate environment. All activity is logged and monitored for unauthorized access. By logging in, you agree to your organization's acceptable use policy.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm font-medium text-slate-400">
                <CheckCircle2 size={16} className="text-emerald-400" /> End-to-end encryption active
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-slate-400">
                <CheckCircle2 size={16} className="text-emerald-400" /> Multi-factor authentication enabled
              </div>
              <div className="flex items-center gap-3 text-sm font-medium text-slate-400">
                <CheckCircle2 size={16} className="text-emerald-400" /> ISO 27001 Certified Infrastructure
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
