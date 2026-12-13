"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Wraps something so it leans toward the mouse when the mouse gets near. */
export default function Magnetic({
  children,
  strength = 0.4,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outer.current;
    const content = inner.current;
    if (!el || !content) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const ox = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const oy = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const ix = gsap.quickTo(content, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const iy = gsap.quickTo(content, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        ox(dx * strength);
        oy(dy * strength);
        ix(dx * strength * 0.5);
        iy(dy * strength * 0.5);
      };
      const leave = () => {
        ox(0);
        oy(0);
        ix(0);
        iy(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={outer} className={`inline-block p-6 -m-6 ${className}`}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
