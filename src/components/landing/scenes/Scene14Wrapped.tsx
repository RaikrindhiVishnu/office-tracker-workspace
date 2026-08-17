"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Dummy Avatar images
const avatars = [
  "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  "https://i.pravatar.cc/150?u=a04258114e29026702d",
  "https://i.pravatar.cc/150?u=a048581f4e29026701d",
  "https://i.pravatar.cc/150?u=a042581f4e29026704e",
  "https://i.pravatar.cc/150?u=a042581f4e29026704f",
];

const leaderboardData = [
  { name: "Rahul", score: 68152, width: "100%", avatar: avatars[0] },
  { name: "Vishnu", score: 62186, width: "90%", avatar: avatars[1] },
  { name: "George", score: 34127, width: "55%", avatar: avatars[2] },
  { name: "Ethan", score: 12813, width: "25%", avatar: avatars[3] },
  { name: "Sisse", score: 9909, width: "18%", avatar: avatars[4] },
  { name: "Thais", score: 5319, width: "10%", avatar: avatars[5] },
];

export default function Scene14Wrapped() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Section refs
  const sec1RadarRef = useRef<HTMLDivElement>(null);
  const sec2PartyRef = useRef<HTMLDivElement>(null);
  const sec3IntroRef = useRef<HTMLDivElement>(null);
  const sec4ClusterRef = useRef<HTMLDivElement>(null);
  const sec5LeaderboardRef = useRef<HTMLDivElement>(null);

  // Animation elements refs
  const radarCirclesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1000%", // Increased scroll distance for more "scroll time"
          pin: true,
          scrub: 1,
        }
      });

      // Initially show Sec1
      gsap.set([sec2PartyRef.current, sec3IntroRef.current, sec4ClusterRef.current, sec5LeaderboardRef.current], { opacity: 0, pointerEvents: 'none' });
      gsap.set(sec1RadarRef.current, { opacity: 1, pointerEvents: 'auto' });

      // Animate Radar (Sec 1)
      tl.fromTo(".radar-circle",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1, ease: "back.out(1.2)", duration: 1 }
      );
      tl.fromTo(".radar-avatar",
        { scale: 0, opacity: 0, rotation: -90 },
        { scale: 1, opacity: 1, rotation: 0, stagger: 0.1, ease: "back.out(1.5)", duration: 1 },
        "-=0.5"
      );

      tl.to({}, { duration: 1 }); // DELAY (Hold Screen 1)

      // Transition to Sec 2 (Party Stats)
      tl.to(sec1RadarRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      tl.to(sec2PartyRef.current, { opacity: 1, duration: 0.5, pointerEvents: 'auto' }, "-=0.25");
      tl.fromTo(".party-number", { scale: 0.5, opacity: 0, y: 50 }, { scale: 1, opacity: 1, y: 0, duration: 1, ease: "power3.out" });
      tl.fromTo(".party-avatar",
        { scale: 0, y: 100 },
        { scale: 1, y: 0, stagger: 0.1, duration: 1, ease: "back.out(1.5)" },
        "-=0.5"
      );

      tl.to({}, { duration: 1 }); // DELAY (Hold Screen 2)

      // Transition to Sec 3 (Light Intro)
      tl.to(sec2PartyRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      tl.to(sec3IntroRef.current, { opacity: 1, duration: 0.5, pointerEvents: 'auto' }, "-=0.25");
      tl.fromTo(".intro-text-1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 });
      tl.fromTo(".intro-text-2", { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.2)" }, "-=0.4");
      tl.fromTo(".intro-bars", { y: "100%" }, { y: "0%", duration: 1, ease: "power3.out" }, "-=0.5");

      tl.to({}, { duration: 1 }); // DELAY (Hold Screen 3)

      // Transition to Sec 4 (Cluster)
      tl.to(sec3IntroRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      tl.to(sec4ClusterRef.current, { opacity: 1, duration: 0.5, pointerEvents: 'auto' }, "-=0.25");
      tl.fromTo(".cluster-title", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.5)" });
      tl.fromTo(".cluster-avatar",
        { scale: 0, x: (i) => (Math.random() - 0.5) * 500, y: (i) => (Math.random() - 0.5) * 500 },
        { scale: 1, x: 0, y: 0, stagger: 0.05, duration: 1, ease: "power3.out" },
        "-=0.5"
      );

      tl.to({}, { duration: 1 }); // DELAY (Hold Screen 4)

      // Transition to Sec 5 (Leaderboard Bars)
      tl.to(sec4ClusterRef.current, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      tl.to(sec5LeaderboardRef.current, { opacity: 1, duration: 0.5, pointerEvents: 'auto' }, "-=0.25");
      tl.fromTo(".leaderboard-title", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5 });

      // Animate bars growing
      leaderboardData.forEach((_, i) => {
        const targetWidth = leaderboardData[i].width;

        tl.to(`.lb-bar-${i}`, { width: targetWidth, duration: 0.8, ease: "power2.out" }, i === 0 ? undefined : "-=0.6");
        tl.to(`.lb-bar-text-container-${i}`, { width: targetWidth, duration: 0.8, ease: "power2.out" }, "<");
        tl.to(`.lb-avatar-${i}`, { left: `calc(${targetWidth} - 64px)`, duration: 0.8, ease: "power2.out" }, "<");

        tl.fromTo(`.lb-text-${i}`,
          { opacity: 0 },
          { opacity: 1, duration: 0.3 },
          "<0.2"
        );
      });

      tl.to({}, { duration: 1.5 }); // DELAY (Hold final Screen 5 longer before unpinning)

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden font-sans bg-[#1A1A1A]">

      {/* ================= SECTION 1: RADAR (Dark) ================= */}
      <div ref={sec1RadarRef} className="absolute inset-0 flex items-center justify-center bg-[#1A1A1A] text-white">



        {/* Concentric Circles */}
        <div ref={radarCirclesRef} className="relative w-[80vw] max-w-[600px] aspect-square flex items-center justify-center">
          {[100, 80, 60, 40, 20].map((size, i) => (
            <div
              key={i}
              className="radar-circle absolute rounded-full border-[3px] border-white/80"
              style={{ width: `${size}%`, height: `${size}%` }}
            />
          ))}

          {/* Center text / logo */}
          <div className="radar-circle absolute text-2xl font-black tracking-tighter">OFFICE</div>

          {/* Orbiting Avatars (Positioned statically for the layout, animated in) */}
          <div className="radar-avatar absolute top-[10%] right-[20%] w-16 h-16 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src={avatars[0]} alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="radar-avatar absolute bottom-[20%] right-[10%] w-20 h-20 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src={avatars[1]} alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="radar-avatar absolute top-[40%] left-[30%] w-12 h-12 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src={avatars[2]} alt="avatar" className="w-full h-full object-cover" />
          </div>
          <div className="radar-avatar absolute bottom-[40%] left-[45%] w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src={avatars[3]} alt="avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* ================= SECTION 2: PARTY STATS (Dark) ================= */}
      <div ref={sec2PartyRef} className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A1A1A] text-white">


        <div className="party-number text-[4rem] sm:text-[8rem] font-black tracking-tighter flex items-center mb-8 sm:mb-10 text-[#95D829]">
          5 <span className="text-white/20 mx-4 font-light">|</span> 10
        </div>

        <div className="relative w-full max-w-[600px] h-[300px]">
          {/* Abstract background blobs */}
          <div className="absolute -bottom-20 -left-10 w-40 h-40 bg-[#95D829]/20 rounded-full blur-3xl" />

          <div className="party-avatar absolute top-[10%] left-[20%] text-center">
            <div className="w-24 h-24 rounded-full border-2 border-white overflow-hidden mx-auto mb-2"><img src={avatars[4]} alt="a" /></div>
            <span className="font-bold">Rahul</span>
          </div>
          <div className="party-avatar absolute top-[0%] right-[20%] text-center">
            <div className="relative w-28 h-28 rounded-full border-2 border-white overflow-hidden mx-auto mb-2">
              <img src={avatars[1]} alt="a" />
              <div className="absolute -top-2 -right-2 bg-black rounded-full p-1"><span className="text-xl">👑</span></div>
            </div>
            <span className="font-bold">Vishnu</span>
          </div>

        </div>
      </div>

      {/* ================= SECTION 3: TEXT INTRO (Light) ================= */}
      <div ref={sec3IntroRef} className="absolute inset-0 flex flex-col items-center justify-center bg-[#EBEBE6] text-white">


        <h1 className="intro-text-1 text-[4rem] md:text-[6rem] font-black tracking-tighter leading-[0.9] text-center max-w-[80vw]">
          Think you're the most active in
        </h1>
        <div className="intro-text-2 mt-4 bg-[#1A1A1A] text-[#EBEBE6] px-8 py-2 text-[3rem] md:text-[5rem] font-black tracking-tighter rounded-sm">
          ✨ OFFICE TRACKER ✨ ?
        </div>

        <p className="intro-text-1 mt-12 text-xl tracking-widest uppercase font-medium">
          Let's see the numbers.
        </p>

        {/* Abstract striped bars at bottom */}
        <div className="intro-bars absolute bottom-0 right-10 w-[40vw] h-[30vh] flex gap-2 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className={`flex-1 h-full ${i % 2 === 0 ? 'bg-[#1A1A1A]' : 'bg-[#95D829]'}`} style={{ height: `${100 - (i * 5)}%`, marginTop: 'auto' }} />
          ))}
        </div>
      </div>

      {/* ================= SECTION 4: CLUSTER (Light) ================= */}
      <div ref={sec4ClusterRef} className="absolute inset-0 flex flex-col items-center justify-center bg-[#EBEBE6] text-white">


        <div className="relative w-[80vw] h-[80vh] flex flex-col items-center justify-center">
          {/* Abstract circles background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
            <div className="w-[80%] aspect-square border border-white/10 rounded-full absolute" />
            <div className="w-[120%] aspect-square border border-white/10 rounded-full absolute -top-1/4 -right-1/4" />
          </div>

          <h1 className="cluster-title text-[3rem] sm:text-[5rem] font-black tracking-tighter leading-[0.9] text-center bg-[#95D829] px-4 sm:px-6 py-2 mb-6 sm:mb-10 z-10">
            Who contributed the most?
          </h1>

          <div className="relative w-[300px] h-[200px] flex items-center justify-center z-20">
            <div className="cluster-avatar absolute left-0 top-0 w-24 h-24 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-10 shadow-xl"><img src={avatars[0]} alt="a" /></div>
            <div className="cluster-avatar absolute left-16 -top-10 w-28 h-28 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-20 shadow-xl"><img src={avatars[1]} alt="a" /></div>
            <div className="cluster-avatar absolute right-16 -top-4 w-24 h-24 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-30 shadow-xl"><img src={avatars[2]} alt="a" /></div>
            <div className="cluster-avatar absolute right-0 top-10 w-20 h-20 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-10 shadow-xl"><img src={avatars[3]} alt="a" /></div>
            <div className="cluster-avatar absolute left-10 bottom-0 w-24 h-24 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-40 shadow-xl"><img src={avatars[4]} alt="a" /></div>
            <div className="cluster-avatar absolute right-10 bottom-0 w-24 h-24 rounded-full border-4 border-[#EBEBE6] overflow-hidden z-40 shadow-xl"><img src={avatars[5]} alt="a" /></div>
          </div>
        </div>
      </div>

      {/* ================= SECTION 5: LEADERBOARD BARS (Light) ================= */}
      <div ref={sec5LeaderboardRef} className="absolute inset-0 flex flex-col items-center bg-[#EBEBE6] text-white pt-20 pb-10 px-8 md:px-20 overflow-hidden">


        <h1 className="leaderboard-title text-[2rem] md:text-[3.5rem] font-black tracking-tighter text-center leading-none mb-4 z-20 relative">
          Most Tasks<br />Completed
        </h1>

        <div className="w-full max-w-3xl flex flex-col gap-2 md:gap-4 z-20 mt-2">
          {leaderboardData.map((item, i) => (
            <div key={i} className="relative h-10 md:h-14 w-full mb-1">
              {/* Expanding Bar Background */}
              <div
                className={`lb-bar-${i} absolute top-0 left-0 h-full bg-[#95D829] border-2 border-l-4 border-white/10`}
                style={{ width: "70px" }} // Initial collapsed width
              />

              {/* Text Container (Masks the text) */}
              <div
                className={`lb-bar-text-container-${i} absolute top-0 left-0 h-full overflow-hidden`}
                style={{ width: "70px" }}
              >
                <span
                  className={`lb-text-${i} absolute left-4 top-1/2 -translate-y-1/2 text-[2rem] md:text-[3rem] font-black tracking-tighter text-[#EBEBE6] whitespace-nowrap pointer-events-none`}
                  style={{ WebkitTextStroke: "2px #1A1A1A", color: "transparent" }}
                >
                  {item.score.toLocaleString()}
                </span>
              </div>

              {/* Avatar Badge (Pinned to the left initially, animates right) */}
              <div
                className={`lb-avatar-${i} absolute bottom-0 left-0 flex flex-col items-center bg-[#1A1A1A] rounded-t-full pt-2 px-1 h-auto justify-end w-[60px] border-2 border-white/10 z-10`}
                style={{ left: "10px" }} // Initial position
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#EBEBE6] mb-1">
                  <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-white text-[9px] font-bold pb-1 truncate w-full text-center">{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative background shape */}
        <div className="absolute -bottom-20 -right-20 w-[60vw] aspect-square rounded-full border-[1px] border-white/10 opacity-20 pointer-events-none" />
      </div>

    </div>
  );
}
