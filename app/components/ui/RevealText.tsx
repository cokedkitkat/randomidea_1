"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "../../lib/useGSAP";

/** A headline whose words slide up out of a mask when it scrolls into view. */
export default function RevealText({
  lines,
  className = "",
  style,
  as = "h2",
}: {
  lines: string[];
  className?: string;
  style?: React.CSSProperties;
  as?: "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;

  useGSAP((reduced) => {
    if (reduced) return;
    const words = gsap.utils.toArray<HTMLElement>("[data-rw]", ref.current);
    gsap.set(words, { yPercent: 115 });
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.07 }),
    });
  }, ref);

  return (
    <Tag ref={ref} className={className} style={style}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.split(" ").map((w, wi, arr) => (
            <span key={wi}>
              <span className="mask">
                <span data-rw>{w}</span>
              </span>
              {wi < arr.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
