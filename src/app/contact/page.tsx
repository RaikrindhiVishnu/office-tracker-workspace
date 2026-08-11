"use client";

import { motion } from "framer-motion";
import PublicNavbar from "@/components/public/PublicNavbar";
import PublicFooter from "@/components/public/PublicFooter";
import { Mail, MapPin, Phone, MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: "", email: "", company: "", message: "" });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/30">
      <PublicNavbar />
      
      {/* ── Header ── */}
      <section className="pt-40 pb-20 relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
             <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm mb-6 block">Contact Us</span>
          </motion.div>
          <motion.h1 
            className="text-5xl lg:text-7xl font-black tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Let's start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">conversation</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Whether you have a question about features, pricing, need a demo, or anything else, our team is ready to answer all your questions.
          </motion.p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-12">
               <div>
                 <h2 className="text-3xl font-black text-slate-900 mb-6">Get in touch</h2>
                 <p className="text-lg text-slate-600 leading-relaxed">
                   Fill out the form and our team will get back to you within 24 hours. If you need immediate assistance, please use the live chat in the bottom right corner.
                 </p>
               </div>
               
               <div className="space-y-8">
                 <div className="flex items-start gap-6">
                   <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                     <Mail size={24} />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 mb-1">Email</h3>
                     <p className="text-slate-600 mb-2">Our friendly team is here to help.</p>
                     <a href="mailto:hello@officetrackerone.com" className="text-indigo-600 font-medium hover:underline">hello@officetrackerone.com</a>
                   </div>
                 </div>
                 
                 <div className="flex items-start gap-6">
                   <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                     <MapPin size={24} />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 mb-1">Office</h3>
                     <p className="text-slate-600 mb-2">Come say hello at our HQ.</p>
                     <p className="text-indigo-600 font-medium">100 Innovation Way<br/>San Francisco, CA 94105</p>
                   </div>
                 </div>
                 
                 <div className="flex items-start gap-6">
                   <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                     <Phone size={24} />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold text-slate-900 mb-1">Phone</h3>
                     <p className="text-slate-600 mb-2">Mon-Fri from 8am to 5pm.</p>
                     <a href="tel:+15551234567" className="text-indigo-600 font-medium hover:underline">+1 (555) 123-4567</a>
                   </div>
                 </div>
               </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-2xl shadow-slate-200/50 relative">
              {isSubmitted ? (
                <div className="absolute inset-0 bg-white rounded-[2rem] flex flex-col items-center justify-center p-10 text-center">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                    <MessageSquare size={32} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">Message Sent!</h3>
                  <p className="text-slate-600">Thanks for reaching out. One of our specialists will get back to you shortly.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900">First Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                        placeholder="Jane"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-900">Last Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900">Company Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900">How can we help?</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 outline-none transition-all resize-none"
                      placeholder="Tell us a little about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 group"
                  >
                    Send Message <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Quick Link ── */}
      <section className="py-24 border-t border-slate-200 bg-white">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black text-slate-900 mb-6">Looking for quick answers?</h2>
            <p className="text-lg text-slate-600 mb-8">We might have already answered your question in our FAQ section.</p>
            <Link href="/#faq" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-700 transition-colors text-lg">
               Read our FAQ <ArrowRight size={20} />
            </Link>
         </div>
      </section>

      <PublicFooter />
    </div>
  );
}
