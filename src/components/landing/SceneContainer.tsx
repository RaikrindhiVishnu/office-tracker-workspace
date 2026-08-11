"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Scene1Welcome from "./scenes/Scene1Welcome";
import Scene1bStatement from "./scenes/Scene1bStatement";
import Scene11DiagonalScroll from "./scenes/Scene11DiagonalScroll";
import Scene12CinematicSequence from "./scenes/Scene12CinematicSequence";
import Scene2CheckIn from "./scenes/Scene2CheckIn";
import Scene3Tasks from "./scenes/Scene3Tasks";
import Scene31BentoGrid from "./scenes/Scene31BentoGrid";
import Scene4Editorial from "./scenes/Scene4Editorial";
import Scene41NeueIntro from "./scenes/Scene41NeueIntro";
import Scene42NeueStory from "./scenes/Scene42NeueStory";
import Scene43NeueTransition from "./scenes/Scene43NeueTransition";
import Scene44NeueWorldwide from "./scenes/Scene44NeueWorldwide";
import Scene45NeueLanguages from "./scenes/Scene45NeueLanguages";
import Scene4Collaboration from "./scenes/Scene4Collaboration";
import Scene5Leave from "./scenes/Scene5Leave";
import Scene6Analytics from "./scenes/Scene6Analytics";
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
      {/* 
        To create a storytelling experience, we can give each scene a height of something like 150vh to 200vh
        and pin their content, or let them handle their own pinning. 
        We'll let each Scene component be self-contained.
      */}
      <Scene1Welcome isReady={isReady} />
      <Scene1bStatement />
      <Scene11DiagonalScroll />
      <Scene12CinematicSequence />
      <Scene2CheckIn />
      <Scene3Tasks />
      <Scene31BentoGrid />
      <Scene4Editorial />
      <Scene41NeueIntro />
      <Scene42NeueStory />
      <Scene43NeueTransition />
      <Scene44NeueWorldwide />
      <Scene45NeueLanguages />
      <Scene4Collaboration />
      <Scene5Leave />
      <Scene6Analytics />
      <Scene13Archive />
      <SceneStickyCards />
      <Scene14Wrapped />

      {/* Solid gap between the light Wrapped scene and the dark Growth scene */}
      <div className="w-full h-32 bg-[#050505]"></div>

      <Scene9Growth />
      <Scene10Hero />
      <LandingFooter />
    </div>
  );
}
