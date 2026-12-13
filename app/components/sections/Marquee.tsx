"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "../../lib/useGSAP";
import { orbColors } from "../../lib/companions";

const phrase = ["Talk it out", "Play a round", "Tell a story", "Make a plan", "Breathe"];

export default function Marquee() {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useGSAP(
    (reduced) => {
      if (reduced) return;
      const el = row.current!;
      const half = () => el.scrollWidth / 2;
      let x = 0;
      let boost = 0;
      const tick = (_t: number, dt: number) => {
        x -= (0.06 + Math.abs(boost)) * dt;
        if (-x > half()) x += half();
        gsap.set(el, { x });
        boost *= 0.94;
      };
      gsap.ticker.add(tick);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (s) => {
          boost = Math.max(boost, Math.min(Math.abs(s.getVelocity()) / 4000, 2.4));
          gsap.to(el, { skewX: Math.max(-8, Math.min(8, s.getVelocity() / -300)), duration: 0.4, overwrite: "auto" });
        },
      });
      return () => gsap.ticker.remove(tick);
    },
    root,
  );

  const items = [...phrase, ...phrase];
  return (
    <section ref={root} className="overflow-hidden bg-paper py-[10vh]" aria-label="Things you can do here">
      <div ref={row} className="flex w-max items-center whitespace-nowrap will-change-transform">
        {[0, 1].map((k) =>
          items.map((p, i) => (
            <span key={`${k}-${i}`} className="flex items-center" aria-hidden={k === 1 ? true : undefined}>
              <span className="display text-[clamp(4rem,13vw,13rem)]">{p}</span>
              <span
                className="ball mx-[3vw] block h-[clamp(2.5rem,7vw,7rem)] w-[clamp(2.5rem,7vw,7rem)]"
                style={{ ["--c" as string]: orbColors[i % orbColors.length] }}
              />
            </span>
          )),
        )}
      </div>
    </section>
  );
}
