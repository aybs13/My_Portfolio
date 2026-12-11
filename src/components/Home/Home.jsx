import React, { useCallback, useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsBriefcase, BsTerminal, BsLayers, BsGrid3X3Gap, BsEnvelope, BsGithub, BsDownload, BsAward, BsPatchCheck, BsController, BsYoutube } from "react-icons/bs";
import { TbCode, TbServer2, TbCurrencyEthereum, TbShieldLock } from "react-icons/tb";
import Type from "./Type";
import Lanyard from "../Lanyard";
import Cube3D from "../Cube3D";
import { SOSIAL } from "../Socials";
import { PROYEK } from "../../data/proyek";
import { SERTIFIKAT } from "../../data/sertifikat";
import { GAME, SISTEM_GAME, SEDANG_DIBANGUN } from "../../data/gamedev";
import { bukaKontak } from "../KontakModal";
import cv from "../../Assets/AyubCV.pdf";
import { useLang, Html } from "../../i18n";

const NAMA = "Ayub Rantesalu";

// Sertifikat di beranda: satu per kategori (yang terbaru), maksimal 4,
// supaya bidang dan penerbitnya bervariasi.
const SERTIF_UNGGULAN = SERTIFIKAT.filter(
  (s, i, arr) => arr.findIndex((x) => x.kategori === s.kategori) === i
).slice(0, 4);

const PENGALAMAN = [
  {
    judul: "Game Developer — 555 Island (Roblox)",
    tempat: { en: "@Own game, live with players", id: "@Game sendiri, dimainkan pemain sungguhan" },
    isi: {
      en: "Build and run a social hangout game in Luau: a synced multi-client music system with DJ mode and vote-skip, Saweria/Sociabuzz donation integration, VIP gamepasses hardened with DataStore retries and purchase deduplication, and a role system spanning 12+ scripts.",
      id: "Membangun dan mengelola game hangout sosial dengan Luau: sistem musik yang sinkron di semua pemain dengan mode DJ dan vote-skip, integrasi donasi Saweria/Sociabuzz, gamepass VIP yang diperkuat dengan retry DataStore dan anti pembelian ganda, serta sistem role yang mencakup 12+ script.",
    },
  },
  {
    judul: "AI Website Generator for MSMEs",
    tempat: { en: "@Final Project (Thesis)", id: "@Tugas Akhir" },
    isi: {
      en: "Built a Next.js + TypeScript app that turns a short business form into a full company-profile website: a language model fills a validated schema with automatic retries, rendered with 10 design themes.",
      id: "Membangun aplikasi Next.js + TypeScript yang mengubah formulir singkat tentang usaha menjadi website profil lengkap: model bahasa mengisi skema tervalidasi dengan pengulangan otomatis, ditampilkan dengan 10 tema desain.",
    },
  },
  {
    judul: "Solana NFT Marketplace",
    tempat: { en: "@Freelance Project", id: "@Proyek Freelance" },
    isi: {
      en: "Developed and maintained the back-end of a decentralized NFT marketplace on Solana, integrating blockchain APIs for minting, buying, and selling, with Context API keeping the UI in sync in real time.",
      id: "Mengembangkan dan memelihara back-end NFT marketplace terdesentralisasi di Solana, mengintegrasikan API blockchain untuk mencetak, membeli, dan menjual NFT, dengan Context API yang menjaga tampilan tetap sinkron secara real-time.",
    },
  },
  {
    judul: "Full Stack Developer — Virtual Tour Web App",
    tempat: { en: "@North Toraja Tourism Office (client)", id: "@Dinas Pariwisata Toraja Utara (klien)" },
    isi: {
      en: "Built and deployed an immersive virtual tour with React and Next.js: interactive maps, hotspots and info panels, lazy-loaded media for fast loading, and custom API integrations for dynamic content.",
      id: "Membangun dan men-deploy tur virtual imersif dengan React dan Next.js: peta interaktif, hotspot dan panel informasi, media yang dimuat secara lazy agar cepat, serta integrasi API untuk konten dinamis.",
    },
  },
];

