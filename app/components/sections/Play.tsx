"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { companions, orbColors, APP_URL } from "../../lib/companions";
import Magnetic from "../ui/Magnetic";
import RevealText from "../ui/RevealText";

function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: px * 12, rotateX: -py * 12, duration: 0.5, ease: "power3.out", transformPerspective: 900 });
  };
  const leave = () => gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "elastic.out(1,0.5)" });
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={className}>
      {children}
    </div>
  );
}

const chessSpots: [number, number, number][] = [
  [1, 0, 2], [3, 1, 1], [6, 1, 4], [2, 3, 0], [5, 3, 3], [4, 5, 5], [0, 6, 1], [7, 6, 2],
];

export default function Play() {
  return (
    <section id="play" className="relative z-30 -mt-12 rounded-t-[3rem] bg-paper px-[4vw] py-[18vh]">
      <div className="mx-auto max-w-[1500px]">
        <RevealText lines={["Or just", "play something."]} className="display max-w-5xl text-[clamp(3rem,8vw,9rem)]" style={{ lineHeight: 0.88 }} />
        <p className="mt-6 max-w-md text-lg font-medium leading-snug">
          Chess and Tic Tac Toe, against a companion who trash talks kindly.
        </p>

        <div className="mt-16 grid gap-6 min-[900px]:grid-cols-2">
          <Tilt>
            <a href={APP_URL} data-cursor="Play" className="block rounded-[2rem] bg-ink p-8 text-white sm:p-10">
              <div className="mx-auto grid aspect-square w-full max-w-[26rem] grid-cols-8 overflow-hidden rounded-xl">
                {Array.from({ length: 64 }, (_, i) => {
                  const x = i % 8;
                  const y = Math.floor(i / 8);
                  const spot = chessSpots.find((s) => s[0] === x && s[1] === y);
                  return (
                    <span key={i} className={`relative flex items-center justify-center ${(x + y) % 2 ? "bg-white/15" : "bg-white/[0.04]"}`}>
                      {spot && <span className="ball block h-[70%] w-[70%]" style={{ ["--c" as string]: orbColors[spot[2]] }} />}
                    </span>
                  );
                })}
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <h3 className="display text-5xl">Chess</h3>
                <p className="text-right text-base text-white/80">Nova opens with the Italian. Your move.</p>
              </div>
            </a>
          </Tilt>

          <Tilt>
            <a href={APP_URL} data-cursor="Play" className="block rounded-[2rem] p-8 text-ink sm:p-10" style={{ background: companions[3].color }}>
              <div className="mx-auto grid aspect-square w-full max-w-[26rem] grid-cols-3 gap-3">
                {["x", "", "o", "", "x", "", "o", "", "x"].map((m, i) => (
                  <span key={i} className="flex items-center justify-center rounded-2xl bg-white/45">
                    {m === "x" && <span className="ball block h-[62%] w-[62%]" style={{ ["--c" as string]: "#09090B" }} />}
                    {m === "o" && <span className="ball block h-[62%] w-[62%]" style={{ ["--c" as string]: "#FF5B2E" }} />}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex items-end justify-between gap-4">
                <h3 className="display text-5xl">Tic Tac Toe</h3>
                <p className="text-right text-base">Quick round to clear your head.</p>
              </div>
            </a>
          </Tilt>
        </div>

        <div className="mt-14">
          <Magnetic strength={0.3} className="inline-block">
            <a href={APP_URL} data-cursor="Go" className="block rounded-full bg-ink px-8 py-4 text-lg font-bold text-white">
              Play in the app
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
