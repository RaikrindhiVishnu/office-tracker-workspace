import Link from "next/link";
import { Building2, Twitter, Linkedin, Github, Instagram } from "lucide-react";

export default function PublicFooter() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-24 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-12 mb-16">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
                <Building2 size={24} />
              </div>
              <span className="font-black text-white text-2xl tracking-tight">Office Tracker</span>
            </div>
            <p className="text-slate-400 mb-8 max-w-xs leading-relaxed">
              The next-generation HR platform that brings your entire company together in one beautiful, lightning-fast workspace.
            </p>
            <div className="flex gap-4">
              {/* Social Icons */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
            </div>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Product</h4>
            <ul className="space-y-4">
              <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/integrations" className="hover:text-white transition-colors">Integrations</Link></li>
              <li><Link href="/changelog" className="hover:text-white transition-colors">Changelog</Link></li>
              <li><Link href="/roadmap" className="hover:text-white transition-colors flex items-center gap-2">Roadmap <span className="bg-indigo-500/20 text-indigo-400 text-[10px] px-1.5 py-0.5 rounded font-bold">NEW</span></Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/partners" className="hover:text-white transition-colors">Partners</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Resources</h4>
            <ul className="space-y-4">
              <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/guides" className="hover:text-white transition-colors">Guides</Link></li>
              <li><Link href="/api" className="hover:text-white transition-colors">API Reference</Link></li>
              <li><Link href="/community" className="hover:text-white transition-colors">Community</Link></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white font-bold mb-6 text-sm tracking-wide">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/security" className="hover:text-white transition-colors">Security</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/dpa" className="hover:text-white transition-colors">DPA</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm font-medium">© {new Date().getFullYear()} Office Tracker One Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm font-medium items-center">
            <div className="flex items-center gap-2 border-r border-slate-800 pr-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              All systems operational
            </div>
            <select className="bg-transparent border-none outline-none font-medium text-slate-400 cursor-pointer hover:text-white transition-colors">
              <option>English (US)</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
