"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { APP_URL, orbColors } from "../../lib/companions";
import { useReducedMotion } from "../../lib/useReducedMotion";
import Magnetic from "../ui/Magnetic";

const PitScene = dynamic(() => import("./PitScene"), { ssr: false });

export default function Footer() {
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [drop, setDrop] = useState(false);
  const [active, setActive] = useState(false);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    const c = document.createElement("canvas");
    setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        if (e.isIntersecting && e.intersectionRatio > 0.35) setDrop(true);
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-paper">
      <div className="absolute inset-0">
        {webgl && !reduced ? (
          <PitScene drop={drop} active={active} />
        ) : (
          <div className="absolute inset-x-0 bottom-28 flex flex-wrap justify-center gap-2 p-4" aria-hidden="true">
            {orbColors.concat(orbColors, orbColors).map((c, i) => (
              <span key={i} className="ball block h-14 w-14" style={{ ["--c" as string]: c }} />
            ))}
          </div>
        )}
      </div>

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between px-[4vw] pb-8 pt-[14vh]">
        <div>
          <h2 className="display text-[clamp(4rem,15vw,17rem)]" style={{ lineHeight: 0.84 }}>
            Say hi
            <br />
            tonight.
          </h2>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-sm rounded-2xl bg-paper/85 px-3 py-2 text-sm font-medium leading-snug backdrop-blur-sm">
            Companions are AI, not people. If you&apos;re in danger, contact your local emergency services.
          </p>
          <div className="pointer-events-auto">
            <Magnetic strength={0.35}>
              <a href={APP_URL} data-cursor="Go" className="block rounded-full bg-ink px-10 py-5 text-xl font-bold text-white">
                Start chatting
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
