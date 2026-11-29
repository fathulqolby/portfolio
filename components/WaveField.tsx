"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cssVar, onThemeChange, prefersReducedMotion } from "@/lib/motion";

/** A field of points rolling like a slow sea. The pointer sends a ripple across it. */
export default function WaveField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const reduce = prefersReducedMotion();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero still works without the background
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 5.2, 14);
    camera.lookAt(0, -1, -4);

    const COLS = 140, ROWS = 70, GAP = 0.32, N = COLS * ROWS;
    const base = new Float32Array(N * 2);
    const pos = new Float32Array(N * 3);
    for (let r = 0, i = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++, i++) {
        base[i * 2] = (c - COLS / 2) * GAP;
        base[i * 2 + 1] = (r - ROWS) * GAP + 6;
        pos[i * 3] = base[i * 2];
        pos[i * 3 + 2] = base[i * 2 + 1];
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ size: 0.055, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false });
    scene.add(new THREE.Points(geo, mat));
    const fog = new THREE.Fog(0x000000, 10, 30);
    scene.fog = fog;
    const paint = () => {
      mat.color.set(cssVar("--accent"));
      fog.color.set(cssVar("--bg"));
    };
    paint();
    const offTheme = onThemeChange(paint);

    const hit = new THREE.Vector3(999, 0, 999);
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const ndc = new THREE.Vector2();
    let energy = 0, tx = 0, cx = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 1.6;
      const b = canvas.getBoundingClientRect();
      if (e.clientY > b.bottom) return;
      ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      ray.ray.intersectPlane(plane, hit);
      energy = 1;
    };
    window.addEventListener("pointermove", onMove);

    const size = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    size();
    window.addEventListener("resize", size);

    let visible = true;
    const io = new IntersectionObserver((es) => (visible = es[0].isIntersecting));
    io.observe(canvas);

    let t = 0, raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (!reduce) t += 0.012;
      energy *= 0.985;
      for (let k = 0; k < N; k++) {
        const x = base[k * 2], z = base[k * 2 + 1];
        let y = Math.sin(x * 0.35 + t) * 0.45 + Math.cos(z * 0.4 + t * 0.8) * 0.35 + Math.sin((x + z) * 0.18 + t * 0.6) * 0.3;
        const dx = x - hit.x, dz = z - hit.z, d = Math.sqrt(dx * dx + dz * dz);
        if (d < 6) y += Math.sin(d * 1.6 - t * 6) * 0.5 * (1 - d / 6) * energy;
        pos[k * 3 + 1] = y - 1.4;
      }
      geo.attributes.position.needsUpdate = true;
      cx += (tx - cx) * 0.03;
      camera.position.x = cx;
      camera.lookAt(0, -1, -4);
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      offTheme();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", size);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} />;
}
