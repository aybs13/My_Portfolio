import React, { useEffect, useRef } from "react";
import foto from "../Assets/profil-kartu.webp";
import { useLang } from "../i18n";

/**
 * Kartu ID yang tergantung di tali (lanyard) — bisa ditarik BEBAS ke segala
 * arah (atas, bawah, kiri, kanan, diagonal). Tali tetap tertambat di atas dan
 * ikut melar mengikuti kartu; saat dilepas kartu memantul kembali dengan
 * fisika pegas 2D. Kartu juga miring mengikuti arah tali dan sedikit memutar
 * ke samping (rotateY) saat bergerak, sehingga terasa 3D.
 *
 * Semua gerak diterapkan langsung ke style / atribut SVG (tanpa re-render
 * React), dan loop berhenti ketika kartu tidak terlihat di layar.
 */
const DIAM_Y = 170;      // jarak tambatan → klip saat diam (px)
const MAKS_TALI = 360;   // panjang tali maksimum saat ditarik (px)
const TAMBAT_X = 64;     // jarak kiri/kanan titik tambat dari tengah
const K = 60, REDAM = 7; // kekakuan pegas & redaman

function Lanyard() {
  const { t } = useLang();
  const panggung = useRef(null);
  const ayun = useRef(null);
  const kartu = useRef(null);
  const taliKiri = useRef(null);
  const taliKanan = useRef(null);

  useEffect(() => {
    const wadah = panggung.current;
    const el = ayun.current;
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // posisi klip relatif terhadap titik tengah tambatan (0,0)
    let x = 0, y = DIAM_Y, vx = 0, vy = 0;
    let tarik = false, gx = 0, gy = 0, raf = 0, tampil = true, akhir = performance.now();
    let px = 0, py = 0; // posisi penunjuk saat diseret (koordinat lokal)

    const batasi = (nx, ny) => {
      const d = Math.hypot(nx, ny);
      if (d > MAKS_TALI) { const s = MAKS_TALI / d; nx *= s; ny *= s; }
      return [nx, Math.max(125, ny)]; // jangan sampai naik melewati tambatan
    };

    const tali = (ax, ex) => {
      // tali sedikit melengkung (kendur) saat kartu lebih dekat dari posisi diam
      const ux = ax, uy = 0, bx = x + ex, by = y;
      const kendur = Math.max(0, DIAM_Y - Math.hypot(x, y)) * 0.6;
      const cx = (ux + bx) / 2, cy = (uy + by) / 2 + kendur;
      return `M${ux} ${uy} Q${cx} ${cy} ${bx} ${by}`;
    };

    const terapkan = () => {
      const sudut = -Math.atan2(x, y) * (180 / Math.PI); // miring mengikuti arah tali
      const putarY = Math.max(-35, Math.min(35, -vx * 0.06));
      el.style.transform = `translate(${x}px, ${y}px) rotate(${sudut}deg)`;
      kartu.current.style.transform = `rotateY(${putarY}deg)`;
      taliKiri.current.setAttribute("d", tali(-TAMBAT_X, -9));
      taliKanan.current.setAttribute("d", tali(TAMBAT_X, 9));
    };

    const loop = (t) => {
      const dt = Math.min(0.033, (t - akhir) / 1000);
      akhir = t;
      if (tarik) {
        // kartu mengejar penunjuk dengan cepat (terasa lentur, bukan kaku)
        const [tx, ty] = batasi(px - gx, py - gy);
        const nx = x + (tx - x) * Math.min(1, dt * 22);
        const ny = y + (ty - y) * Math.min(1, dt * 22);
        vx = (nx - x) / Math.max(dt, 0.001);
        vy = (ny - y) / Math.max(dt, 0.001);
        x = nx; y = ny;
      } else {
        const sx = diam ? 0 : Math.sin(t / 1300) * 7; // goyang pelan saat diam
        const ax = -K * (x - sx) - REDAM * vx;
        const ay = -K * (y - DIAM_Y) - REDAM * vy;
        vx += ax * dt; vy += ay * dt;
        x += vx * dt; y += vy * dt;
        [x, y] = batasi(x, y);
      }
      terapkan();
      if (tampil) raf = requestAnimationFrame(loop);
    };

    const lokal = (e) => {
      const r = wadah.getBoundingClientRect();
      return [e.clientX - (r.left + r.width / 2), e.clientY - r.top];
    };
    const down = (e) => {
      tarik = true;
      [px, py] = lokal(e);
      gx = px - x; gy = py - y; // jarak penunjuk dari klip, supaya tidak "melompat"
      el.setPointerCapture(e.pointerId);
      el.classList.add("ditarik");
    };
    const move = (e) => { if (tarik) [px, py] = lokal(e); };
    const up = () => { tarik = false; el.classList.remove("ditarik"); };

    const io = new IntersectionObserver(([en]) => {
      tampil = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (tampil) { akhir = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(wadah);

    terapkan();
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      tampil = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="lanyard-panggung" ref={panggung}>
      <svg className="lanyard-tali" aria-hidden="true">
        <defs>
          <linearGradient id="tali" x1="0" x2="0" y1="0" y2="1" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8f6fff" stopOpacity="0.15" />
            <stop offset="1" stopColor="#6a48e6" />
          </linearGradient>
        </defs>
        <g className="lanyard-tali-g">
          <path ref={taliKiri} stroke="#7c5cf0" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path ref={taliKanan} stroke="#7c5cf0" strokeWidth="9" strokeLinecap="round" fill="none" />
        </g>
      </svg>
      <div className="lanyard-ayun" ref={ayun}>
        <div className="lanyard-klip" aria-hidden="true">
          <span />
        </div>
        <div className="lanyard-kartu" ref={kartu}>
          <div className="lk-kepala">
            <span>&gt;_</span>
            <b>DEV_ID</b>
            <span>&lt;/&gt;</span>
          </div>
          <div className="lk-foto">
            <img src={foto} alt="Ayub Rantesalu" draggable="false" />
          </div>
          <div className="lk-nama">Ayub.Rantesalu</div>
          <div className="lk-peran">FULL-STACK DEV &amp; SECURITY</div>
          <div className="lk-kode">AYB-13-DEV</div>
          <div className="lk-barcode" aria-hidden="true" />
        </div>
      </div>
      <p className="lanyard-petunjuk">{t("hero.drag")}</p>
    </div>
  );
}

export default Lanyard;
