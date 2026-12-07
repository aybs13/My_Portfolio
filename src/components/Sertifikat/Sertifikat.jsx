import React, { useEffect, useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import { BsAward, BsPatchCheck, BsX, BsBoxArrowUpRight } from "react-icons/bs";
import { SERTIFIKAT } from "../../data/sertifikat";

/**
 * Halaman sertifikat bergaya terminal.
 * - Tombol filter per kategori (dibuat otomatis dari data).
 * - Kartu dengan gambar sertifikat; klik untuk melihat versi besar (lightbox).
 * - Tombol "verify_credential" bila tautan verifikasi tersedia.
 */
function Sertifikat() {
  const [filter, setFilter] = useState("All");
  const [buka, setBuka] = useState(null);

  const kategori = useMemo(
    () => ["All", ...Array.from(new Set(SERTIFIKAT.map((s) => s.kategori).filter(Boolean)))],
    []
  );
  const tampil = filter === "All" ? SERTIFIKAT : SERTIFIKAT.filter((s) => s.kategori === filter);

  // tutup lightbox dengan Esc, dan kunci gulir halaman selama terbuka
  useEffect(() => {
    if (!buka) return;
    const onKey = (e) => e.key === "Escape" && setBuka(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [buka]);

  return (
    <Container fluid className="project-section sertif-section">
      <Container>
        <h1 className="project-heading muncul-3d">
          /Certifi<strong className="purple">cates</strong>
        </h1>
        <p className="section-lead">
          $ ls ./certificates &nbsp;·&nbsp; {SERTIFIKAT.length} credential{SERTIFIKAT.length === 1 ? "" : "s"} found
        </p>

        {kategori.length > 2 && (
          <div className="sertif-filter muncul-3d" role="tablist">
            {kategori.map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={filter === k}
                className={`sertif-filter-btn ${filter === k ? "aktif" : ""}`}
                onClick={() => setFilter(k)}
              >
                {k}
              </button>
            ))}
          </div>
        )}

        {SERTIFIKAT.length === 0 ? (
          <div className="sertif-kosong kartu-kaca muncul-3d">
            <BsAward className="sertif-kosong-ikon" />
            <p className="kaca-label">// certificates.loading…</p>
            <h3>Certificates are being uploaded.</h3>
            <p>Check back soon — verified credentials will appear here.</p>
          </div>
        ) : (
          <div className="sertif-grid">
            {tampil.map((s, i) => (
              <article
                className="sertif-kartu muncul-3d"
                key={s.judul + i}
                style={{ "--tunda": `${(i % 3) * 100}ms` }}
              >
                <button type="button" className="sertif-gambar" onClick={() => setBuka(s)} aria-label={`Lihat sertifikat ${s.judul}`}>
                  <img src={s.gambar} alt={s.judul} loading="lazy" />
                  <span className="sertif-perbesar">view_full()</span>
                </button>
                <div className="sertif-isi">
                  <span className="modul-kategori">{s.kategori}</span>
                  <h3>&gt; {s.judul}</h3>
                  <p className="sertif-penerbit">
                    <BsPatchCheck /> {s.penerbit}
                    {s.tanggal && <span> · {s.tanggal}</span>}
                  </p>
                  {s.keahlian?.length > 0 && (
                    <div className="chip-baris">
                      {s.keahlian.map((k) => <span className="chip chip-kecil" key={k}>{k}</span>)}
                    </div>
                  )}
                  {s.tautan && (
                    <a className="modul-tautan" href={s.tautan} target="_blank" rel="noreferrer">
                      <BsBoxArrowUpRight /> verify_credential →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>

      {buka && (
        <div className="sertif-lightbox" role="dialog" aria-modal="true" aria-label={buka.judul} onClick={() => setBuka(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <button type="button" className="sertif-tutup" onClick={() => setBuka(null)} aria-label="Tutup">
              <BsX />
            </button>
            <img src={buka.gambar} alt={buka.judul} />
            <figcaption>
              <b>{buka.judul}</b>
              <span>{buka.penerbit}{buka.tanggal ? ` · ${buka.tanggal}` : ""}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </Container>
  );
}

export default Sertifikat;
