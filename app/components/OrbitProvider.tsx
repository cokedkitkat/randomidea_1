"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../lib/useReducedMotion";

type Ctx = {
  /** The loading screen has lifted. The hero can start. */
  ready: boolean;
  setReady: (v: boolean) => void;
  /** Smooth-scroll engine (null while reduced motion is on). */
  lenis: React.MutableRefObject<Lenis | null>;
};

const OrbitContext = createContext<Ctx | null>(null);

export function useOrbit() {
  const ctx = useContext(OrbitContext);
  if (!ctx) throw new Error("useOrbit must be used inside OrbitProvider");
  return ctx;
}

/** Smooth scrolling (Lenis) wired into GSAP's ScrollTrigger, plus the "loading finished" flag. */
export default function OrbitProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reduced) return;

    const instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
    instance.stop();
    lenis.current = instance;
    document.documentElement.classList.add("has-cursor");

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
      document.documentElement.classList.remove("has-cursor");
    };
  }, [reduced]);

  useEffect(() => {
    if (ready) lenis.current?.start();
  }, [ready]);

  const value = useMemo(() => ({ ready, setReady, lenis }), [ready]);
  return <OrbitContext.Provider value={value}>{children}</OrbitContext.Provider>;
}