const KEAHLIAN = [
  "API Development", "Front-End Web Dev", "Back-End Web Dev", "React", "Next.js",
  "Penetration Testing", "Problem Solving", "Teamwork", "Leadership",
];

const BAHASA = [
  [{ en: "English", id: "Inggris" }, "lv.fluent"],
  [{ en: "Indonesian", id: "Indonesia" }, "lv.native"],
  [{ en: "Chinese Mandarin", id: "Mandarin" }, "lv.basic"],
];

// Galeri beranda: proyek yang punya studi kasus tampil lebih dulu.
const GALERI = [...PROYEK.filter((x) => x.slug), ...PROYEK.filter((x) => !x.slug)].slice(0, 4);

const ARSENAL = [
  { judul: "Front_End", Ikon: TbCode, isi: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Vite" },
  { judul: "Back_End", Ikon: TbServer2, isi: "Node.js, Express.js, PHP, CodeIgniter 4, MySQL, Sequelize, REST API" },
  { judul: "Web3_Chain", Ikon: TbCurrencyEthereum, isi: "Solidity, Hardhat, ethers.js, Solana, Metaplex, IPFS / Pinata" },
  { judul: "Sec_Ops", Ikon: TbShieldLock, isi: "Penetration Testing, Secure Coding, Auth & JWT, Payment Gateway (Midtrans)" },
];

/** Mengetik nama satu per satu huruf saat halaman dibuka, lalu kursor berkedip. */
function NamaDiketik() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(NAMA.length); return; }
    if (n >= NAMA.length) return;
    const t = setTimeout(() => setN(n + 1), n === 0 ? 650 : 70);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <>
      <span className="ungu-gradasi">{NAMA.slice(0, n)}</span>
      <span className="kursor-kedip">_</span>
    </>
  );
}

function JudulSeksi({ Ikon, children, tengah }) {
  return (
    <h2 className={`judul-terminal muncul-3d ${tengah ? "tengah" : ""}`}>
      {Ikon && <Ikon className="judul-ikon" />} {children}
    </h2>
  );
}

