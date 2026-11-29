"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { animate } from "motion";
import { certificates, projects } from "@/lib/content";
import { getLenis } from "@/lib/lenis";
import { EASE, prefersReducedMotion } from "@/lib/motion";

type Tab = "projects" | "certs";
const TABS: { id: Tab; label: string; count: number }[] = [
  { id: "projects", label: "Projects", count: projects.length },
  { id: "certs", label: "Certificates", count: certificates.length },
];

export default function Portfolio() {
  const [tab, setTab] = useState<Tab>("projects");
  const stackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ projects: null, certs: null });

  // Sticky stacked cards: each card shrinks and dims as the next one slides over it.
  useEffect(() => {
    if (tab !== "projects" || prefersReducedMotion()) return;
    const cards = Array.from(stackRef.current!.querySelectorAll<HTMLElement>(".stack-card"));
    const update = () => {
      cards.forEach((c, i) => {
        const inner = c.firstElementChild as HTMLElement;
        const next = cards[i + 1];
        if (next) {
          const nt = next.getBoundingClientRect().top;
          const stickTop = parseFloat(getComputedStyle(next).top);
          const q = Math.min(1, Math.max(0, (window.innerHeight - nt) / (window.innerHeight - stickTop)));
          inner.style.transform = `scale(${1 - 0.06 * q})`;
          inner.style.filter = `brightness(${1 - 0.35 * q})`;
        }
        // slow parallax inside the screenshot
        const img = c.querySelector<HTMLElement>(".card-shot img");
        if (img) {
          const b = img.parentElement!.getBoundingClientRect();
          const k = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight;
          img.style.transform = `scale(1.08) translateY(${k * -24}px)`;
        }
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [tab]);

  useEffect(() => {
    getLenis()?.resize();
    if (panelRef.current && !prefersReducedMotion()) {
      animate(panelRef.current, { opacity: [0, 1], y: [20, 0] }, { duration: 0.6, ease: EASE });
    }
  }, [tab]);

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length].id;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="portfolio" className="wrap">
      <div className="pf-head">
        <div>
          <span className="eyebrow">Portfolio</span>
          <h2 className="sec-title" data-reveal>
            Karya <em>pilihan</em>
          </h2>
        </div>
        <div className="tabs" role="tablist" aria-label="Kategori portofolio">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[t.id] = el;
              }}
              className="tab"
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={`panel-${t.id}`}
              aria-selected={tab === t.id}
              tabIndex={tab === t.id ? 0 : -1}
              type="button"
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {t.label} <sup>{t.count}</sup>
            </button>
          ))}
        </div>
      </div>

      <div className="panel" ref={panelRef} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === "projects" ? (
          <div className="stack" ref={stackRef}>
            {projects.map((p, i) => (
              <article className="stack-card" key={p.title} style={{ ["--i" as string]: i }}>
                <div className="card-in">
                  <div className="card-info">
                    <span className="num">
                      {String(i + 1).padStart(2, "0")} — {p.kind}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {p.todo && (
                      <div className="foot">
                        <span className="todo">{p.todo}</span>
                      </div>
                    )}
                  </div>
                  <figure className="card-shot">
                    <Image src={p.image} alt={p.alt} fill sizes="(max-width: 1000px) 100vw, 680px" />
                  </figure>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="certs">
            {certificates.map((c) => (
              <article className="cert" key={c.title}>
                <div className="img">
                  <Image src={c.image} alt={c.alt} fill sizes="(max-width: 720px) 100vw, 600px" />
                </div>
                <div className="body">
                  <small>{c.date}</small>
                  <h4>{c.title}</h4>
                  <p>{c.issuer}</p>
                </div>
              </article>
            ))}
            <article className="cert empty">
              <div>
                <h4>Sertifikat berikutnya</h4>
                <p>Tempat untuk sertifikat atau penghargaan yang akan datang.</p>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
