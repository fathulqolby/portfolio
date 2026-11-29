"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

/** Floating pill nav: the dark pill slides to whichever section is on screen. */
export default function Nav() {
  const [active, setActive] = useState("home");
  const pill = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const spy = () => {
      const mid = window.innerHeight * 0.4;
      let cur = "home";
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (id !== "home" && el && el.getBoundingClientRect().top < mid) cur = id;
      }
      setActive(cur);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, []);

  const placed = useRef(false);
  useEffect(() => {
    const place = () => {
      const l = linkRefs.current[active];
      const ind = indicator.current;
      if (!l || !pill.current || !ind) return;
      const pr = pill.current.getBoundingClientRect();
      const r = l.getBoundingClientRect();
      // jump straight into place the first time; slide on later changes
      if (!placed.current) ind.style.transition = "none";
      ind.style.left = `${r.left - pr.left}px`;
      ind.style.width = `${r.width}px`;
      if (!placed.current) {
        void ind.offsetWidth;
        ind.style.transition = "";
        placed.current = true;
      }
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const cur = root.getAttribute("data-theme") || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("fq-theme", next);
    } catch {}
  };

  return (
    <nav className="nav" aria-label="Utama">
      <div className="pill" ref={pill}>
        <a className="mark" href="#home">
          Fathul <em>Q.</em>
        </a>
        <span className="indicator" ref={indicator} aria-hidden="true" />
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            ref={(el) => {
              linkRefs.current[id] = el;
            }}
            className={`lnk${active === id ? " active" : ""}`}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
          >
            {label}
          </a>
        ))}
        <button className="theme-btn" type="button" onClick={toggleTheme} aria-label="Ganti tema terang atau gelap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
