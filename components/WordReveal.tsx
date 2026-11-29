"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** A paragraph whose words light up one by one as it scrolls through the screen. */
export default function WordReveal({ text, highlight }: { text: string; highlight?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    if (prefersReducedMotion()) {
      spans.forEach((s) => s.classList.add("on"));
      return;
    }
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < lit));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <p className="reveal" ref={ref}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w">{highlight && w === highlight ? <em>{w}</em> : w}</span>{" "}
        </span>
      ))}
    </p>
  );
}
