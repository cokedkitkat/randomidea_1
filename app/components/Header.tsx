"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useOrbit } from "./OrbitProvider";
import Magnetic from "./ui/Magnetic";
import { APP_URL } from "../lib/companions";

export default function Header() {
  const { ready } = useOrbit();
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!bar.current) return;
    gsap.set(bar.current, { yPercent: -120, opacity: 0 });
  }, []);

  useEffect(() => {
    if (!ready || !bar.current) return;
    gsap.to(bar.current, { yPercent: 0, opacity: 1, duration: 1, delay: 0.6, ease: "power4.out" });
  }, [ready]);

  return (
    <header
      ref={bar}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[4vw] py-5 text-white mix-blend-difference"
    >
      <a href="#top" aria-label="NOT ALONE, back to top" className="flex items-center gap-3" data-cursor="">
        <Image src="/logo-mark.png" alt="" width={34} height={30} className="h-[26px] w-auto brightness-0 invert" unoptimized />
        <span className="text-[17px] font-extrabold tracking-tight">NOT ALONE</span>
      </a>
      <Magnetic strength={0.3}>
        <a
          href={APP_URL}
          data-cursor="Go"
          className="block rounded-full border-2 border-white px-5 py-2 text-[15px] font-bold"
        >
          Start chatting
        </a>
      </Magnetic>
    </header>
  );
}
