"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "../../lib/useGSAP";
import { companions } from "../../lib/companions";
import { toggleSound, useSoundOn } from "../../lib/sound";
import { useOrbit } from "../OrbitProvider";

const words =
  "At 2 a.m. you don't need a perfect answer. You need someone who answers. So we built six, and every one of them is awake.".split(" ");

export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const { lenis } = useOrbit();
  const soundOn = useSoundOn();

  useGSAP(
    (reduced) => {
      if (reduced) return;
      const spans = gsap.utils.toArray<HTMLElement>("[data-w]", root.current);
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root.current);
      gsap.set(spans, { opacity: 0.16 });
      gsap.set(dots, { scale: 0.35, opacity: 0.3 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=170%", scrub: 0.6, pin: true },
      });
      tl.to(spans, { opacity: 1, stagger: 0.12, ease: "none", duration: 1 }, 0);
      tl.to(dots, { scale: 1, opacity: 1, stagger: 0.7, ease: "back.out(2)", duration: 0.6 }, spans.length * 0.12 * 0.55);
    },
    root,
  );

  return (
    <section ref={root} className="relative z-10 -mt-12 flex min-h-[100svh] items-center rounded-t-[3rem] bg-ink px-[4vw] py-24 text-white">
      <div className="mx-auto w-full max-w-[1500px]">
        <p className="display text-[clamp(2.2rem,6.4vw,6.6rem)]" style={{ lineHeight: 0.98, letterSpacing: "-0.03em" }}>
          {words.map((w, i) => (
            <span key={i} data-w className="inline-block pr-[0.22em]">
              {w}
            </span>
          ))}
        </p>
        <div className="mt-14 flex gap-3 sm:gap-5" aria-hidden="true">
          {companions.map((c) => (
            <span
              key={c.id}
              data-dot
              className="ball block h-[clamp(2rem,5vw,4.2rem)] w-[clamp(2rem,5vw,4.2rem)]"
              style={{ ["--c" as string]: c.color }}
            />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="#companions"
            data-cursor=""
            onClick={(e) => {
              e.preventDefault();
              const t = document.querySelector("#companions");
              if (t && lenis.current) lenis.current.scrollTo(t as HTMLElement, { duration: 1.6 });
              else t?.scrollIntoView();
            }}
            className="rounded-full bg-white px-7 py-3 text-lg font-bold text-ink"
          >
            Meet the six
          </a>
          <button
            type="button"
            onClick={toggleSound}
            data-cursor=""
            className="rounded-full border-2 border-white px-7 py-3 text-lg font-bold"
          >
            {soundOn ? "Stop the sound" : "Play the sound"}
          </button>
        </div>
      </div>
    </section>
  );
}
