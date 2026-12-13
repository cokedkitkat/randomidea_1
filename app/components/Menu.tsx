"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useOrbit } from "./OrbitProvider";
import { APP_URL } from "../lib/companions";

const links = [
  { label: "Meet the six", href: "#companions" },
  { label: "Play a game", href: "#play" },
  { label: "Say hi", href: "#hi" },
];

export default function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lenis: lenisRef } = useOrbit();
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      gsap.set(el, { clipPath: "inset(0 0 100% 0 round 0 0 2.5rem 2.5rem)" });
      return;
    }
    if (open) {
      lenisRef.current?.stop();
      gsap.to(el, { clipPath: "inset(0 0 0% 0 round 0 0 0 0)", duration: 0.9, ease: "power4.inOut" });
      gsap.fromTo("[data-menu-item]", { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.08, delay: 0.35 });
    } else {
      lenisRef.current?.start();
      gsap.to(el, { clipPath: "inset(0 0 100% 0 round 0 0 2.5rem 2.5rem)", duration: 0.7, ease: "power4.inOut" });
    }
  }, [open, lenisRef]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, onClose]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const t = document.querySelector(href);
      if (!t) return;
      const l = lenisRef.current;
      if (l) l.scrollTo(t as HTMLElement, { duration: 1.6 });
      else t.scrollIntoView();
    }, 500);
  };

  return (
    <div
      ref={root}
      id="menu"
      role="dialog"
      aria-label="Menu"
      inert={!open}
      className="fixed inset-0 z-[60] flex flex-col justify-end bg-ink px-[4vw] pb-[8vh] text-white"
    >
      <nav>
        <ul className="space-y-1">
          {links.map((l) => (
            <li key={l.href} className="block overflow-hidden pb-1">
              <a
                data-menu-item
                data-cursor=""
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="display block text-[clamp(3.2rem,12vw,11rem)]"
                style={{ lineHeight: 0.95 }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-10 max-w-xs text-sm text-white/70">
        Companions are AI, not people. If you&apos;re in danger, contact your local emergency services.{" "}
        <a href={APP_URL} className="underline">
          Open the app
        </a>
      </p>
    </div>
  );
}
