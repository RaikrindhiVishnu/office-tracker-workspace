"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Zap, CheckCircle2 } from "lucide-react";

export default function Scene10Hero() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
        }
      });

      // Initial State
      gsap.set(containerRef.current, { scale: 2, opacity: 0 });
      gsap.set(textRef.current, { y: 50, opacity: 0 });

      // Animations
      tl.to(containerRef.current, { scale: 1, opacity: 1, duration: 2, ease: "power2.out" })
        .to(textRef.current, { y: 0, opacity: 1, duration: 1 }, "-=1");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full"><div ref={triggerRef} className="w-full"><section ref={sectionRef} className="h-screen w-full bg-[#030305] relative overflow-hidden flex items-center justify-center">

      {/* Background active office mockup */}
      <div ref={containerRef} className="absolute inset-0 z-0 opacity-20 pointer-events-none flex items-center justify-center">
        {/* A massive grid of dots to represent the network/city */}
        <div className="w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-[#030305] to-[#030305]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIiBmaWxsPSIjNGY0ZjZmIiBvcGFjaXR5PSIwLjUiLz4KPC9zdmc+')] opacity-30" />

        {/* Abstract moving elements */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-indigo-500/30 rounded-full blur-xl"
            style={{
              width: (i * 17) % 100 + 50,
              height: (i * 23) % 100 + 50,
              top: `${(i * 11) % 100}%`,
              left: `${(i * 31) % 100}%`,
              animation: `float ${(i * 7) % 10 + 10}s infinite alternate ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Final CTA */}
      <div ref={textRef} className="relative z-10 max-w-4xl w-full px-6 text-center">

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111]/10 border border-white/20 text-white/80 text-sm font-bold shadow-sm mb-8">
          <Zap size={16} className="fill-white/80" />
          The Future of Work is Here
        </div>

        <h1 className="text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-8">
          Transform Your <span className="text-white">Workplace</span> Today.
        </h1>

        <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
          Join thousands of companies using Office Tracker to automate HR, boost productivity, and bring their teams closer together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/signup"
            className="px-8 py-4 rounded-full bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all shadow-[0_0_40px_rgba(79,70,229,0.4)] w-full sm:w-auto flex items-center justify-center gap-2 group"
          >
            Start 14-day free trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-full bg-[#111111]/5 text-white font-bold text-lg border border-white/10 hover:bg-[#111111]/10 transition-all w-full sm:w-auto"
          >
            Book a Demo
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 text-sm font-semibold text-white/40">
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required</div>
          <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Cancel anytime</div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes float {
          0% { transform: translate(0px, 0px) scale(1); }
          100% { transform: translate(30px, -40px) scale(1.2); }
        }
      `}} />
        </section>
      </div>
    </div>
  );
}
