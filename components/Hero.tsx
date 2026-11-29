"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, stagger } from "motion";
import WaveField from "./WaveField";
import { profile } from "@/lib/content";
import { EASE, INTRO_DONE, prefersReducedMotion } from "@/lib/motion";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const play = () => {
      animate(q("h1 .line span"), { y: ["110%", "0%"] }, { duration: 1.1, ease: EASE, delay: stagger(0.1) });
      animate(q(".hi, .role, .hero-right"), { y: [24, 0], opacity: [0, 1] }, { duration: 1, ease: EASE, delay: stagger(0.12, { startDelay: 0.25 }) });
      animate(q(".portrait"), { y: [80, 0], opacity: [0, 1] }, { duration: 1.3, ease: EASE, delay: 0.15 });
      animate(q(".hero-bg"), { opacity: [0, 1] }, { duration: 1.6, ease: EASE });
    };
    window.addEventListener(INTRO_DONE, play, { once: true });

    // the portrait drifts down a little slower than the page
    const img = el.querySelector<HTMLElement>(".portrait img");
    const onScroll = () => {
      if (img) img.style.transform = `translateY(${Math.min(80, window.scrollY * 0.1)}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener(INTRO_DONE, play);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="wrap">
      <div className="hero" ref={root}>
        <div className="hero-bg" aria-hidden="true">
          <WaveField />
        </div>
        <div className="hero-left">
          <div className="hi">Hi, I&apos;m</div>
          <h1>
            <span className="line">
              <span>{profile.firstName}</span>
            </span>
            <span className="line">
              <span>{profile.lastName}</span>
            </span>
          </h1>
          <div className="role">
            {profile.roles.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </div>
        <div className="hero-center">
          <div className="portrait">
            <Image
              src={profile.photo}
              alt="Foto Fathul Qolby mengenakan almamater Universitas Muhammadiyah Malang"
              width={820}
              height={1093}
              priority
              sizes="(max-width: 720px) 90vw, 470px"
            />
          </div>
          <div className="badge">
            <i aria-hidden="true" />
            {profile.status}
          </div>
        </div>
        <div className="hero-right">
          <p>
            Mahasiswa <strong>Teknik Informatika Universitas Muhammadiyah Malang</strong> yang berfokus pada pengembangan AI dan
            vibe coding, mengubah ide menjadi produk digital yang benar-benar bisa dipakai.
          </p>
          <div className="ctas">
            <a className="btn magnet" href="#portfolio">
              Lihat Karya <span className="arr">→</span>
            </a>
            <a className="btn ghost magnet" href="#contact">
              Hubungi Saya
            </a>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          Scroll
          <i />
        </div>
      </div>
    </div>
  );
}
