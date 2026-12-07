import React, { useEffect, useRef } from "react";
import foto from "../Assets/profil.webp";

/**
 * Kartu ID yang tergantung di tali (lanyard). Bisa ditarik dengan mouse/jari,
 * lalu berayun kembali seperti bandul (fisika pegas sederhana). Saat diam,
 * kartu bergoyang pelan. Selama berayun kartu juga sedikit memutar ke
 * samping (rotateY) sehingga terasa 3D.
 *
 * Gerakan diterapkan langsung lewat style.transform (tanpa re-render React),
 * dan loop berhenti ketika kartu tidak terlihat di layar.
 */
const MAKS = 0.95; // batas sudut (radian) ≈ 54°

function Lanyard() {
  const ayun = useRef(null);
  const kartu = useRef(null);

  useEffect(() => {
    const el = ayun.current;
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sudut = 0.12, kec = 0, tarik = false, raf = 0, tampil = true, akhir = performance.now();
    let titikAwal = null;

    const terapkan = () => {
      el.style.transform = `rotate(${sudut}rad)`;
      kartu.current.style.transform = `rotateY(${Math.max(-35, Math.min(35, -kec * 14))}deg)`;
    };

    const loop = (t) => {
      const dt = Math.min(0.033, (t - akhir) / 1000);
      akhir = t;
      if (!tarik) {
        const sasaran = diam ? 0 : Math.sin(t / 1300) * 0.035;
        kec += (-(sudut - sasaran) * 38 - kec * 3.2) * dt;
        sudut += kec * dt * 1;
      }
      terapkan();
      if (tampil) raf = requestAnimationFrame(loop);
    };

    const sudutDari = (e) => {
      const r = el.parentElement.getBoundingClientRect();
      const px = r.left + r.width / 2, py = r.top + 6;
      return Math.max(-MAKS, Math.min(MAKS, Math.atan2(px - e.clientX, e.clientY - py)));
    };

    const down = (e) => {
      tarik = true;
      titikAwal = sudutDari(e) - sudut;
      el.setPointerCapture(e.pointerId);
      el.classList.add("ditarik");
    };
    const move = (e) => {
      if (!tarik) return;
      const baru = sudutDari(e) - titikAwal;
      kec = (baru - sudut) * 30;
      sudut = Math.max(-MAKS, Math.min(MAKS, baru));
    };
    const up = () => {
      tarik = false;
      el.classList.remove("ditarik");
    };

    const io = new IntersectionObserver(([en]) => {
      tampil = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (tampil) { akhir = performance.now(); raf = requestAnimationFrame(loop); }
    });
    io.observe(el.parentElement);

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
    <div className="lanyard-panggung">
      <div className="lanyard-ayun" ref={ayun}>
        <svg className="lanyard-tali" viewBox="0 0 200 170" aria-hidden="true">
          <defs>
            <linearGradient id="tali" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#8f6fff" stopOpacity="0.15" />
              <stop offset="1" stopColor="#6a48e6" />
            </linearGradient>
          </defs>
          <path d="M28 0 L92 158" stroke="url(#tali)" strokeWidth="9" strokeLinecap="round" />
          <path d="M172 0 L108 158" stroke="url(#tali)" strokeWidth="9" strokeLinecap="round" />
        </svg>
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
      <p className="lanyard-petunjuk">&lt; drag me /&gt;</p>
    </div>
  );
}

export default Lanyard;
