"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Building2, Users, CalendarDays, CheckSquare,
  BarChart3, ShieldCheck, Zap, ArrowRight, CheckCircle2, X, Star, Quote, ChevronDown
} from "lucide-react";
import PublicNavbar from "@/components/public/PublicNavbar";
import PublicFooter from "@/components/public/PublicFooter";
import { useState } from "react";

// Common animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as any } }
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as any } }
};

export default function LandingPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    { q: "How long is the free trial?", a: "Our free trial lasts for 14 days and gives you full access to all Professional features. No credit card required." },
    { q: "Can I upgrade or downgrade later?", a: "Absolutely. You can change your plan at any time. Prorated charges or credits will be applied to your account automatically." },
    { q: "What happens if I exceed my user limit?", a: "On the Starter plan, you'll need to upgrade to Professional. On paid plans, you'll just be billed for the additional users on your next cycle." },
    { q: "Is my data secure?", a: "We use enterprise-grade encryption (AES-256) and host our infrastructure on secure AWS servers. We are SOC2 and GDPR compliant." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-500/30 font-sans overflow-hidden">
      <PublicNavbar />

      {/* ── Hero Section ── */}
      <section
        className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')" }}
      >
        {/* Dark Overlay to make white text pop */}
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold shadow-sm mb-8 backdrop-blur-sm">
              <Zap size={16} className="fill-indigo-400 text-indigo-400" />
              The Next-Gen HR Platform
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Manage your entire company <br className="hidden sm:block" />in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">one workspace</span>
          </motion.h1>

          <motion.p
            className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Attendance, tasks, leaves, payroll, and team communications united in a beautiful, lightning-fast platform designed for modern teams.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              href="/signup"
              className="px-8 py-4 rounded-full bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 hover:shadow-indigo-500/40 w-full sm:w-auto"
            >
              Start 14-day free trial
            </Link>
            <Link
              href="/tour"
              className="px-8 py-4 rounded-full bg-white/10 text-white font-bold text-lg border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Watch Product Tour ✨
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-white/5 text-slate-300 font-bold text-lg border border-white/10 hover:bg-white/10 backdrop-blur-sm transition-all w-full sm:w-auto hidden md:block"
            >
              Book a demo
            </Link>
          </motion.div>

          <motion.p
            className="mt-6 text-sm text-slate-400 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            No credit card required • Cancel anytime
          </motion.p>
        </div>

        {/* ── Features Overview Section ── */}
      </section>
      <section className="relative py-24 lg:py-32 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center text-left relative z-10 pb-10">
          <motion.div
            className="relative w-full"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.4 }}
          >
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 h-[500px] flex shadow-2xl shadow-slate-900/10">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
                alt="Office Tracker Dashboard Preview" 
                className="w-full h-full object-cover relative z-10 hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </motion.div>

          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6, type: "spring", bounce: 0.4 }}
          >
            <div>
              <h3 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.15]">
                Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">manage your team</span>
              </h3>
            </div>

            <ul className="space-y-6">
              {[
                { title: "Real-time Analytics", desc: "Get instant insights into team performance, attendance, and task completion rates." },
                { title: "Automated Attendance", desc: "Track leaves, check-ins, and working hours without manual data entry." },
                { title: "Smart Task Delegation", desc: "Assign and monitor tasks effortlessly with built-in progress tracking." },
                { title: "Seamless Integration", desc: "Connects instantly with tools you already use like Slack and Google Workspace." }
              ].map((point, i) => (
                <li key={i} className="flex gap-4 items-start group">
                  <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{point.title}</h4>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{point.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ── Trusted By Section ── */}
      <section className="py-10 border-y border-slate-200/60 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.p
            className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
          >
            Trusted by forward-thinking teams worldwide
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xl font-black text-slate-800"><Zap size={24} className="fill-slate-800" /> ACME Corp</motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xl font-black text-slate-800"><Building2 size={24} /> Globex</motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xl font-black text-slate-800"><Users size={24} /> Soylent</motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xl font-black text-slate-800"><ShieldCheck size={24} /> Initech</motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-xl font-black text-slate-800"><BarChart3 size={24} /> Hooli</motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Platform Showcase ── */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight">Built for every team</h2>
            <p className="text-xl text-slate-600 leading-relaxed">From HR to engineering, our platform provides the specialized tools each department needs, all connected in one ecosystem.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 overflow-hidden">
            <motion.div
              className="order-2 lg:order-1 relative"
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="absolute inset-0 bg-emerald-500/10 blur-3xl rounded-full" />
              <div className="relative bg-white p-4 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                {/* Kanban Mockup */}
                <div className="flex gap-4">
                  {["To Do", "In Progress", "Done"].map((col, i) => (
                    <div key={i} className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <h4 className="font-bold text-slate-700 mb-4">{col}</h4>
                      <div className="space-y-3">
                        {[1, 2].map(card => (
                          <div key={card} className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                            <div className="w-8 h-2 bg-emerald-200 rounded-full mb-3" />
                            <div className="w-full h-3 bg-slate-200 rounded-full mb-2" />
                            <div className="w-2/3 h-3 bg-slate-100 rounded-full mb-4" />
                            <div className="flex justify-between items-center">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white" />
                                <div className="w-6 h-6 rounded-full bg-rose-100 border-2 border-white" />
                              </div>
                              <div className="w-4 h-4 rounded bg-slate-100" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              className="order-1 lg:order-2 space-y-6 lg:pl-12"
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <CheckSquare size={24} />
              </div>
              <h3 className="text-3xl font-black text-slate-900">Agile Project Management</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Keep your projects on track with powerful Kanban boards, Gantt charts, and sprint planning tools. Assign tasks, set deadlines, and monitor progress in real-time.
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 overflow-hidden">
            <motion.div
              className="space-y-6 lg:pr-12"
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <CalendarDays size={24} />
              </div>
              <h3 className="text-3xl font-black text-slate-900">Interactive Team Calendar</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Never miss a beat. See who's in the office, who's on leave, and upcoming company events in one unified view. Syncs seamlessly with Google Calendar and Outlook.
              </p>
            </motion.div>
            <motion.div
              className="relative"
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full" />
              <div className="relative bg-white p-6 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                {/* Calendar Mockup */}
                <div className="flex justify-between items-center mb-6">
                  <div className="w-32 h-6 bg-slate-200 rounded-full" />
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-100" />
                    <div className="w-8 h-8 rounded-lg bg-slate-100" />
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400">
                  <div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div key={i} className={`aspect-square rounded-lg border flex flex-col p-1 ${i === 12 ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 bg-slate-50'}`}>
                      <span className="text-xs font-medium text-slate-500">{i + 1}</span>
                      {i === 5 && <div className="mt-auto w-full h-1.5 bg-blue-400 rounded-full" />}
                      {i === 12 && <div className="mt-auto w-full h-1.5 bg-indigo-500 rounded-full" />}
                      {i === 18 && <div className="mt-auto w-full h-1.5 bg-rose-400 rounded-full" />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center overflow-hidden">
            <motion.div
              className="order-2 lg:order-1 relative"
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="absolute inset-0 bg-amber-500/10 blur-3xl rounded-full" />
              <div className="relative bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden flex h-80 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                {/* Chat Mockup */}
                <div className="w-1/3 bg-slate-50 border-r border-slate-100 p-4 flex flex-col gap-3">
                  <div className="w-full h-8 bg-slate-200 rounded-lg mb-2" />
                  {[1, 2, 3, 4].map(c => (
                    <div key={c} className="flex gap-3 items-center">
                      <div className="w-10 h-10 rounded-full bg-slate-200 shrink-0" />
                      <div className="flex-1">
                        <div className="w-1/2 h-3 bg-slate-200 rounded-full mb-1.5" />
                        <div className="w-3/4 h-2 bg-slate-100 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex-1 flex flex-col p-4 bg-white">
                  <div className="border-b border-slate-100 pb-3 mb-auto flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100" />
                    <div className="w-32 h-4 bg-slate-200 rounded-full" />
                  </div>
                  <div className="flex flex-col gap-4 mt-4">
                    <div className="self-start bg-slate-100 p-3 rounded-2xl rounded-tl-sm w-2/3 h-12" />
                    <div className="self-end bg-indigo-500 p-3 rounded-2xl rounded-tr-sm w-1/2 h-16 opacity-80" />
                  </div>
                  <div className="mt-auto pt-4">
                    <div className="w-full h-12 border border-slate-200 rounded-full bg-slate-50" />
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="order-1 lg:order-2 space-y-6 lg:pl-12"
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-3xl font-black text-slate-900">Seamless Communication</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Replace external chat apps with our built-in enterprise messaging. From direct messages to company-wide announcements, keep all work communications secure and centralized.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section id="features" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight">Everything you need to run your business</h2>
            <p className="text-xl text-slate-600 leading-relaxed">Replace your scattered tools with a unified suite that employees actually love using.</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <FeatureCard
              icon={<CalendarDays size={28} className="text-blue-600" />}
              title="Attendance & Time"
              desc="Geolocation tracking, live facial recognition, and automated timesheets to keep everyone accountable."
              color="bg-blue-100/50"
              borderColor="border-blue-100"
            />
            <FeatureCard
              icon={<Users size={28} className="text-purple-600" />}
              title="Leave Management"
              desc="Streamlined workflow for requesting and approving PTO, sick leaves, and custom holiday policies."
              color="bg-purple-100/50"
              borderColor="border-purple-100"
            />
            <FeatureCard
              icon={<CheckSquare size={28} className="text-emerald-600" />}
              title="Tasks & Projects"
              desc="Agile boards, task assignments, and progress tracking integrated directly with your staff data."
              color="bg-emerald-100/50"
              borderColor="border-emerald-100"
            />
            <FeatureCard
              icon={<BarChart3 size={28} className="text-amber-600" />}
              title="Advanced Analytics"
              desc="Real-time reports on employee performance, project profitability, and departmental metrics."
              color="bg-amber-100/50"
              borderColor="border-amber-100"
            />
            <FeatureCard
              icon={<Building2 size={28} className="text-indigo-600" />}
              title="Multi-Tenant Portals"
              desc="Dedicated secure spaces for admins, executives, employees, and even your external clients."
              color="bg-indigo-100/50"
              borderColor="border-indigo-100"
            />
            <FeatureCard
              icon={<ShieldCheck size={28} className="text-rose-600" />}
              title="Enterprise Security"
              desc="Role-based access control, encrypted data, and robust cloud infrastructure for peace of mind."
              color="bg-rose-100/50"
              borderColor="border-rose-100"
            />
          </motion.div>

          <motion.div
            className="mt-16 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
          >
            <Link href="/features" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
              Explore all features <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-32 bg-slate-50 border-y border-slate-200/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight">Loved by teams everywhere</h2>
            <p className="text-xl text-slate-600 leading-relaxed">Don't just take our word for it. See what our customers have to say.</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            {[
              { name: "Sarah Jenkins", role: "HR Director, TechFlow", quote: "Office Tracker One replaced 4 different tools we were using. The unified dashboard saves our team hours every week." },
              { name: "Michael Chen", role: "CEO, InnovateX", quote: "The facial recognition attendance system is a game changer for our hybrid team. No more buddy punching." },
              { name: "Emma Thompson", role: "Operations Lead, GrowthCorp", quote: "I was amazed at how quickly our team adopted it. The UI is incredibly intuitive and beautiful." }
            ].map((t, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/20 relative">
                <Quote className="absolute top-8 right-8 text-indigo-100 w-12 h-12" />
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} size={18} className="fill-amber-400" />)}
                </div>
                <p className="text-slate-700 font-medium text-lg leading-relaxed mb-8 relative z-10">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing Section ── */}
      <section id="pricing" className="py-32 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">Office Tracker One Pricing</h2>
            <p className="text-xl text-slate-400">Unlock more apps and features as your team grows.</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            {/* Starter */}
            <motion.div variants={fadeUp} className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🆓 Starter</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Perfect for startups getting started.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹0</span>
                <span className="text-slate-400">/mo</span>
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
              <Link href="/signup?plan=starter" className="block text-center w-full py-4 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Start Free
              </Link>
            </motion.div>

            {/* Pro */}
            <motion.div variants={fadeUp} className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-indigo-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">⭐ Professional</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">Best for growing companies.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹149</span>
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
              <Link href="/signup?plan=professional" className="block text-center w-full py-4 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/50 font-bold hover:bg-indigo-600 hover:text-white transition-colors">
                Start 14-Day Free Trial
              </Link>
            </motion.div>

            {/* Business */}
            <motion.div variants={fadeUp} className="bg-gradient-to-b from-indigo-600 to-indigo-900 rounded-3xl p-8 border border-indigo-500 relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-indigo-900/50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg">
                Most Popular
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🚀 Business</h3>
              <p className="text-indigo-200 text-sm mb-6 h-10">For companies managing multiple teams.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">₹299</span>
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
              <Link href="/signup?plan=business" className="block text-center w-full py-4 rounded-full bg-white text-indigo-900 font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Upgrade to Business
              </Link>
            </motion.div>

            {/* Enterprise */}
            <motion.div variants={fadeUp} className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 relative flex flex-col hover:border-slate-500 transition-colors">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">🏢 Enterprise</h3>
              <p className="text-slate-400 text-sm mb-6 h-10">For large organizations.</p>
              <div className="mb-6">
                <span className="text-5xl font-black">Custom</span>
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
              <Link href="/contact" className="block text-center w-full py-4 rounded-full bg-slate-700 text-white font-bold hover:bg-slate-600 transition-colors">
                Contact Sales
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="mt-16 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
          >
            <Link href="/pricing" className="inline-flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 transition-colors">
              View full feature comparison <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            <h2 className="text-4xl font-black text-slate-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-600">Have a different question? <Link href="/contact" className="text-indigo-600 hover:underline">Contact us</Link>.</p>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
          >
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={fadeUp} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left px-8 py-6 flex items-center justify-between font-bold text-lg text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  {faq.q}
                  <ChevronDown size={20} className={`text-slate-400 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="px-8 pb-6 text-slate-600 leading-relaxed bg-slate-50 border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-32 relative overflow-hidden bg-blue-50 border-y border-blue-100">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-8 tracking-tight">Ready to transform your workplace?</h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">Join thousands of companies using Office Tracker One to manage their teams effortlessly.</p>
          <Link
            href="/signup"
            className="px-10 py-5 rounded-full bg-indigo-600 text-white font-black text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:scale-105 inline-block"
          >
            Get Started for Free
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

function FeatureCard({ icon, title, desc, color, borderColor }: { icon: React.ReactNode, title: string, desc: string, color: string, borderColor: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className={`p-8 rounded-[32px] bg-slate-50 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 group hover:-translate-y-2`}
    >
      <div className={`w-14 h-14 rounded-2xl ${color} border ${borderColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
      <p className="text-slate-600 leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}
