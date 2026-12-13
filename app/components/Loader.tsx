"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useOrbit } from "./OrbitProvider";
import { useReducedMotion } from "../lib/useReducedMotion";

/** Full-screen black intro. Counts up, then lifts away like a curtain. */
export default function Loader() {
  const { setReady } = useOrbit();
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced) {
      el.style.display = "none";
      setReady(true);
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(words.current, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "power4.out" }, 0.1)
        .to(
          counter,
          {
            v: 100,
            duration: 2.1,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v));
            },
          },
          0,
        )
        .to(count.current, { yPercent: -110, duration: 0.55, ease: "power3.in" }, 2.2)
        .to(words.current, { yPercent: -110, duration: 0.55, ease: "power3.in" }, 2.2)
        .call(() => setReady(true), undefined, 2.55)
        .to(el, { yPercent: -100, duration: 1.15, ease: "power4.inOut" }, 2.5)
        .set(el, { display: "none" });

      // Wait for the fonts so the numbers never jump.
      document.fonts.ready.then(() => tl.play());
    }, el);

    return () => ctx.revert();
  }, [reduced, setReady]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-[4vw] py-[4vw] text-white"
    >
      <span className="mask text-[clamp(0.9rem,1.2vw,1.1rem)] font-semibold">
        <span ref={words}>Waking up the companions</span>
      </span>
      <span className="mask self-end">
        <span
          ref={count}
          className="display block text-[clamp(9rem,32vw,30rem)] tabular-nums"
          style={{ lineHeight: 0.8 }}
        >
          0
        </span>
      </span>
    </div>
  );
}
