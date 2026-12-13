"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "../../lib/useGSAP";
import { companions } from "../../lib/companions";
import RevealText from "../ui/RevealText";

const bubbles = [
  { c: 0, who: "you", x: 6, y: 6, speed: 90 },
  { c: 0, who: "them", x: 30, y: 20, speed: 140 },
  { c: 1, who: "you", x: 62, y: 34, speed: 60 },
  { c: 1, who: "them", x: 40, y: 50, speed: 120 },
  { c: 2, who: "you", x: 8, y: 64, speed: 100 },
  { c: 2, who: "them", x: 55, y: 78, speed: 70 },
] as const;

export default function Whispers() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (reduced) => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const s = Number(el.dataset.drift);
        gsap.fromTo(el, { y: s }, { y: -s, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    root,
  );

  return (
    <section ref={root} className="relative z-20 -mt-12 overflow-hidden rounded-t-[3rem] bg-ink px-[4vw] py-[18vh] text-white">
      <div className="mx-auto grid max-w-[1500px] gap-16 min-[900px]:grid-cols-[1fr_1.2fr]">
        <div className="min-[900px]:sticky min-[900px]:top-[22vh] min-[900px]:self-start">
          <RevealText lines={["Always", "someone", "awake."]} className="display text-[clamp(3rem,8vw,9rem)]" style={{ lineHeight: 0.88 }} />
          <p className="mt-8 max-w-sm text-lg leading-snug text-white/80">
            No waiting rooms, no office hours. Tell them about the day, or don&apos;t. They&apos;ll still be there.
          </p>
        </div>

        <ul className="relative flex flex-col gap-6 min-[900px]:h-[120vh]">
          {bubbles.map((b, i) => {
            const comp = companions[b.c];
            const text = b.who === "you" ? comp.user : comp.reply;
            return (
              <li
                key={i}
                data-drift={b.speed}
                className={`max-w-[26rem] min-[900px]:absolute ${b.who === "you" ? "self-start" : "self-end"}`}
                style={{ left: undefined }}
              >
                <p
                  className={`voice rounded-3xl px-6 py-4 text-xl leading-snug min-[900px]:[left:var(--x)] ${
                    b.who === "you" ? "rounded-bl-md bg-white text-ink" : "rounded-br-md text-ink"
                  }`}
                  style={b.who === "you" ? undefined : { background: comp.color }}
                >
                  {text}
                </p>
                {b.who === "them" && <span className="mt-2 block pl-2 text-sm font-semibold text-white/70">{comp.name}</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <style>{`@media (min-width:900px){${bubbles.map((b, i) => `[data-drift]:nth-child(${i + 1}){left:${b.x}%;top:${b.y}%}`).join("")}}`}</style>
    </section>
  );
}
