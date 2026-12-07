import { useEffect, useState } from "react";

/**
 * Mode tampilan ("gelap" | "terang") disimpan di atribut data-mode pada <html>.
 * Skrip kecil di index.html memasangnya sebelum halaman tampil, jadi tidak ada
 * kilatan putih. Hook ini ikut berubah saat mode diganti.
 */
export const modeKini = () => document.documentElement.dataset.mode === "gelap";

export function gantiMode() {
  const akar = document.documentElement;
  const baru = akar.dataset.mode === "gelap" ? "terang" : "gelap";
  akar.classList.add("ganti-mode");
  akar.dataset.mode = baru;
  try { localStorage.setItem("mode", baru); } catch (e) { /* abaikan */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", baru === "gelap" ? "#0c0a1a" : "#6a48e6");
  window.setTimeout(() => akar.classList.remove("ganti-mode"), 450);
}

export function useModeGelap() {
  const [gelap, setGelap] = useState(modeKini);
  useEffect(() => {
    const mo = new MutationObserver(() => setGelap(modeKini()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  return gelap;
}
