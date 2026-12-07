import React, { useEffect, useRef, useState } from "react";

/**
 * Widget status melayang di pojok kanan bawah. Semua angkanya nyata:
 * FPS diukur langsung dari browser, uptime adalah lama halaman dibuka.
 * Teks diperbarui lewat ref setiap 500 ms supaya React tidak re-render.
 */
function SysStatus() {
  const [kecil, setKecil] = useState(false);
  const fpsRef = useRef(null);
  const upRef = useRef(null);
  const latRef = useRef(null);

  useEffect(() => {
    if (kecil) return;
    let raf = 0, frame = 0, mulai = performance.now();
    const buka = performance.now();
    const hitung = (t) => {
      frame++;
      if (t - mulai >= 500) {
        const fps = Math.round((frame * 1000) / (t - mulai));
        if (fpsRef.current) {
          fpsRef.current.textContent = fps + " fps";
          fpsRef.current.dataset.baik = fps >= 50 ? "1" : "0";
        }
        const s = Math.floor((t - buka) / 1000);
        if (upRef.current) upRef.current.textContent =
          `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
        frame = 0;
        mulai = t;
      }
      raf = requestAnimationFrame(hitung);
    };
    raf = requestAnimationFrame(hitung);
    const nav = performance.getEntriesByType("navigation")[0];
    if (latRef.current && nav) latRef.current.textContent = Math.round(nav.responseStart - nav.requestStart) + " ms";
    return () => cancelAnimationFrame(raf);
  }, [kecil]);

  return (
    <aside className={`sys-status ${kecil ? "kecil" : ""}`}>
      <button className="sys-kepala" onClick={() => setKecil(!kecil)} aria-label="Buka/tutup status">
        <span>⚡ SYS_STATUS</span>
        <span className="sys-online"><i /> ONLINE</span>
      </button>
      {!kecil && (
        <dl>
          <div><dt>Active_Node:</dt><dd className="sys-pil">RTP-TRJ-13</dd></div>
          <div><dt>Render:</dt><dd ref={fpsRef}>-- fps</dd></div>
          <div><dt>Latency:</dt><dd ref={latRef}>-- ms</dd></div>
          <div><dt>Uptime:</dt><dd ref={upRef}>00:00</dd></div>
        </dl>
      )}
    </aside>
  );
}

export default SysStatus;
