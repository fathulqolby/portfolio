"use client";

import { useRef, useState } from "react";
import { profile, socials } from "@/lib/content";

export default function Contact() {
  const [label, setLabel] = useState("Salin email");
  const mailRef = useRef<HTMLSpanElement>(null);

  const copy = async () => {
    const reset = () => setTimeout(() => setLabel("Salin email"), 1800);
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel("Tersalin ✓");
    } catch {
      // clipboard blocked: select the address so it can be copied by hand
      const r = document.createRange();
      r.selectNodeContents(mailRef.current!);
      const s = window.getSelection();
      s?.removeAllRanges();
      s?.addRange(r);
      setLabel("Pilih & salin manual");
    }
    reset();
  };

  return (
    <section id="contact" className="wrap contact">
      <span className="eyebrow">Contact</span>
      <h2 className="sec-title" data-reveal>
        Punya ide? <br />
        <em>Mari bangun.</em>
      </h2>
      <p className="lede" data-reveal>
        Terbuka untuk magang, kolaborasi proyek AI, atau sekadar ngobrol soal vibe coding.
      </p>
      <div className="mailrow" data-reveal>
        <a className="btn ghost mail" href={`mailto:${profile.email}`}>
          <span ref={mailRef}>{profile.email}</span>
        </a>
        <button className="btn magnet" type="button" onClick={copy}>
          {label}
        </button>
      </div>
      <div className="socials" data-reveal>
        {socials.map((s) => (
          <a className="social" key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
            <span>
              <small>{s.label}</small>
              <b>{s.handle}</b>
            </span>
            <span className="go" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
