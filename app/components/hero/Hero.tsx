"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useOrbit } from "../OrbitProvider";
import { useReducedMotion } from "../../lib/useReducedMotion";
import StaticOrbs from "./StaticOrbs";

const OrbScene = dynamic(() => import("./OrbScene"), { ssr: false });

export default function Hero() {
  const { ready } = useOrbit();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const notWrap = useRef<HTMLSpanElement>(null);
  const notInner = useRef<HTMLSpanElement>(null);
  const extras = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  const [active, setActive] = useState(true);
  const [webgl, setWebgl] = useState<boolean | null>(null);

  // Can this device draw 3D at all?
  useEffect(() => {
    const c = document.createElement("canvas");
    setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
  }, []);

  // Stop drawing 3D while the hero is off screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Start hidden, so the loading screen lifts onto an empty stage.
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-line]", { yPercent: 115 });
      gsap.set(heading.current, { color: "#8e8e9c" });
      gsap.set(extras.current, { opacity: 0, y: 16 });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  // As you scroll away, the hero sinks back while the next sheet slides over it.
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(content.current, {
        yPercent: 14,
        scale: 0.96,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  // "You're alone." turns into "You're not alone."
  useEffect(() => {
    if (!ready) return;
    const wrap = notWrap.current;
    const inner = notInner.current;
    if (!wrap || !inner) return;

    if (reduced) {
      wrap.style.width = "auto";
      setGo(true);
      return;
    }

    const ctx = gsap.context(() => {
      const full = inner.scrollWidth;
      const tl = gsap.timeline();
      tl.to("[data-line]", { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12 }, 0.2)
        .call(() => setGo(true), undefined, 0.9)
        .set(inner, { yPercent: 115 }, 0)
        .to(wrap, { width: full, duration: 0.8, ease: "power4.inOut" }, 2.4)
        .to(inner, { yPercent: 0, duration: 0.8, ease: "power4.out" }, 2.55)
        .to(heading.current, { color: "#09090b", duration: 0.8, ease: "power2.out" }, 2.4)
        .set(wrap, { width: "auto" })
        .to(extras.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 2.9);
    }, section);
    return () => ctx.revert();
  }, [ready, reduced]);

  return (
    <section ref={section} id="top" className="relative h-[calc(100svh+3rem)] min-h-[668px] overflow-hidden bg-paper">
      <div className="absolute inset-0">
        {webgl && !reduced ? <OrbScene go={go} active={active} /> : <StaticOrbs />}
      </div>

      <div ref={content} className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-[4vw] pb-[calc(5vh+3.5rem)]">
        <div ref={extras} className="mb-[3vh] flex items-end justify-between gap-6">
          <p className="max-w-[22rem] text-[clamp(1rem,1.3vw,1.2rem)] font-medium leading-snug">
            Six AI companions to talk to, play chess with, and unwind with. Awake when you are.
          </p>
          <p className="hidden items-center gap-3 text-sm font-semibold sm:flex">
            Scroll to explore
            <span className="h-px w-14 origin-left bg-ink" style={{ animation: "cue 2.2s ease-in-out infinite" }} />
          </p>
          
        </div>

        <h1
          ref={heading}
          aria-label="You're not alone."
          className="display text-[clamp(3rem,8.2vw,9.5rem)]"
          style={{ lineHeight: 0.9 }}
        >
          <span aria-hidden="true" className="block">
            <span className="mask">
              <span data-line>You&apos;re</span>
            </span>
          </span>
          <span aria-hidden="true" className="block">
            <span ref={notWrap} className="mask" style={{ width: 0 }}>
              <span ref={notInner}>not&nbsp;</span>
            </span>
            <span className="mask">
              <span data-line>alone.</span>
            </span>
          </span>
        </h1>
      </div>
    </section>
  );
}
