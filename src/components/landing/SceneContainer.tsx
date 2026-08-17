"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene0AwwwardsHero from "./scenes/Scene0AwwwardsHero";
import Scene1Welcome from "./scenes/Scene1Welcome";
import Scene1bStatement from "./scenes/Scene1bStatement";
import Scene1cImageReveal from "./scenes/Scene1cImageReveal";
import Scene11DiagonalScroll from "./scenes/Scene11DiagonalScroll";
import Scene12CinematicSequence from "./scenes/Scene12CinematicSequence";
import Scene2CheckIn from "./scenes/Scene2CheckIn";
// import Scene3Tasks from "./scenes/Scene3Tasks";
import Scene31BentoGrid from "./scenes/Scene31BentoGrid";
import Scene4Editorial from "./scenes/Scene4Editorial";
import Scene41NeueIntro from "./scenes/Scene41NeueIntro";
import Scene42NeueStory from "./scenes/Scene42NeueStory";
import Scene43NeueTransition from "./scenes/Scene43NeueTransition";
import Scene44NeueWorldwide from "./scenes/Scene44NeueWorldwide";
import Scene45NeueLanguages from "./scenes/Scene45NeueLanguages";
import Scene4Collaboration from "./scenes/Scene4Collaboration";
// import Scene5Leave from "./scenes/Scene5Leave";
import Scene6Analytics from "./scenes/Scene6Analytics";
import Scene7Assistant from "./scenes/Scene7Assistant";
import Scene8MobileApp from "./scenes/Scene8MobileApp";
import Scene9Growth from "./scenes/Scene9Growth";
import Scene10Hero from "./scenes/Scene10Hero";
import Scene13Archive from "./scenes/Scene13Archive";
import Scene14Wrapped from "./scenes/Scene14Wrapped";
import SceneStickyCards from "./scenes/SceneStickyCards";

import LandingFooter from "./LandingFooter";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SceneContainerProps {
  isReady?: boolean;
}

export default function SceneContainer({ isReady = true }: SceneContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Global GSAP ScrollTrigger management to fix React bottom-up mounting overlaps
  useEffect(() => {
    // Wait a tick for all child components to register their ScrollTriggers
    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(timer);
  }, [isReady]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Introduction */}
      <Scene0AwwwardsHero isReady={isReady} />
      <Scene1Welcome isReady={isReady} />
      <Scene1bStatement />
      <Scene1cImageReveal />
      
      {/* Core Features */}
      {/* <Scene2CheckIn /> */}
      {/* <Scene3Tasks /> */}
      <Scene31BentoGrid />
      
      {/* Interactive Archive & Sticky Cards */}
      <Scene13Archive />
      <SceneStickyCards />
      
      {/* Editorial & Global Scale */}
      {/* <Scene4Editorial /> */}
      <Scene41NeueIntro />
      <Scene42NeueStory />
      <Scene43NeueTransition />
      <Scene44NeueWorldwide />
      <Scene45NeueLanguages />
      {/* <Scene4Collaboration /> */}
      {/* <Scene5Leave /> */}
      
      {/* Insights */}
      <Scene6Analytics />
      {/* <Scene7Assistant /> */}
      {/* <Scene8MobileApp /> */}

      {/* Advanced Sequences & Story */}
      <div data-bg-color="#050505" className="bg-[#050505]">
        <Scene9Growth />
        <Scene10Hero />
      </div>

      {/* <Scene11DiagonalScroll /> */}
      <Scene12CinematicSequence />
      {/* <Scene14Wrapped /> */}

      <LandingFooter />
    </div>
  );
}
