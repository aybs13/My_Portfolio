import React, { useCallback, useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsBriefcase, BsTerminal, BsLayers, BsGrid3X3Gap, BsEnvelope, BsGithub, BsDownload, BsAward, BsPatchCheck } from "react-icons/bs";
import { TbCode, TbServer2, TbCurrencyEthereum, TbShieldLock } from "react-icons/tb";
import Type from "./Type";
import Lanyard from "../Lanyard";
import Cube3D from "../Cube3D";
import { SOSIAL } from "../Socials";
import { PROYEK } from "../../data/proyek";
import { SERTIFIKAT } from "../../data/sertifikat";
import { bukaKontak } from "../KontakModal";
import cv from "../../Assets/AyubCV.pdf";

const NAMA = "Ayub Rantesalu";
const EMAIL = "ayubrantesalu7@gmail.com";

// Sertifikat di beranda: satu per kategori (yang terbaru), maksimal 4,
// supaya bidang dan penerbitnya bervariasi.
const SERTIF_UNGGULAN = SERTIFIKAT.filter(
  (s, i, arr) => arr.findIndex((x) => x.kategori === s.kategori) === i
).slice(0, 4);

const PENGALAMAN = [
  {
    judul: "AI Website Generator for MSMEs",
    tempat: "@Final Project (Tugas Akhir)",
    isi: "Built a Next.js + TypeScript app that turns a short business form into a full company-profile website, using the Claude API with schema validation, automatic retries, and 10 design themes.",
  },
  {
    judul: "Solana NFT Marketplace",
    tempat: "@Freelance Project",
    isi: "Developed and maintained the back-end of a decentralized NFT marketplace on Solana, integrating blockchain APIs for minting, buying, and selling, with Context API keeping the UI in sync in real time.",
  },
  {
    judul: "Full Stack Developer — Virtual Tour Web App",
    tempat: "@Freelance Project",
    isi: "Built and deployed an immersive virtual tour with React and Next.js: interactive maps, hotspots and info panels, lazy-loaded media for fast loading, and custom API integrations for dynamic content.",
  },
];

const KEAHLIAN = [
  "API Development", "Front-End Web Dev", "Back-End Web Dev", "React", "Next.js",
  "Penetration Testing", "Problem Solving", "Teamwork", "Leadership",
];

const BAHASA = [
  ["English", "Fluent"],
  ["Indonesian", "Intermediate"],
  ["Chinese Mandarin", "Basic"],
];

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
            <Type />
          </div>
          <p className="hero-teks muncul-3d" style={{ "--tunda": "220ms" }}>
            Full-stack web developer focused on <b>Next.js, React, PHP and JavaScript</b>, with a
            cybersecurity background in penetration testing. I build secure, scalable web apps and
            explore Web3 — from NFT marketplaces to AI-powered tools.
          </p>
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
              {PENGALAMAN.map((p, i) => (
                <li key={p.judul} className="muncul-3d" style={{ "--tunda": `${i * 90}ms` }}>
                  <h3>{p.judul}</h3>
                  <span className="timeline-tempat">{p.tempat}</span>
                  <p>{p.isi}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <JudulSeksi Ikon={BsTerminal}>$ Skills_Log</JudulSeksi>
            <div className="kartu-kaca muncul-3d">
              <p className="kaca-label">// core_skills</p>
              <div className="chip-baris">
                {KEAHLIAN.map((k) => <span className="chip" key={k}>{k}</span>)}
              </div>
            </div>
            <div className="kartu-kaca muncul-3d" style={{ "--tunda": "100ms" }}>
              <p className="kaca-label">// languages</p>
              {BAHASA.map(([b, lv]) => (
                <div className="bahasa" key={b}>
                  <span>{b}</span>
                  <span className="bahasa-lv">{lv}</span>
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
                <>&gt; rolled: <b>{dadu.label}</b> → {ARSENAL[dadu.arsenal].judul}</>
              ) : (
                <>&lt; click the dice /&gt;</>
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
          {PROYEK.slice(0, 4).map((p, i) => (
            <article className="modul muncul-3d" key={p.title} style={{ "--tunda": `${(i % 2) * 110}ms` }}>
              <div className="modul-gambar">
                <img src={p.imgPath} alt={p.title} loading="lazy" />
              </div>
              <div className="modul-isi">
                <h3>&gt; {p.title}</h3>
                <span className="modul-kategori">{p.kategori}</span>
                <p>{p.description}</p>
                <div className="chip-baris">
                  {p.tags.map((t) => <span className="chip chip-kecil" key={t}>{t}</span>)}
                </div>
                {p.ghLink && (
                  <a className="modul-tautan" href={p.ghLink} target="_blank" rel="noreferrer">
                    <BsGithub /> source_code →
                  </a>
                )}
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

      {/* ---------- SERTIFIKAT ---------- */}
      <Container className="seksi" id="certificates">
        <JudulSeksi Ikon={BsAward}>/Certificates_Log</JudulSeksi>
        <div className="sertif-ringkas muncul-3d">
          <span className="sertif-total"><b>{SERTIFIKAT.length}</b> verified credentials</span>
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
                <img src={s.gambar} alt={s.judul} loading="lazy" />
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
          <h2>Let's build something <span className="ungu-gradasi">secure &amp; fast</span>.</h2>
          <p className="kontak-teks">Open for freelance projects, collaboration, or just a chat about web, security and Web3.</p>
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
