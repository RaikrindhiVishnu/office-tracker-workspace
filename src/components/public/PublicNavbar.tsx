"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getRoleRedirect } from "@/lib/roleRouting";

export default function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
        ? "-translate-y-full opacity-0 pointer-events-none"
        : "translate-y-0 opacity-100 bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-600/20">
            <Building2 size={22} />
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight hidden sm:block">
            Office Tracker One
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-slate-600">
          <Link href="/features" className="hover:text-indigo-600 transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-indigo-600 transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-indigo-600 transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden sm:block text-sm font-semibold text-slate-700 hover:text-indigo-600 transition-colors">
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
          >
            Start free trial <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
