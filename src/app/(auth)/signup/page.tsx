"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  ArrowRight, 
  User, 
  Lock, 
  Mail, 
  CheckCircle2, 
  Phone, 
  Globe, 
  MapPin, 
  Sparkles,
  CreditCard,
  Building,
  Check
} from "lucide-react";

const industries = [
  "Information Technology",
  "Healthcare & Life Sciences",
  "Finance & Banking",
  "Education",
  "Retail & E-commerce",
  "Real Estate & Construction",
  "Manufacturing",
  "Professional Services",
  "Marketing & Advertising",
  "Other"
];

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "Singapore",
  "United Arab Emirates",
  "Other"
];

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPlan = searchParams?.get("plan") || "starter";

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Admin details
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [phone, setPhone] = useState("");

  // Step 2: Company Profile
  const [companyName, setCompanyName] = useState("");
  const [companySize, setCompanySize] = useState("1-10");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");

  // Step 3: Plan Selection
  const [plan, setPlan] = useState(initialPlan);

  // Step 4: Billing Details (before payment)
  const [billingAddress, setBillingAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Form Validation helpers
  const validateStep1 = () => {
    if (!adminName.trim() || adminName.length < 2) return "Please enter a valid full name.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(adminEmail.trim())) return "Please enter a valid work email.";
    if (adminPassword.length < 8) return "Password must be at least 8 characters long.";
    if (!phone.trim() || phone.length < 10) return "Please enter a valid phone number.";
    return null;
  };

  const validateStep2 = () => {
    if (!companyName.trim()) return "Please enter your company name.";
    if (!industry) return "Please select your industry.";
    if (!country) return "Please select your country/region.";
    return null;
  };

  const validateStep4 = () => {
    if (plan !== "starter" && !billingAddress.trim()) {
      return "Billing address is required for paid plans.";
    }
    if (!agreeTerms) return "You must agree to the Terms of Service.";
    return null;
  };

  const handleNext = () => {
    setError("");
    let validationError = null;

    if (step === 1) validationError = validateStep1();
    if (step === 2) validationError = validateStep2();

    if (validationError) {
      setError(validationError);
      return;
    }

    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setError("");
    setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setError("");
    const validationError = validateStep4();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      // 1. Create Auth User
      const cred = await createUserWithEmailAndPassword(auth, adminEmail.trim(), adminPassword);
      await updateProfile(cred.user, { displayName: adminName.trim() });

      // 2. Generate Company ID
      const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Math.random().toString(36).substring(2, 7);

      // 3. Setup Trial details
      const now = new Date();
      const trialEnds = new Date();
      trialEnds.setDate(now.getDate() + 14);

      // 4. Create Company Document
      await setDoc(doc(db, "companies", companySlug), {
        companyName: companyName.trim(),
        size: companySize,
        industry,
        country,
        phone: phone.trim(),
        billingAddress: billingAddress.trim(),
        gstNumber: gstNumber.trim(),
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

      // 5. Create Root and Sub User documents
      const userPayload = {
        name: adminName.trim(),
        email: adminEmail.trim(),
        role: "owner",
        accountType: "admin",
        companyId: companySlug,
        createdAt: serverTimestamp(),
      };

      await setDoc(doc(db, "companies", companySlug, "users", cred.user.uid), userPayload);
      await setDoc(doc(db, "users", cred.user.uid), userPayload);

      // Go to final success step
      setStep(5);

      // Handle Redirection / Stripe logic after animation
      setTimeout(async () => {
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
              window.location.href = url;
              return;
            }
          } catch (err) {
            console.error("Stripe error:", err);
          }
        }
        router.push("/admin");
      }, 2500);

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
      <div className="w-full max-w-6xl grid md:grid-cols-12 bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[680px]">
        
        {/* Left Side: Dynamic Progress & Marketing Info */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between p-12 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-12 hover:opacity-80 transition-opacity">
              <Image src="/logo.png" alt="Office Tracker Logo" width={32} height={32} className="rounded-lg object-cover shadow-md" />
              <span className="font-bold text-xl tracking-tight">Office Tracker</span>
            </Link>

            <h2 className="text-3xl font-black mb-6 leading-tight">
              Create a smarter <span className="text-indigo-400">digital workspace</span>
            </h2>
            
            {step < 5 ? (
              <div className="space-y-6 mt-8">
                {[
                  { num: 1, label: "Admin Credentials", desc: "Set up your admin credentials" },
                  { num: 2, label: "Company Information", desc: "Profile your organization" },
                  { num: 3, label: "Choose Workspace Plan", desc: "Select your features & trial" },
                  { num: 4, label: "Billing & Review", desc: "Confirm setup details" }
                ].map((s) => (
                  <div key={s.num} className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors duration-300 ${
                      step === s.num 
                        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/50" 
                        : step > s.num 
                          ? "bg-emerald-500 text-white" 
                          : "bg-slate-800 text-slate-400"
                    }`}>
                      {step > s.num ? <Check size={14} /> : s.num}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${step === s.num ? "text-white" : "text-slate-400"}`}>{s.label}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-12 space-y-4">
                <div className="text-emerald-400 font-bold flex items-center gap-2">
                  <Sparkles size={20} /> Almost ready!
                </div>
                <p className="text-slate-300 text-sm">We are initializing your secure cloud portal, configuring internal tools, and redirecting you safely.</p>
              </div>
            )}
          </div>

          <div className="relative z-10 text-sm text-slate-500">
            © {new Date().getFullYear()} Office Tracker Inc.
          </div>
        </div>

        {/* Right Side: Wizard Form */}
        <div className="p-8 md:p-12 lg:p-14 md:col-span-7 flex flex-col justify-center bg-white">
          {/* Mobile Header */}
          <Link href="/" className="md:hidden inline-flex items-center gap-2 mb-8 text-slate-900">
            <Image src="/logo.png" alt="Office Tracker Logo" width={32} height={32} className="rounded-lg object-cover shadow-md" />
            <span className="font-bold text-xl tracking-tight">Office Tracker</span>
          </Link>

          {step < 5 && (
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Get Started with Office Tracker</h3>
              <p className="text-slate-500 text-sm mt-1">Step {step} of 4</p>
              
              {/* Progress Bar for mobile */}
              <div className="flex gap-1.5 mt-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${step >= i ? "bg-indigo-600" : "bg-slate-100"}`} />
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 mb-5 text-sm text-rose-600 bg-rose-50 border border-rose-100 rounded-xl">
              {error}
            </div>
          )}

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              
              {/* STEP 1: Admin Account Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold text-slate-800 border-b pb-2 mb-3">Admin Account Details</h4>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Full Name *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <User size={16} className="text-slate-400" />
                      </div>
                      <input
                        type="text"
                        value={adminName}
                        onChange={(e) => setAdminName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Work Email *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Mail size={16} className="text-slate-400" />
                      </div>
                      <input
                        type="email"
                        value={adminEmail}
                        onChange={(e) => setAdminEmail(e.target.value)}
                        placeholder="john@acmecorp.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Password * (Min 8 chars)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Lock size={16} className="text-slate-400" />
                      </div>
                      <input
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Phone Number *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Phone size={16} className="text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors mt-6 text-sm"
                  >
                    Continue to Company Details <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}

              {/* STEP 2: Company Profile */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold text-slate-800 border-b pb-2 mb-3">Company Details</h4>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Company Name *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Building size={16} className="text-slate-400" />
                      </div>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Corp"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Industry *</label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm appearance-none"
                    >
                      <option value="">Select Industry</option>
                      {industries.map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Company Size *</label>
                      <select
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm appearance-none"
                      >
                        <option value="1-10">1 - 10 employees</option>
                        <option value="11-50">11 - 50 employees</option>
                        <option value="51-200">51 - 200 employees</option>
                        <option value="201+">201+ employees</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Country / Region *</label>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm appearance-none"
                      >
                        <option value="">Select Country</option>
                        {countries.map(cnt => (
                          <option key={cnt} value={cnt}>{cnt}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleBack}
                      className="w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="w-2/3 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      Choose Plan <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Choose Plan & Free Trial info */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold text-slate-800 border-b pb-2">Select Your Plan</h4>
                  
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 flex items-center gap-3">
                    <Sparkles className="text-indigo-600 shrink-0" size={18} />
                    <p className="text-xs text-indigo-900 font-medium">
                      All paid plans include a <strong>14-Day Free Trial</strong>. No charge until trial ends. Cancel anytime.
                    </p>
                  </div>

                  <div className="grid gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                    {[
                      { id: "starter", title: "Starter (Free)", price: "₹0", desc: "Up to 5 users. Basic tracking & dashboard tools." },
                      { id: "professional", title: "Professional", price: "₹149", desc: "Full Productivity & HR suite with timesheets." },
                      { id: "business", title: "Business (Popular)", price: "₹299", desc: "Timesheet integrations, advanced analytics & AI features.", popular: true },
                      { id: "enterprise", title: "Enterprise", price: "Custom", desc: "Tailored options, customized workflows & single sign-on." }
                    ].map(p => (
                      <div
                        key={p.id}
                        onClick={() => setPlan(p.id)}
                        className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all relative flex flex-col justify-between ${
                          plan === p.id 
                            ? "border-indigo-600 bg-indigo-50/40" 
                            : "border-slate-200 hover:border-slate-300 bg-white"
                        }`}
                      >
                        {p.popular && (
                          <span className="absolute top-2 right-2 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider">
                            Popular
                          </span>
                        )}
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                              {p.title}
                            </h5>
                            <p className="text-xs text-slate-500 mt-1 max-w-[80%] leading-relaxed">{p.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-black text-slate-900 text-sm">{p.price}</span>
                            {p.id !== "starter" && p.id !== "enterprise" && (
                              <span className="text-[10px] text-slate-500 block">/user/mo</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleBack}
                      className="w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all text-sm"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="w-2/3 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm"
                    >
                      Billing Details <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Billing Details (Before Payment Confirmation) */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-4"
                >
                  <h4 className="text-lg font-bold text-slate-800 border-b pb-2 mb-2">Billing & Summary</h4>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Selected Plan:</span>
                      <span className="font-bold text-slate-900 uppercase">{plan}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Trial Duration:</span>
                      <span className="font-bold text-slate-900">14 Days Free</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Company Name:</span>
                      <span className="font-bold text-slate-900">{companyName}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Admin Contact:</span>
                      <span className="font-bold text-slate-900">{adminEmail}</span>
                    </div>
                  </div>

                  {plan !== "starter" && (
                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Billing Address *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <MapPin size={16} className="text-slate-400" />
                          </div>
                          <input
                            type="text"
                            value={billingAddress}
                            onChange={(e) => setBillingAddress(e.target.value)}
                            placeholder="Flat/House No, Building, Street Address"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          GST / Tax Identification Number <span className="text-slate-400 font-normal">(Optional)</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <CreditCard size={16} className="text-slate-400" />
                          </div>
                          <input
                            type="text"
                            value={gstNumber}
                            onChange={(e) => setGstNumber(e.target.value)}
                            placeholder="e.g. 22AAAAA0000A1Z5"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-2.5 mt-4">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    />
                    <label htmlFor="agree" className="text-xs text-slate-600 leading-normal select-none cursor-pointer">
                      I agree to the <Link href="/terms" className="text-indigo-600 hover:underline font-medium">Terms of Service</Link> and <Link href="/privacy" className="text-indigo-600 hover:underline font-medium">Privacy Policy</Link>.
                    </label>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleBack}
                      disabled={loading}
                      className="w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all text-sm disabled:opacity-50"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="w-2/3 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all text-sm shadow-lg shadow-indigo-600/20 disabled:opacity-75"
                    >
                      {loading ? (
                        "Configuring Portal..."
                      ) : plan === "starter" ? (
                        "Complete Register"
                      ) : (
                        "Start 14-Day Free Trial"
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 5: Success Tick Mark Animation & Redirect */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center p-8 space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-slate-900">Registration Complete!</h3>
                    <p className="text-slate-500 text-sm max-w-sm">
                      Your company workspace has been successfully registered on the cloud.
                    </p>
                  </div>

                  <div className="w-48 bg-slate-100 h-1.5 rounded-full overflow-hidden relative">
                    <motion.div 
                      className="absolute top-0 left-0 bg-emerald-500 h-full rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2 }}
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    {plan === "starter" ? "Redirecting to Dashboard..." : "Redirecting to Checkout..."}
                  </p>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {step < 5 && (
            <div className="mt-8 text-center text-xs text-slate-500">
              Already have an account? <Link href="/login" className="text-indigo-600 font-bold hover:underline">Log in</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}
