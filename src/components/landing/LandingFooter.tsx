import React from "react";
import Link from "next/link";

export default function LandingFooter() {
  return (
    <footer className="w-full bg-[#E32B66] text-[#1A1A1A] relative overflow-hidden font-sans pb-4">
      {/* 
        To achieve the "noisy" texture, we add a fixed grain overlay 
        or use a small repeating SVG data URI.
      */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10">
        {/* TOP SECTION: Grid Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b-2 border-[#1A1A1A]">

          {/* Column 1: Logo / Nav */}
          <div className="p-8 lg:p-12 border-b-2 md:border-b-0 md:border-r-2 border-[#1A1A1A] flex flex-col">
            <div className="flex items-center gap-4 mb-16">
              {/* Spinning star/circle logo thing */}
              <div className="w-20 h-20 border-2 border-[#1A1A1A] rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full text-[#1A1A1A] fill-current">
                  <path d="M50 10 L54 40 L85 25 L65 50 L85 75 L54 60 L50 90 L46 60 L15 75 L35 50 L15 25 L46 40 Z" />
                </svg>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-6 text-sm border-b border-[#1A1A1A] pb-2 uppercase tracking-tight">Navigation</h4>
              <ul className="flex flex-col gap-2 font-medium text-lg">
                <li><Link href="#" className="hover:italic transition-all">Story</Link></li>
                <li><Link href="#" className="hover:italic transition-all">In use</Link></li>
                <li><Link href="#" className="hover:italic transition-all">Features</Link></li>
                <li><Link href="#" className="hover:italic transition-all">Pricing</Link></li>
                <li><Link href="#" className="hover:italic transition-all">Languages</Link></li>
                <li><Link href="#" className="hover:italic transition-all">Integrations</Link></li>
                <li><Link href="#" className="hover:italic transition-all">Variants</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 2: Versions / Modules */}
          <div className="p-8 lg:p-12 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
            <h4 className="font-medium mb-6 text-sm border-b border-[#1A1A1A] pb-2 uppercase tracking-tight">Versions of Office Tracker</h4>
            <ul className="flex flex-col gap-2 font-medium text-lg">
              <li><Link href="#" className="hover:italic transition-all">Office Tracker Display</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Office Tracker Text</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Office Tracker Mono</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Office Tracker Squeezed</Link></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="p-8 lg:p-12 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1A1A1A]">
            <h4 className="font-medium mb-6 text-sm border-b border-[#1A1A1A] pb-2 uppercase tracking-tight">Company</h4>
            <ul className="flex flex-col gap-2 font-medium text-lg">
              <li><Link href="#" className="hover:italic transition-all">About us</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Our mission</Link></li>
              <li><Link href="#" className="hover:italic transition-all">FAQ</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Contact us</Link></li>
            </ul>
          </div>

          {/* Column 4: Socials */}
          <div className="p-8 lg:p-12">
            <h4 className="font-medium mb-6 text-sm border-b border-[#1A1A1A] pb-2 uppercase tracking-tight">Socials</h4>
            <ul className="flex flex-col gap-2 font-medium text-lg">
              <li><Link href="#" className="hover:italic transition-all">Instagram</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Twitter</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Youtube</Link></li>
              <li><Link href="#" className="hover:italic transition-all">Facebook</Link></li>
            </ul>
          </div>

        </div>

        {/* MASSIVE TYPOGRAPHY */}
        <div className="w-full flex items-center justify-center overflow-hidden py-12 lg:py-20 border-b-2 border-[#1A1A1A]">
          <h1 className="text-[12vw] font-black tracking-tighter leading-none text-[#1A1A1A] whitespace-nowrap px-4">
            Office Tracker
          </h1>
        </div>

        {/* BOTTOM CREDITS */}
        <div className="flex flex-col md:flex-row justify-between px-8 lg:px-12 py-4 text-sm font-medium">
          <div>All rights reserved Office Tracker</div>
          <div>Site by Your Design Team</div>
        </div>

      </div>
    </footer>
  );
}
