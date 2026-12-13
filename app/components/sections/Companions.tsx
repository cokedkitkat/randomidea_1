"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "../../lib/useGSAP";
import { companions, APP_URL } from "../../lib/companions";
import Magnetic from "../ui/Magnetic";

export default function Companions() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    (reduced) => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const slide = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        // The giant names and balls drift at a different speed than their panels.
        gsap.utils.toArray<HTMLElement>("[data-name]").forEach((n) => {
          gsap.fromTo(n, { x: "14vw" }, {
            x: "-14vw",
            ease: "none",
            scrollTrigger: { trigger: n.closest("[data-panel]"), containerAnimation: slide, start: "left right", end: "right left", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-orb]").forEach((n) => {
          gsap.fromTo(n, { x: "20vw", rotate: -20 }, {
            x: "-10vw",
            rotate: 20,
            ease: "none",
            scrollTrigger: { trigger: n.closest("[data-panel]"), containerAnimation: slide, start: "left right", end: "right left", scrub: true },
          });
        });
      });
      void reduced;
      return () => mm.revert();
    },
    root,
  );

  return (
    <section ref={root} id="companions" className="relative z-[5] overflow-hidden bg-paper">
      <div ref={track} className="flex flex-col min-[900px]:h-[100svh] min-[900px]:w-max min-[900px]:flex-row">
        <div className="flex min-h-[70svh] flex-col justify-end px-[4vw] pb-[8vh] pt-32 min-[900px]:h-full min-[900px]:w-[70vw] min-[900px]:shrink-0">
          <h2 className="display text-[clamp(3rem,9vw,10rem)]" style={{ lineHeight: 0.88 }}>
            Meet your
            <br />
            six.
          </h2>
          <p className="mt-6 max-w-sm text-lg font-medium leading-snug">
            Each one talks differently, so you can pick whoever fits tonight. Keep scrolling.
          </p>
        </div>

        {companions.map((c) => (
          <article
            key={c.id}
            data-panel
            data-cursor=""
            className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden px-[4vw] py-[7vh] text-ink min-[900px]:h-full min-[900px]:w-[100vw] min-[900px]:shrink-0"
            style={{ background: c.color }}
          >
            <div className="relative z-10 flex items-start justify-between gap-6">
              <p className="max-w-[16rem] text-lg font-semibold leading-snug">{c.role}</p>
              <p className="voice max-w-[18rem] text-right text-xl leading-snug">{c.tagline}</p>
            </div>

            <span
              data-orb
              aria-hidden="true"
              className="ball absolute right-[8vw] top-[16vh] h-[min(38vw,52vh)] w-[min(38vw,52vh)] max-[899px]:right-[-12vw] max-[899px]:top-[12vh] max-[899px]:h-[60vw] max-[899px]:w-[60vw]"
              style={{ ["--c" as string]: c.color, filter: "brightness(1.12) saturate(1.1)" }}
            />

            <h3
              data-name
              className="display relative z-10 text-[clamp(5.5rem,24vw,26rem)]"
              style={{ lineHeight: 0.8, marginLeft: "-0.04em" }}
            >
              {c.name}
            </h3>

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-md space-y-2">
                <p className="voice w-fit rounded-3xl rounded-bl-md bg-white/55 px-5 py-3 text-lg leading-snug">{c.user}</p>
                <p className="voice ml-8 w-fit rounded-3xl rounded-br-md bg-ink px-5 py-3 text-lg leading-snug text-white">{c.reply}</p>
              </div>
              <Magnetic strength={0.35}>
                <a
                  href={`${APP_URL}`}
                  data-cursor="Go"
                  className="block rounded-full bg-ink px-8 py-4 text-lg font-bold text-white"
                >
                  Chat with {c.name}
                </a>
              </Magnetic>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
