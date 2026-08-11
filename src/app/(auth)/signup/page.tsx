"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, ArrowRight, User, Lock, Mail, CheckCircle2 } from "lucide-react";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPlan = searchParams?.get("plan") || "starter";

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form State
  const [companyName, setCompanyName] = useState("");
  const [companySize, setCompanySize] = useState("1-10");
  const [plan, setPlan] = useState(initialPlan);

  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const handleNext = () => {
    if (step === 1 && (!companyName.trim() || !companySize)) {
      setError("Please fill out all company details.");
      return;
    }
    setError("");
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setError("");
    setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    if (!adminName.trim() || !adminEmail.trim() || !adminPassword.trim()) {
      setError("Please fill out all admin details.");
      return;
    }
    
    setLoading(true);
    setError("");

    try {
      // 1. Create Auth User
      const cred = await createUserWithEmailAndPassword(auth, adminEmail.trim(), adminPassword);
      await updateProfile(cred.user, { displayName: adminName.trim() });

      // 2. Generate a Company ID (e.g., lowercase slug of company name + random string)
      const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Math.random().toString(36).substring(2, 7);

      // 3. Create Company Document
      const now = new Date();
      const trialEnds = new Date();
      trialEnds.setDate(now.getDate() + 14);

      await setDoc(doc(db, "companies", companySlug), {
        companyName: companyName.trim(),
        size: companySize,
        ownerId: cred.user.uid,
        createdAt: serverTimestamp(),
        plan: {
          id: plan,
          name: plan.charAt(0).toUpperCase() + plan.slice(1),
          billing: "monthly",
          status: plan === "starter" ? "active" : "trial",
          seats: plan === "starter" ? 5 : (plan === "professional" ? 50 : 100),
          trialEndsAt: trialEnds,
          subscriptionEndsAt: trialEnds
        },
        workspace: {
          status: "active",
          maintenanceMode: false,
          allowLogin: true
        },
        apps: {
          officeTracker: { enabled: true },
          officeMail: { enabled: plan !== "starter" },
          calendar: { enabled: true },
          tasks: { enabled: true },
          notes: { enabled: true },
          projects: { enabled: plan !== "starter" },
          cliqChat: { enabled: plan !== "starter" },
          analytics: { enabled: plan !== "starter" },
        }
      });

      // 4. Create User Document under the Company
      await setDoc(doc(db, "companies", companySlug, "users", cred.user.uid), {
        name: adminName.trim(),
        email: adminEmail.trim(),
        role: "owner", // Required by firestore.rules
        accountType: "admin",
        companyId: companySlug,
        createdAt: serverTimestamp(),
      });

      // 5. Create Root Level User Document (for backwards compatibility/login routing)
      await setDoc(doc(db, "users", cred.user.uid), {
        name: adminName.trim(),
        email: adminEmail.trim(),
        role: "owner",
        accountType: "admin",
        companyId: companySlug,
        createdAt: serverTimestamp(),
      });

      // 6. Handle Stripe Checkout if not a free plan
      if (plan !== "starter") {
        try {
          const res = await fetch("/api/create-checkout-session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              plan,
              companyId: companySlug,
              userId: cred.user.uid,
              email: adminEmail.trim()
            })
          });
          const { url } = await res.json();
          if (url) {
            window.location.href = url; // Redirect to Stripe
            return;
          }
        } catch (err) {
          console.error("Stripe error:", err);
          // If stripe fails, we still let them in, but maybe log it.
        }
      }

      // Success Redirect
      router.push("/admin"); // Redirect to admin portal
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already in use. Please log in.");
      } else {
        setError(err.message || "An error occurred during signup.");
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 selection:bg-indigo-500/30 font-sans">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Left Side - Marketing / Visuals */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-slate-900 text-white relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-16 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-bold">
                <Building2 size={16} />
              </div>
              <span className="font-bold text-xl tracking-tight">Office Tracker</span>
            </Link>

            <h2 className="text-4xl font-black mb-6 leading-tight">Start managing your team <span className="text-indigo-400">the right way.</span></h2>
            
            <ul className="space-y-6 mt-10">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={16} className="text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Setup in minutes</h4>
                  <p className="text-slate-400 text-sm mt-1">No complicated installation. Just invite your team and go.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={16} className="text-indigo-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">All-in-one suite</h4>
                  <p className="text-slate-400 text-sm mt-1">Attendance, leaves, tasks, and analytics in one place.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="relative z-10 mt-12 text-sm text-slate-500">
            © {new Date().getFullYear()} Office Tracker Inc.
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          
          {/* Mobile Header */}
          <Link href="/" className="md:hidden inline-flex items-center gap-2 mb-10 text-slate-900">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <Building2 size={16} />
            </div>
            <span className="font-bold text-xl tracking-tight">Office Tracker</span>
          </Link>

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-900">Create your workspace</h3>
            <p className="text-slate-500 mt-2">Step {step} of 3</p>
            
            {/* Progress Bar */}
            <div className="flex gap-2 mt-4">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-2 flex-1 rounded-full ${step >= i ? "bg-indigo-600" : "bg-slate-100"}`} />
              ))}
            </div>
          </div>

          {error && (
            <div className="p-4 mb-6 text-sm text-rose-600 bg-rose-50 border border-rose-100 rounded-xl">
              {error}
            </div>
          )}

          <div className="flex-1">
            <AnimatePresence mode="wait">
              
              {/* Step 1: Company Info */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Building2 size={18} className="text-slate-400" />
                      </div>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Corp"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Size</label>
                    <select
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none"
                    >
                      <option value="1-10">1 - 10 employees</option>
                      <option value="11-50">11 - 50 employees</option>
                      <option value="51-200">51 - 200 employees</option>
                      <option value="201+">201+ employees</option>
                    </select>
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors mt-8"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              {/* Step 2: Plan Selection */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  {/* Plan Options */}
                  <div className="max-h-[300px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                    <div 
                      onClick={() => setPlan("starter")}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${plan === "starter" ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900">Starter</h4>
                        <span className="font-black text-slate-900">₹0<span className="text-sm font-normal text-slate-500">/mo</span></span>
                      </div>
                      <p className="text-xs text-slate-600">Up to 5 users. Basic tracking features.</p>
                    </div>

                    <div 
                      onClick={() => setPlan("professional")}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${plan === "professional" ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900">Professional</h4>
                        <span className="font-black text-slate-900">₹149<span className="text-sm font-normal text-slate-500">/user/mo</span></span>
                      </div>
                      <p className="text-xs text-slate-600">Productivity & HR suite for growing teams.</p>
                    </div>

                    <div 
                      onClick={() => setPlan("business")}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${plan === "business" ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900 flex items-center gap-2">
                          Business
                          <span className="bg-indigo-100 text-indigo-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider">Popular</span>
                        </h4>
                        <span className="font-black text-slate-900">₹299<span className="text-sm font-normal text-slate-500">/user/mo</span></span>
                      </div>
                      <p className="text-xs text-slate-600">Enterprise dashboards, AI, & automation.</p>
                    </div>

                    <div 
                      onClick={() => setPlan("enterprise")}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${plan === "enterprise" ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300 bg-white"}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="font-bold text-slate-900">Enterprise</h4>
                        <span className="font-black text-slate-900">Custom</span>
                      </div>
                      <p className="text-xs text-slate-600">Unlimited scale, white-label, & SSO.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={handleBack}
                      className="w-1/3 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="w-2/3 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      Continue <ArrowRight size={18} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Admin Details */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User size={18} className="text-slate-400" />
                      </div>
                      <input
                        type="text"
                        value={adminName}
                        onChange={(e) => setAdminName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail size={18} className="text-slate-400" />
                      </div>
                      <input
                        type="email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="john@acmecorp.com"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock size={18} className="text-slate-400" />
                      </div>
                      <input
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button
                      onClick={handleBack}
                      disabled={loading}
                      className="w-1/3 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="w-2/3 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/20 disabled:opacity-70"
                    >
                      {loading ? "Creating..." : plan === "starter" ? "Complete Setup" : "Proceed to Payment"}
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          <div className="mt-8 text-center text-sm text-slate-500">
            Already have an account? <Link href="/login" className="text-indigo-600 font-bold hover:underline">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Wrap in Suspense because we use useSearchParams()
export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}
