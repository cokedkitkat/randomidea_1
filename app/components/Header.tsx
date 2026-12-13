"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useOrbit } from "./OrbitProvider";
import Magnetic from "./ui/Magnetic";
import Menu from "./Menu";
import SoundToggle from "./SoundToggle";
import { APP_URL } from "../lib/companions";

export default function Header() {
  const { ready } = useOrbit();
  const bar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!bar.current) return;
    gsap.set(bar.current, { yPercent: -120, opacity: 0 });
  }, []);

  useEffect(() => {
    if (!ready || !bar.current) return;
    gsap.to(bar.current, { yPercent: 0, opacity: 1, duration: 1, delay: 0.6, ease: "power4.out" });
  }, [ready]);

  return (
    <>
      <Menu open={open} onClose={close} />
      <header
        ref={bar}
        className="fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-[4vw] py-5 text-white mix-blend-difference"
      >
        <a href="#top" aria-label="NOT ALONE, back to top" className="flex items-center gap-3" data-cursor="">
          <Image src="/logo-mark.png" alt="" width={34} height={30} className="h-[26px] w-auto brightness-0 invert" unoptimized />
          <span className="hidden whitespace-nowrap text-[17px] font-extrabold tracking-tight sm:inline">NOT ALONE</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <SoundToggle />
          <Magnetic strength={0.3}>
            <a
              href={APP_URL}
              data-cursor="Go"
              className="hidden rounded-full border-2 border-white px-5 py-2 text-[15px] font-bold sm:block"
            >
              Start chatting
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
              data-cursor=""
              className="whitespace-nowrap rounded-full bg-white px-5 py-2 text-[15px] font-bold text-black"
            >
              {open ? "Close" : "Menu"}
            </button>
          </Magnetic>
        </div>
      </header>
    </>
  );
}
