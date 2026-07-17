"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getRoleRedirect } from "@/lib/roleRouting";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Building2, Users, CalendarDays, CheckSquare, 
  BarChart3, ShieldCheck, Zap, ArrowRight, CheckCircle2, X
} from "lucide-react";

export default function LandingPage() {
  const { userData, userRole, isSuperAdmin, loading } = useAuth();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check if already logged in for CTA routing
  const getDashboardLink = () => {
    if (!userData) return null;
    if (isSuperAdmin) return "/admin";
    const accountType = (userData.accountType as string) || "";
    const department = (userData.department as string) || "";
    return getRoleRedirect(userRole || accountType.toLowerCase(), department);
  };

  const dashboardUrl = getDashboardLink();

  if (loading) return null;

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-500/30">
      {/* ── Navbar ── */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm py-3" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-600/20">
              <Building2 size={22} />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">
              Office Tracker One
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-4">
            {userData ? (
              <Link 
                href={dashboardUrl || "/login"}
                className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="hidden sm:block text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
                  Log in
                </Link>
                <Link 
                  href="/signup"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
                >
                  Get Started <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-full bg-gradient-to-b from-indigo-100/60 via-purple-50/40 to-transparent blur-3xl rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100/50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} className="fill-indigo-700" />
              The Next-Gen HR Platform
            </span>
          </motion.div>

          <motion.h1 
            className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Manage your entire company in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">one workspace</span>
          </motion.h1>

          <motion.p 
            className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Attendance, tasks, leaves, payroll, and team communications united in a beautiful, lightning-fast platform designed for modern teams.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link 
              href="/signup"
              className="px-8 py-4 rounded-full bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 w-full sm:w-auto"
            >
              Start 14-day free trial
            </Link>
            <Link 
              href="#demo"
              className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all w-full sm:w-auto"
            >
              Book a demo
            </Link>
          </motion.div>

          {/* Dashboard Preview Mockup */}
          <motion.div 
            className="mt-20 relative max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="rounded-2xl border border-slate-200/60 bg-white/50 backdrop-blur-sm p-2 shadow-2xl shadow-indigo-900/5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video relative flex items-center justify-center">
                {/* Simulated UI Mockup inside */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50" />
                <div className="absolute top-0 left-0 w-64 h-full bg-white border-r border-slate-200 p-6 hidden md:block">
                  <div className="w-32 h-6 bg-slate-200 rounded-md mb-10" />
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex gap-3 items-center">
                        <div className="w-5 h-5 rounded bg-slate-200" />
                        <div className="w-24 h-4 rounded bg-slate-200" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative z-10 text-center px-4">
                   <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl text-indigo-600 mb-6">
                     <BarChart3 size={32} />
                   </div>
                   <h3 className="text-2xl font-bold text-slate-800 mb-2">Beautiful Dashboard Overview</h3>
                   <p className="text-slate-500">Your entire business operations visualized at a glance.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4">Everything you need to run your business</h2>
            <p className="text-lg text-slate-600">Replace your scattered tools with a unified suite that employees actually love using.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<CalendarDays className="text-blue-600" />} 
              title="Attendance & Time" 
              desc="Geolocation tracking, live facial recognition, and automated timesheets to keep everyone accountable."
              color="bg-blue-100/50"
            />
            <FeatureCard 
              icon={<Users className="text-purple-600" />} 
              title="Leave Management" 
              desc="Streamlined workflow for requesting and approving PTO, sick leaves, and custom holiday policies."
              color="bg-purple-100/50"
            />
            <FeatureCard 
              icon={<CheckSquare className="text-emerald-600" />} 
              title="Tasks & Projects" 
              desc="Agile boards, task assignments, and progress tracking integrated directly with your staff data."
              color="bg-emerald-100/50"
            />
            <FeatureCard 
              icon={<BarChart3 className="text-amber-600" />} 
              title="Advanced Analytics" 
              desc="Real-time reports on employee performance, project profitability, and departmental metrics."
              color="bg-amber-100/50"
            />
            <FeatureCard 
              icon={<Building2 className="text-indigo-600" />} 
              title="Multi-Tenant Portals" 
              desc="Dedicated secure spaces for admins, executives, employees, and even your external clients."
              color="bg-indigo-100/50"
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-rose-600" />} 
              title="Enterprise Security" 
              desc="Role-based access control, encrypted data, and robust cloud infrastructure for peace of mind."
              color="bg-rose-100/50"
            />
          </div>
        </div>
      </section>

      {/* ── Pricing Section ── */}
      <section id="pricing" className="py-24 bg-slate-900 text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-black mb-4">Office Tracker One Pricing</h2>
            <p className="text-lg text-slate-400">Unlock more apps and features as your team grows.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Starter */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🆓 Starter</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Perfect for startups getting started.</p>
              <div className="mb-6">
                <span className="text-4xl font-black">₹0</span>
                <span className="text-slate-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="font-semibold text-white mb-2">Included Apps:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> HRMS (Core)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Tasks (ToDo)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Notes</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Company Calendar</li>
                <li className="font-semibold text-white mt-4 mb-2">Limits:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Up to 5 employees</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Attendance & Leave</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Mobile PWA</li>
              </ul>
              <Link href="/signup?plan=starter" className="block text-center w-full py-3 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Start Free
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">⭐ Professional</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Best for growing companies.</p>
              <div className="mb-6">
                <span className="text-4xl font-black">₹149</span>
                <span className="text-slate-400">/User/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="text-xs text-indigo-400 font-bold uppercase tracking-wider mb-2">Everything in Starter +</li>
                <li className="font-semibold text-white mt-3 mb-1">Productivity Suite:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Office Mail & Bookmarks</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Cliq Chat</li>
                <li className="font-semibold text-white mt-3 mb-1">HR Suite:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Payroll Ready & Shifts</li>
                <li className="font-semibold text-white mt-3 mb-1">Projects & Analytics:</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Kanban & Timesheets</li>
                <li className="flex items-start gap-2"><span className="text-slate-500 shrink-0 mt-0.5">•</span> Team Dashboard</li>
              </ul>
              <Link href="/signup?plan=professional" className="block text-center w-full py-3 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/50 font-bold hover:bg-indigo-600 hover:text-white transition-colors">
                Start 14-Day Free Trial
              </Link>
            </div>

            {/* Business */}
            <div className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-3xl p-8 border border-indigo-500 relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-indigo-900/50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg">
                Most Popular
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🚀 Business</h3>
              <p className="text-indigo-200 text-sm mb-6 h-10">For companies managing multiple teams.</p>
              <div className="mb-6">
                <span className="text-4xl font-black">₹299</span>
                <span className="text-indigo-200">/User/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-white">
                <li className="text-xs text-indigo-300 font-bold uppercase tracking-wider mb-2">Everything in Pro +</li>
                <li className="font-semibold mt-3 mb-1">Enterprise Dashboards:</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Admin & Employee Portals</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Sales, Ops & Finance Analytics</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> HR & Support Portals</li>
                <li className="font-semibold mt-3 mb-1">AI & Automation:</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> AI HR Assistant</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Approval Workflows</li>
                <li className="flex items-start gap-2"><span className="text-indigo-300 shrink-0 mt-0.5">•</span> Role-based Access</li>
              </ul>
              <Link href="/signup?plan=business" className="block text-center w-full py-3 rounded-full bg-white text-indigo-900 font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Upgrade to Business
              </Link>
            </div>

            {/* Enterprise */}
            <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🏢 Enterprise</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">For large organizations.</p>
              <div className="mb-6">
                <span className="text-3xl font-black">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-sm text-slate-300">
                <li className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Everything in Business +</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Unlimited Employees</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Unlimited Storage</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> White Label & Custom Branding</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Single Sign-On (SSO)</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Dedicated Success Manager</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> On-premise Deployment</li>
                <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" /> Custom Integrations</li>
              </ul>
              <Link href="/signup?plan=enterprise" className="block text-center w-full py-3 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Contact Sales
              </Link>
            </div>
          </div>

          {/* Apps Included Table */}
          <div className="mt-24 max-w-5xl mx-auto overflow-hidden rounded-2xl border border-slate-700 bg-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-700 text-slate-300 font-semibold text-center">
                    <th className="px-6 py-4 text-left">Application</th>
                    <th className="px-6 py-4">Free</th>
                    <th className="px-6 py-4">Professional</th>
                    <th className="px-6 py-4">Business</th>
                    <th className="px-6 py-4 text-indigo-300">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50 text-slate-300 text-center">
                  {[
                    ["HRMS (Core)", true, true, true, true],
                    ["Office Mail", false, true, true, true],
                    ["Company Calendar", true, true, true, true],
                    ["Tasks (ToDo)", true, true, true, true],
                    ["Notes", true, true, true, true],
                    ["Bookmarks", false, true, true, true],
                    ["Cliq Chat", false, true, true, true],
                    ["Projects", false, true, true, true],
                    ["Admin Panel", false, false, true, true],
                    ["Analytics", false, true, true, true],
                    ["Employee Portal", true, true, true, true],
                    ["Admin Portal", false, false, true, true],
                    ["Sales Analytics", false, false, true, true],
                    ["Operations Dashboard", false, false, true, true],
                    ["Financial Suite", false, false, true, true],
                    ["Executive Desk", false, false, true, true],
                    ["HR Management", true, true, true, true],
                    ["Support Portal", false, false, true, true],
                    ["AI HR Assistant", false, false, true, true],
                    ["API Access", false, false, true, true],
                    ["White Label", false, false, false, true],
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-700/30 transition-colors">
                      <td className="px-6 py-4 text-left font-medium text-white">{row[0]}</td>
                      <td className="px-6 py-4">{row[1] ? <CheckCircle2 className="mx-auto text-emerald-400" size={18} /> : <X className="mx-auto text-slate-600" size={18} />}</td>
                      <td className="px-6 py-4">{row[2] ? <CheckCircle2 className="mx-auto text-emerald-400" size={18} /> : <X className="mx-auto text-slate-600" size={18} />}</td>
                      <td className="px-6 py-4">{row[3] ? <CheckCircle2 className="mx-auto text-emerald-400" size={18} /> : <X className="mx-auto text-slate-600" size={18} />}</td>
                      <td className="px-6 py-4">{row[4] ? <CheckCircle2 className="mx-auto text-emerald-400" size={18} /> : <X className="mx-auto text-slate-600" size={18} />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <Building2 size={18} />
            </div>
            <span className="font-bold text-slate-900">Office Tracker One</span>
          </div>
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Office Tracker One Inc. All rights reserved.</p>
          <div className="flex gap-4 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) {
  return (
    <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}
