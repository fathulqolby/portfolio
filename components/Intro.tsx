"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion";
import { getLenis } from "@/lib/lenis";
import { EASE, INTRO_DONE, prefersReducedMotion } from "@/lib/motion";

/** "Welcome to my Portfolio" curtain with a 0–100 counter. Click to skip. */
export default function Intro() {
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finish = () => {
      getLenis()?.start();
      window.dispatchEvent(new Event(INTRO_DONE));
      setShow(false);
    };
    if (prefersReducedMotion() || !root.current) {
      finish();
      return;
    }
    let cancelled = false;
    // Lenis is created in a sibling effect; stop it on the next frame.
    requestAnimationFrame(() => getLenis()?.stop());
    animate(word.current!, { y: ["100%", "0%"] }, { duration: 0.9, ease: EASE });
    animate(0, 100, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        if (count.current) count.current.textContent = String(Math.round(v));
      },
    })
      .then(() => {
        if (cancelled || !root.current) return;
        window.dispatchEvent(new Event(INTRO_DONE));
        return animate(root.current, { clipPath: ["inset(0 0 0% 0)", "inset(0 0 100% 0)"] }, { duration: 0.9, ease: [0.76, 0, 0.24, 1] });
      })
      .then(() => {
        if (cancelled) return;
        getLenis()?.start();
        setShow(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!show) return null;
  return (
    <div
      className="intro"
      ref={root}
      onClick={() => {
        getLenis()?.start();
        window.dispatchEvent(new Event(INTRO_DONE));
        setShow(false);
      }}
      aria-hidden="true"
    >
      <div className="intro-in">
        <p className="eyebrow">Welcome to my</p>
        <h2>
          <span ref={word}>Portfolio</span>
        </h2>
        <div className="count" ref={count}>
          0
        </div>
      </div>
    </div>
  );
}
