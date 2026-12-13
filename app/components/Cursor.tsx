"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * A round cursor that follows the mouse. It grows over anything marked data-cursor
 * and shows that label (for example "Play").
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ring.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
      let shown = false;

      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        if (!shown) {
          shown = true;
          gsap.to(el, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
        }
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
        const text = target?.dataset.cursor ?? "";
        if (label.current) label.current.textContent = text;
        el.dataset.mode = target ? (text ? "label" : "grow") : "idle";
        const size = target ? (text ? 92 : 56) : 18;
        gsap.to(el, { width: size, height: size, duration: 0.35, ease: "power3.out", overwrite: "auto" });
      };
      const down = () => gsap.to(el, { scale: 0.82, duration: 0.15 });
      const up = () => gsap.to(el, { scale: 1, duration: 0.3, ease: "back.out(2)" });
      const leave = () => {
        shown = false;
        gsap.to(el, { scale: 0, opacity: 0, duration: 0.3 });
      };

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      data-mode="idle"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex h-[18px] w-[18px] items-center justify-center rounded-full bg-white text-[13px] font-bold text-black mix-blend-difference data-[mode=label]:bg-black data-[mode=label]:text-white data-[mode=label]:mix-blend-normal"
    >
      <span ref={label} />
    </div>
  );
}
