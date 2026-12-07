import React, { useEffect, useRef } from "react";

/**
 * Latar "jaringan": titik ungu yang bergerak pelan dan saling terhubung garis
 * bila berdekatan, plus garis ke kursor. Digambar di satu <canvas>.
 *
 * Supaya FPS tetap mulus:
 * - jumlah titik disesuaikan dengan luas layar (maks. 70, HP sekitar 30);
 * - devicePixelRatio dibatasi 1.5;
 * - animasi berhenti saat tab disembunyikan;
 * - bila Windows/HP meminta "kurangi animasi", hanya digambar sekali (diam).
 */
function NetworkBG() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, titik = [], raf = 0, jalan = true;
    const kursor = { x: -9999, y: -9999 };
    const JARAK = 150;

    const ukur = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(26, Math.min(70, Math.round((w * h) / 22000)));
      titik = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 1,
      }));
    };

    const gambar = () => {
      ctx.clearRect(0, 0, w, h);
      // warna titik & garis mengikuti mode (lebih terang di mode gelap)
      const g = document.documentElement.dataset.mode === "gelap";
      const W = g ? "167,139,250" : "106,72,230";
      const W2 = g ? "196,176,255" : "143,111,255";
      for (let i = 0; i < titik.length; i++) {
        const a = titik[i];
        for (let j = i + 1; j < titik.length; j++) {
          const b = titik[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < JARAK * JARAK) {
            ctx.strokeStyle = `rgba(${W},${(g ? 0.2 : 0.16) * (1 - Math.sqrt(d2) / JARAK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const kx = a.x - kursor.x, ky = a.y - kursor.y;
        const k2 = kx * kx + ky * ky;
        if (k2 < 190 * 190) {
          ctx.strokeStyle = `rgba(${W2},${0.35 * (1 - Math.sqrt(k2) / 190)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(kursor.x, kursor.y);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${W},${g ? 0.55 : 0.45})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const langkah = () => {
      for (const p of titik) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }
      gambar();
      if (jalan) raf = requestAnimationFrame(langkah);
    };

    const onMove = (e) => { kursor.x = e.clientX; kursor.y = e.clientY; };
    const onLeave = () => { kursor.x = kursor.y = -9999; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      jalan = !document.hidden && !diam;
      if (jalan) raf = requestAnimationFrame(langkah);
    };
    let tunda;
    const onResize = () => {
      clearTimeout(tunda);
      tunda = setTimeout(() => { ukur(); gambar(); }, 150);
    };

    ukur();
    // Mulai setelah halaman selesai dimuat & peramban senggang, supaya tidak
    // berebut CPU dengan tampilan pertama (mengurangi Total Blocking Time).
    let idle = 0;
    const mulai = () => {
      gambar();
      if (!diam && jalan) raf = requestAnimationFrame(langkah);
    };
    const tunggu = () => {
      idle = "requestIdleCallback" in window
        ? window.requestIdleCallback(mulai, { timeout: 1500 })
        : window.setTimeout(mulai, 600);
    };
    if (document.readyState === "complete") tunggu();
    else window.addEventListener("load", tunggu, { once: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", onResize);
    return () => {
      jalan = false;
      cancelAnimationFrame(raf);
      if (idle) ("cancelIdleCallback" in window ? window.cancelIdleCallback(idle) : clearTimeout(idle));
      window.removeEventListener("load", tunggu);
      clearTimeout(tunda);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="bg-jaringan" aria-hidden="true" />;
}

export default NetworkBG;
