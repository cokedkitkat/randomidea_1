"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { companions, APP_URL } from "../../lib/companions";
import { pluck } from "../../lib/sound";
import RevealText from "../ui/RevealText";
import Magnetic from "../ui/Magnetic";

export default function Companions() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const fine = useRef(false);

  // A preview card that follows the mouse while you hover a row.
  useEffect(() => {
    const el = preview.current;
    if (!el) return;
    fine.current = window.matchMedia("(pointer: fine)").matches;
    if (!fine.current) return;
    gsap.set(el, { xPercent: 0, yPercent: -50, scale: 0.6, opacity: 0 });
    const qx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const qy = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      qx(e.clientX + 36);
      qy(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const el = preview.current;
    if (!el || !fine.current) return;
    gsap.to(el, {
      scale: active === null ? 0.6 : 1,
      opacity: active === null ? 0 : 1,
      duration: 0.45,
      ease: active === null ? "power2.in" : "back.out(1.6)",
    });
  }, [active]);

  return (
    <section id="companions" className="relative z-[15] -mt-12 rounded-t-[3rem] bg-paper px-[4vw] pb-[16vh] pt-[16vh]">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <RevealText lines={["Meet your six."]} className="display text-[clamp(2.6rem,7vw,7.5rem)]" style={{ lineHeight: 0.9 }} />
          <p className="max-w-xs text-lg font-medium leading-snug">Six companions, six voices. Pick whoever fits tonight.</p>
        </div>

        <ul onPointerLeave={() => setActive(null)}>
          {companions.map((c, i) => (
            <li
              key={c.id}
              className="border-t border-ink/15 transition-opacity duration-300"
              style={{ opacity: active === null || active === i ? 1 : 0.28 }}
            >
              <a
                href={APP_URL}
                data-cursor="Chat"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setActive(i);
                  pluck(i);
                }}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid items-center gap-x-8 gap-y-3 py-6 min-[900px]:grid-cols-[1fr_auto] min-[900px]:py-8"
              >
                <span className="flex items-center gap-[2vw]">
                  <span
                    aria-hidden="true"
                    className="ball block h-[clamp(1.6rem,3.6vw,3.4rem)] w-[clamp(1.6rem,3.6vw,3.4rem)] shrink-0 transition-transform duration-500 group-hover:scale-125"
                    style={{ ["--c" as string]: c.color }}
                  />
                  <span
                    className="display block text-[clamp(3.4rem,10vw,10.5rem)] transition-transform duration-500 group-hover:translate-x-[1.2vw]"
                    style={{ lineHeight: 0.92 }}
                  >
                    {c.name}
                  </span>
                </span>
                <span className="flex flex-wrap gap-2 min-[900px]:max-w-[22rem] min-[900px]:justify-end">
                  {c.role.split(" and ").map((t) => (
                    <span key={t} className="rounded-full border border-ink/30 px-3 py-1 text-sm font-semibold">
                      {t}
                    </span>
                  ))}
                  <span className="voice w-full text-lg leading-snug min-[900px]:text-right">{c.tagline}</span>
                </span>
                {/* On phones there is no hover, so show a line of the chat right here. */}
                <span className="voice rounded-3xl rounded-bl-md px-5 py-3 text-lg leading-snug text-ink min-[900px]:hidden" style={{ background: c.color }}>
                  {c.reply}
                </span>
              </a>
            </li>
          ))}
          <li className="border-t border-ink/15" />
        </ul>

        <div className="mt-12">
          <Magnetic strength={0.3} className="inline-block">
            <a href={APP_URL} data-cursor="Go" className="block rounded-full bg-ink px-8 py-4 text-lg font-bold text-white">
              Chat with any of them
            </a>
          </Magnetic>
        </div>
      </div>

      <div ref={preview} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[55] hidden h-[22rem] w-[17rem] min-[900px]:block">
        {companions.map((c, i) => (
          <div
            key={c.id}
            className="absolute inset-0 flex flex-col justify-between rounded-[2rem] p-5 text-ink transition-opacity duration-300"
            style={{ background: c.color, opacity: active === i ? 1 : 0 }}
          >
            <span className="ball block h-24 w-24 self-end" style={{ ["--c" as string]: c.color, filter: "brightness(1.12)" }} />
            <div className="space-y-2">
              <p className="voice w-fit rounded-2xl rounded-bl-sm bg-white/60 px-3 py-2 text-[15px] leading-snug">{c.user}</p>
              <p className="voice ml-4 w-fit rounded-2xl rounded-br-sm bg-ink px-3 py-2 text-[15px] leading-snug text-white">{c.reply}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
