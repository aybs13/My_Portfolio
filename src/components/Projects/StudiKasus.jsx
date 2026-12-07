import React from "react";
import { Container } from "react-bootstrap";
import { Link, Navigate, useParams } from "react-router-dom";
import { BsGithub, BsBoxArrowUpRight, BsPersonBadge } from "react-icons/bs";
import { PROYEK } from "../../data/proyek";
import { STUDI } from "../../data/studiKasus";
import { useLang } from "../../i18n";

/** Halaman studi kasus satu proyek: masalah, solusi, sorotan teknis, tantangan, galeri. */
function StudiKasus() {
  const { slug } = useParams();
  const { t, p } = useLang();
  const proyek = PROYEK.find((x) => x.slug === slug);
  const studi = STUDI[slug];
  if (!proyek || !studi) return <Navigate to="/project" replace />;

  const lain = PROYEK.filter((x) => x.slug && x.slug !== slug && STUDI[x.slug]);

  return (
    <Container fluid className="studi-section">
      <Container className="studi">
        <Link to="/project" className="studi-kembali">{t("studi.kembali")}</Link>

        <header className="studi-kepala muncul-3d">
          <span className="modul-kategori">{p(proyek.kategori)}</span>
          <h1>&gt; {proyek.title}</h1>
          <p className="studi-ringkas">{p(studi.ringkas)}</p>
          <div className="studi-meta">
            <span className="studi-peran"><BsPersonBadge /> {p(studi.peran)}</span>
            <div className="studi-aksi">
              {proyek.ghLink && (
                <a href={proyek.ghLink} target="_blank" rel="noreferrer" className="tombol-garis">
                  <BsGithub /> {t("studi.kode")}
                </a>
              )}
              {proyek.demoLink && (
                <a href={proyek.demoLink} target="_blank" rel="noreferrer" className="tombol-utama">
                  <BsBoxArrowUpRight /> Live demo
                </a>
              )}
            </div>
          </div>
        </header>

        <figure className="studi-hero muncul-3d">
          <img src={proyek.imgPath} alt={proyek.title} />
        </figure>

        <section className="studi-grid">
          <article className="kartu-kaca muncul-3d">
            <p className="kaca-label">// 01</p>
            <h2>{t("studi.masalah")}</h2>
            <p>{p(studi.masalah)}</p>
          </article>
          <article className="kartu-kaca muncul-3d" style={{ "--tunda": "90ms" }}>
            <p className="kaca-label">// 02</p>
            <h2>{t("studi.solusi")}</h2>
            <p>{p(studi.solusi)}</p>
          </article>
        </section>

        <section className="studi-blok muncul-3d">
          <h2 className="judul-terminal">$ {t("studi.teknis")}</h2>
          <ul className="studi-daftar">
            {p(studi.teknis).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section className="studi-blok muncul-3d">
          <h2 className="judul-terminal">$ {t("studi.tantangan")}</h2>
          <ul className="studi-daftar studi-tantangan">
            {p(studi.tantangan).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>

        <section className="studi-blok muncul-3d">
          <h2 className="judul-terminal">$ {t("studi.stack")}</h2>
          <div className="chip-baris">
            {studi.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
          </div>
        </section>

        {studi.galeri.length > 0 && (
          <section className="studi-galeri">
            {studi.galeri.map((g, i) => (
              <figure className="muncul-3d" key={i} style={{ "--tunda": `${i * 90}ms` }}>
                <img src={g.src} alt={p(g.ket)} loading="lazy" />
                <figcaption>{p(g.ket)}</figcaption>
              </figure>
            ))}
          </section>
        )}

        {lain.length > 0 && (
          <section className="studi-blok">
            <h2 className="judul-terminal">$ {t("studi.lain")}</h2>
            <div className="studi-lain">
              {lain.map((x) => (
                <Link to={`/project/${x.slug}`} className="sertif-mini" key={x.slug}>
                  <div className="sertif-mini-gambar studi-lain-gambar"><img src={x.imgPath} alt={x.title} loading="lazy" /></div>
                  <div className="sertif-mini-isi">
                    <span className="modul-kategori">{p(x.kategori)}</span>
                    <h3>{x.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </Container>
  );
}

export default StudiKasus;
