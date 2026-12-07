import React, { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";
import { BsEnvelope, BsGoogle, BsClipboard, BsCheck2, BsX, BsLinkedin, BsInstagram } from "react-icons/bs";

/**
 * Panel kontak yang dibuka tombol Initialize_Contact().
 *
 * Link mailto: saja sering "tidak terjadi apa-apa" di Windows bila tidak ada
 * aplikasi email bawaan, jadi panel ini memberi pilihan yang pasti berfungsi:
 * tulis langsung di Gmail, salin alamat email, atau aplikasi email bawaan.
 *
 * Dibuka dari mana saja dengan: window.dispatchEvent(new Event("buka-kontak"))
 */
export const EMAIL = "ayubrantesalu7@gmail.com";
export const bukaKontak = () => window.dispatchEvent(new Event("buka-kontak"));

const SUBJEK = "Hello Ayub — from your portfolio";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(SUBJEK)}`;

function KontakModal() {
  const { t } = useLang();
  const [buka, setBuka] = useState(false);
  const [disalin, setDisalin] = useState(false);
  const tutupRef = useRef(null);

  useEffect(() => {
    const onBuka = () => { setDisalin(false); setBuka(true); };
    window.addEventListener("buka-kontak", onBuka);
    return () => window.removeEventListener("buka-kontak", onBuka);
  }, []);

  useEffect(() => {
    if (!buka) return;
    const onKey = (e) => e.key === "Escape" && setBuka(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    tutupRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [buka]);

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (e) {
      // cadangan untuk peramban yang menolak clipboard API
      const t = document.createElement("textarea");
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDisalin(true);
    window.setTimeout(() => setDisalin(false), 2200);
  };

  if (!buka) return null;

  return (
    <div className="kontak-modal" role="dialog" aria-modal="true" aria-labelledby="kontak-judul" onClick={() => setBuka(false)}>
      <div className="kontak-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="kontak-tutup" onClick={() => setBuka(false)} aria-label={t("kontak.tutup")} ref={tutupRef}>
          <BsX />
        </button>
        <p className="kaca-label">$ connect --with ayub</p>
        <h3 id="kontak-judul">Initialize_Contact()</h3>
        <button type="button" className="kontak-email" onClick={salin} title="Salin alamat email">
          <span>{EMAIL}</span>
          {disalin ? <BsCheck2 /> : <BsClipboard />}
        </button>
        <p className="kontak-status" aria-live="polite">{disalin ? "✓ email copied to clipboard" : " "}</p>

        <div className="kontak-pilihan">
          <a href={GMAIL} target="_blank" rel="noreferrer" className="kontak-opsi utama">
            <BsGoogle /> <span>{t("kontak.gmail")}</span>
          </a>
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(SUBJEK)}`} className="kontak-opsi">
            <BsEnvelope /> <span>{t("kontak.mail")}</span>
          </a>
          <a href="https://www.linkedin.com/in/ayub-rantesalu-106361307/" target="_blank" rel="noreferrer" className="kontak-opsi">
            <BsLinkedin /> <span>LinkedIn</span>
          </a>
          <a href="https://www.instagram.com/aybs_pl/" target="_blank" rel="noreferrer" className="kontak-opsi">
            <BsInstagram /> <span>Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default KontakModal;
