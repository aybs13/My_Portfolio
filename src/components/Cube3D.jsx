import React, { useEffect, useRef } from "react";
import { DiJavascript1, DiReact, DiNodejs, DiPython } from "react-icons/di";
import { SiSolidity, SiNextdotjs } from "react-icons/si";

/**
 * Dadu 3D dengan ikon teknologi di tiap sisi.
 * - Saat diam: berputar pelan.
 * - Saat diklik (atau Enter/Spasi): dilempar seperti dadu — berputar cepat
 *   lalu berhenti di sisi acak, dan memanggil onRoll(sisi).
 *
 * Murni CSS 3D transform; sudut putaran dihitung di JS lewat
 * requestAnimationFrame (tanpa re-render React) dan loop berhenti ketika
 * dadu tidak terlihat di layar.
 */
export const SISI = [
  { kelas: "depan", Ikon: DiJavascript1, label: "JavaScript", ax: 0, ay: 0, arsenal: 0 },
  { kelas: "belakang", Ikon: SiSolidity, label: "Solidity", ax: 0, ay: 180, arsenal: 2 },
  { kelas: "kanan", Ikon: DiReact, label: "React", ax: 0, ay: -90, arsenal: 0 },
  { kelas: "kiri", Ikon: DiNodejs, label: "Node.js", ax: 0, ay: 90, arsenal: 1 },
  { kelas: "atas", Ikon: SiNextdotjs, label: "Next.js", ax: -90, ay: 0, arsenal: 0 },
  { kelas: "bawah", Ikon: DiPython, label: "Python", ax: 90, ay: 0, arsenal: 3 },
];

const MIRING = -18; // kemiringan saat diam supaya terlihat 3D
const KECEPATAN = 360 / 16; // derajat per detik saat diam

function Cube3D({ onRoll }) {
  const kubus = useRef(null);
  const panggung = useRef(null);
  const lempar = useRef(() => {});

  useEffect(() => {
    const el = kubus.current;
    const wadah = panggung.current;
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = MIRING, ay = 0, raf = 0, tampil = false, akhir = performance.now();
    let gulir = null; // { dari:{ax,ay}, ke:{ax,ay}, mulai, lama }
    let tahan = 0; // waktu (ms) sampai berputar pelan lagi
    let sisiKini = -1;

    const terapkan = () => { el.style.transform = `rotateX(${ax}deg) rotateY(${ay}deg)`; };
    const easeOut = (t) => 1 - Math.pow(1 - t, 4);

    const loop = (t) => {
      const dt = Math.min(0.05, (t - akhir) / 1000);
      akhir = t;
      if (gulir) {
        const k = Math.min(1, (t - gulir.mulai) / gulir.lama);
        const e = easeOut(k);
        ax = gulir.dari.ax + (gulir.ke.ax - gulir.dari.ax) * e;
        ay = gulir.dari.ay + (gulir.ke.ay - gulir.dari.ay) * e;
        if (k >= 1) { gulir = null; tahan = t + 2600; }
      } else if (!diam && t > tahan) {
        ay += KECEPATAN * dt;
        ax += (MIRING - ax) * Math.min(1, dt * 1.5); // kembali ke kemiringan semula
      }
      terapkan();
      if (tampil) raf = requestAnimationFrame(loop);
    };

    lempar.current = () => {
      let i;
      do { i = Math.floor(Math.random() * SISI.length); } while (i === sisiKini);
      sisiKini = i;
      const s = SISI[i];
      // sudut tujuan = orientasi sisi + beberapa putaran penuh ke depan
      const keY = s.ay + 360 * (Math.ceil((ay - s.ay) / 360) + 2);
      const keX = s.ax + 360 * (Math.ceil((ax - s.ax) / 360) + 1);
      if (diam) {
        ax = s.ax; ay = s.ay; terapkan();
      } else {
        gulir = { dari: { ax, ay }, ke: { ax: keX, ay: keY }, mulai: performance.now(), lama: 1400 };
        wadah.classList.remove("melempar");
        void wadah.offsetWidth; // ulangi animasi lompatan
        wadah.classList.add("melempar");
      }
      window.setTimeout(() => onRoll?.(s), diam ? 0 : 1250);
    };

    const io = new IntersectionObserver(([en]) => {
      tampil = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (tampil) { akhir = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(wadah);
    terapkan();
    return () => { tampil = false; cancelAnimationFrame(raf); io.disconnect(); };
  }, [onRoll]);

  return (
    <button
      type="button"
      ref={panggung}
      className="kubus-panggung"
      onClick={() => lempar.current()}
      aria-label="JavaScript Solidity React Node.js Next.js Python — roll the tech dice"
      title="Klik untuk melempar dadu"
    >
      <div className="kubus" ref={kubus}>
        {SISI.map(({ kelas, Ikon, label }) => (
          <div key={kelas} className={`kubus-sisi kubus-${kelas}`} aria-hidden="true">
            <Ikon />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="kubus-bayang" aria-hidden="true" />
    </button>
  );
}

export default Cube3D;