function Home() {
  // sisi dadu terakhir yang muncul saat dadu di Technical_Arsenal dilempar
  const [dadu, setDadu] = useState(null);
  const onRoll = useCallback((sisi) => setDadu(sisi), []);
  const { t, p: pilih, lang } = useLang();

  return (
    <section className="beranda">
      {/* ---------- HERO ---------- */}
      <Container className="hero">
        <div className="hero-kiri">
          <span className="pil-status muncul-3d"><i /> SYSTEM ONLINE</span>
          <h1 className="hero-judul muncul-3d" style={{ "--tunda": "80ms" }}>
            Initialize <br className="d-none d-lg-block" />
            <NamaDiketik />
          </h1>
          <div className="hero-peran muncul-3d" style={{ "--tunda": "160ms" }}>
            <Type key={lang} />
          </div>
          <Html k="hero.teks" as="p" className="hero-teks muncul-3d" style={{ "--tunda": "220ms" }} />
          <div className="chip-baris muncul-3d" style={{ "--tunda": "280ms" }}>
            <span className="chip">@aybs_pl</span>
            <span className="chip">⌖ Node: Rantepao, Toraja</span>
            <span className="chip">Dev Stack: #Next.js #React #Solidity</span>
          </div>
          <div className="hero-aksi muncul-3d" style={{ "--tunda": "340ms" }}>
            <Link to="/project" className="tombol-utama">Explore_Projects()</Link>
            <a href={cv} download="Ayub-Rantesalu-CV.pdf" className="tombol-garis">
              <BsDownload /> Download_CV()
            </a>
          </div>
        </div>
        <div className="hero-kanan">
          <Lanyard />
        </div>
      </Container>

      {/* ---------- PENGALAMAN & KEAHLIAN ---------- */}
      <Container className="seksi" id="experience">
        <div className="dua-kolom">
          <div>
            <JudulSeksi Ikon={BsBriefcase}>$ Work_Experience</JudulSeksi>
            <ol className="timeline">
              {PENGALAMAN.map((x, i) => (
                <li key={x.judul} className="muncul-3d" style={{ "--tunda": `${i * 90}ms` }}>
                  <h3>{x.judul}</h3>
                  <span className="timeline-tempat">{pilih(x.tempat)}</span>
                  <p>{pilih(x.isi)}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <JudulSeksi Ikon={BsTerminal}>$ Skills_Log</JudulSeksi>
            <div className="kartu-kaca muncul-3d">
              <p className="kaca-label">{t("skills.core")}</p>
              <div className="chip-baris">
                {KEAHLIAN.map((k) => <span className="chip" key={k}>{k}</span>)}
              </div>
            </div>
            <div className="kartu-kaca muncul-3d" style={{ "--tunda": "100ms" }}>
              <p className="kaca-label">{t("skills.lang")}</p>
              {BAHASA.map(([b, lv]) => (
                <div className="bahasa" key={b.en}>
                  <span>{pilih(b)}</span>
                  <span className="bahasa-lv">{t(lv)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* ---------- ARSENAL ---------- */}
      <Container className="seksi" id="stack">
        <JudulSeksi tengah>
          # Technical_Arsenal <span className="redup">(Mix: Dev-Sec-Web3)</span>
        </JudulSeksi>
        <div className="arsenal">
          <div className="arsenal-kubus">
            <Cube3D onRoll={onRoll} />
            <p className="dadu-hasil" aria-live="polite">
              {dadu ? (
                <>&gt; {t("dadu.hasil")}: <b>{dadu.label}</b> → {ARSENAL[dadu.arsenal].judul}</>
              ) : (
                <>{t("dadu.klik")}</>
              )}
            </p>
          </div>
          <div className="arsenal-grid">
            {ARSENAL.map(({ judul, Ikon, isi }, i) => (
              <div
                className="kartu-arsenal muncul-3d"
                data-sorot={dadu && dadu.arsenal === i ? "1" : undefined}
                key={judul}
                style={{ "--tunda": `${i * 90}ms` }}
              >
                <Ikon className="arsenal-ikon" />
                <h3>{judul}</h3>
                <p>{isi}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>

      {/* ---------- GALERI PROYEK ---------- */}
      <Container className="seksi" id="projects">
        <JudulSeksi Ikon={BsLayers}>/Gallery_Modules</JudulSeksi>
        <div className="galeri">
          {GALERI.map((x, i) => (
            <article className="modul muncul-3d" key={x.title} style={{ "--tunda": `${(i % 2) * 110}ms` }}>
              <div className="modul-gambar">
                <img src={x.imgPath} alt={x.title} loading="lazy" />
              </div>
              <div className="modul-isi">
                <h3>&gt; {x.title}</h3>
                <span className="modul-kategori">{pilih(x.kategori)}</span>
                <p>{pilih(x.description)}</p>
                <div className="chip-baris">
                  {x.tags.map((tag) => <span className="chip chip-kecil" key={tag}>{tag}</span>)}
                </div>
                <div className="modul-tautan-baris">
                  {x.slug && (
                    <Link className="modul-tautan" to={`/project/${x.slug}`}>
                      <BsLayers /> {t("galeri.studi")}
                    </Link>
                  )}
                  {x.ghLink && (
                    <a className="modul-tautan" href={x.ghLink} target="_blank" rel="noreferrer">
                      <BsGithub /> {t("galeri.kode")}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="tengah-aksi muncul-3d">
          <Link to="/project" className="tombol-garis">
            <BsGrid3X3Gap /> View_All_Modules({PROYEK.length})
          </Link>
        </div>
      </Container>

      {/* ---------- GAME DEV ---------- */}
      <Container className="seksi" id="gamedev">
        <JudulSeksi Ikon={BsController}>
          /Game_Dev <span className="redup">({GAME.nama})</span>
        </JudulSeksi>
        <div className="kartu-kaca game-intro muncul-3d">
          <p className="kaca-label">// {GAME.platform}</p>
          <p>{pilih(GAME.ringkas)}</p>
          <div className="modul-tautan-baris">
            {GAME.gameLink && (
              <a className="modul-tautan" href={GAME.gameLink} target="_blank" rel="noreferrer">
                <BsController /> {t("game.main")}
              </a>
            )}
            <a className="modul-tautan" href={GAME.youtube} target="_blank" rel="noreferrer">
              <BsYoutube /> {t("game.youtube")}
            </a>
          </div>
        </div>
        <div className="game-grid">
          {SISTEM_GAME.map((x, i) => (
            <div className="kartu-arsenal game-kartu muncul-3d" key={x.judul} style={{ "--tunda": `${(i % 3) * 90}ms` }}>
              <h3>{x.judul}</h3>
              <p>{pilih(x.isi)}</p>
            </div>
          ))}
          <div className="kartu-arsenal game-kartu kartu-sedang muncul-3d">
            <span className="pil-status"><i /> {t("game.sedang")}</span>
            <h3>{SEDANG_DIBANGUN.judul}</h3>
            <p>{pilih(SEDANG_DIBANGUN.isi)}</p>
            <div className="chip-baris">
              {SEDANG_DIBANGUN.tags.map((tag) => <span className="chip chip-kecil" key={tag}>{tag}</span>)}
            </div>
            {SEDANG_DIBANGUN.repo && (
              <a className="modul-tautan" href={SEDANG_DIBANGUN.repo} target="_blank" rel="noreferrer">
                <BsGithub /> {t("galeri.kode")}
              </a>
            )}
          </div>
        </div>
      </Container>

      {/* ---------- SERTIFIKAT ---------- */}
      <Container className="seksi" id="certificates">
        <JudulSeksi Ikon={BsAward}>/Certificates_Log</JudulSeksi>
        <div className="sertif-ringkas muncul-3d">
          <span className="sertif-total"><b>{SERTIFIKAT.length}</b> {t("sertif.total")}</span>
          <div className="chip-baris">
            {Object.entries(
              SERTIFIKAT.reduce((acc, s) => ({ ...acc, [s.kategori]: (acc[s.kategori] || 0) + 1 }), {})
            ).map(([k, n]) => (
              <span className="chip chip-kecil" key={k}>{k} · {n}</span>
            ))}
          </div>
        </div>
        <div className="sertif-beranda">
          {SERTIF_UNGGULAN.map((s, i) => (
            <Link to="/sertifikat" className="sertif-mini muncul-3d" key={s.judul} style={{ "--tunda": `${i * 90}ms` }}>
              <div className="sertif-mini-gambar">
                <img src={s.thumb || s.gambar} alt={s.judul} loading="lazy" />
              </div>
              <div className="sertif-mini-isi">
                <span className="modul-kategori">{s.kategori}</span>
                <h3>{s.judul}</h3>
                <p><BsPatchCheck /> {s.penerbit} · {s.tanggal}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="tengah-aksi muncul-3d">
          <Link to="/sertifikat" className="tombol-garis">
            <BsAward /> View_All_Certificates({SERTIFIKAT.length})
          </Link>
        </div>
      </Container>

      {/* ---------- KONTAK ---------- */}
      <Container className="seksi" id="contact">
        <div className="kontak muncul-3d">
          <p className="kaca-label">$ connect --with ayub</p>
          <Html k="kontak.judul" as="h2" />
          <p className="kontak-teks">{t("kontak.teks")}</p>
          <div className="hero-aksi tengah">
            <button type="button" onClick={bukaKontak} className="tombol-utama"><BsEnvelope /> Initialize_Contact()</button>
          </div>
          <ul className="kontak-sosial">
            {SOSIAL.map(({ nama, href, Ikon }) => (
              <li key={nama}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={nama}><Ikon /></a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default Home;
