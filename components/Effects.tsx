"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "motion";
import { EASE, hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/** Page-wide touches: scroll progress bar, gentle section reveals, magnetic buttons and the cursor ring. */
export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const reduce = prefersReducedMotion();

    // progress bar
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    if (!reduce) {
      // sections rise into place as they arrive (they are fully visible at rest)
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        cleanups.push(inView(el, () => void animate(el, { y: [36, 0] }, { duration: 1, ease: EASE }), { amount: 0.2 }));
      });
    }

    if (!reduce && hasFinePointer()) {
      // magnetic buttons
      document.querySelectorAll<HTMLElement>(".magnet").forEach((b) => {
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          animate(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35 }, { duration: 0.4, ease: EASE });
        };
        const leave = () => animate(b, { x: 0, y: 0 }, { type: "spring", stiffness: 300, damping: 15 });
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          b.removeEventListener("pointermove", move);
          b.removeEventListener("pointerleave", leave);
        });
      });

      // cursor ring that grows over anything clickable
      const cur = cursor.current!;
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      const move = (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        cur.classList.add("on");
        const t = e.target as Element | null;
        cur.classList.toggle("big", !!t?.closest?.("a, button"));
      };
      const out = () => cur.classList.remove("on");
      const loop = () => {
        cx += (tx - cx) * 0.2;
        cy += (ty - cy) * 0.2;
        cur.style.transform = `translate(${cx}px, ${cy}px)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", out);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", out);
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="cursor" ref={cursor} aria-hidden="true" />
    </>
  );
}
