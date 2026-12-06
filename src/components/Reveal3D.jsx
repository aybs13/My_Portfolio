import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Animasi muncul 3D saat digulir.
 * Elemen ber-class "muncul-3d" mulai sedikit miring ke belakang (rotateX),
 * lalu tegak saat masuk layar. Hanya class yang ditambahkan; animasinya
 * sendiri CSS transition pada transform & opacity (diproses GPU).
 * MutationObserver menangkap elemen dari halaman yang dimuat belakangan.
 */
function Reveal3D() {
  const { pathname } = useLocation();

  useEffect(() => {
    const kurangiGerak = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const tampilkan = (el) => el.classList.add("tampil");

    if (kurangiGerak || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".muncul-3d").forEach(tampilkan);
      return;
    }

    const io = new IntersectionObserver(
      (entri) =>
        entri.forEach((e) => {
          if (e.isIntersecting) {
            tampilkan(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    const pindai = () =>
      document.querySelectorAll(".muncul-3d:not(.tampil):not([data-diamati])").forEach((el) => {
        el.setAttribute("data-diamati", "");
        io.observe(el);
      });

    pindai();
    const mo = new MutationObserver(pindai);
    mo.observe(document.getElementById("root"), { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.querySelectorAll("[data-diamati]").forEach((el) => el.removeAttribute("data-diamati"));
    };
  }, [pathname]);

  return null;
}

export default Reveal3D;
