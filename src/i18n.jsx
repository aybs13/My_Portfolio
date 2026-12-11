import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

/**
 * Sistem dua bahasa (EN/ID) yang ringan, tanpa pustaka tambahan.
 *
 *   const { lang, setLang, t, p } = useLang();
 *   t("hero.teks")               → teks dari kamus di bawah
 *   p({ en: "...", id: "..." })  → pilih teks dari objek dua bahasa (dipakai data proyek, dll.)
 *
 * Bahasa disimpan di localStorage ("lang"). Bila belum pernah dipilih, mengikuti
 * bahasa peramban (Indonesia → "id", selain itu → "en").
 */
const KAMUS = {
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.projects": "Projects",
    "nav.certs": "Certificates", "nav.resume": "Resume",
    "lang.label": "Bahasa Indonesia",

    "hero.teks": "Full-stack web developer focused on <b>Next.js, React, PHP and JavaScript</b>, with a cybersecurity background in penetration testing. I build secure, scalable web apps and explore Web3 — from NFT marketplaces to AI-powered tools.",
    "hero.drag": "< drag me anywhere />",
    "type": ["Full-Stack Developer | Next.js · React", "Cyber Security | Penetration Testing", "Web3 Explorer | Solidity · Solana"],

    "skills.core": "// core_skills", "skills.lang": "// languages",
    "lv.fluent": "Fluent", "lv.native": "Native", "lv.basic": "Basic",
    "dadu.klik": "< click the dice />", "dadu.hasil": "rolled",
    "galeri.kode": "source_code →", "galeri.studi": "case_study →",
    "game.main": "play_on_roblox →", "game.youtube": "watch_on_youtube →", "game.sedang": "NOW BUILDING",
    "sertif.total": "verified credentials",
    "kontak.judul": "Let's build something <span class=\"ungu-gradasi\">secure &amp; fast</span>.",
    "kontak.teks": "Open for freelance projects, collaboration, or just a chat about web, security and Web3.",

    "proyek.lead": "modules found",
    "sertif.lead": "credentials found", "sertif.semua": "All",
    "sertif.kosong.h": "Certificates are being uploaded.", "sertif.kosong.p": "Check back soon — verified credentials will appear here.",
    "sertif.lihat": "view_full()", "sertif.verif": "verify_credential →",

    "about.judul": "Know Who <strong class=\"purple\">I Am</strong>",
    "about.p1": "Hi, I'm <span class=\"purple\">Ayub Rantesalu</span> from <span class=\"purple\">Rantepao, North Toraja, Indonesia</span>. I'm a <span class=\"purple\">Full-Stack Web Developer</span> with a strong interest in <span class=\"purple\">cybersecurity</span> and <span class=\"purple\">Web3</span>.",
    "about.p2": "I've built freelance projects such as a Solana NFT marketplace and a 360° virtual tour, and my final-year project is an AI website generator for small businesses. I keep learning through courses — so far <span class=\"purple\">{n} verified certificates</span> from CODEPOLITAN and ITBOX.",
    "about.p3": "Besides coding, here are a few other things I enjoy:",
    "about.hobi": ["Playing Video Games", "Basketball", "Traveling"],
    "about.kutipan": "\"Innovation starts with one line of code.\"",
    "about.skill": "Professional <strong class=\"purple\">Skillset</strong>",
    "about.tools": "<strong class=\"purple\">Tools</strong> I use",
    "about.github": "Days I <strong class=\"purple\">Code</strong>",

    "resume.unduh": "Download CV", "resume.muat": "Loading CV…",
    "footer.dibuat": ">_ Designed & built by Ayub Rantesalu", "footer.status": "all systems operational",

    "kontak.salin": "✓ email copied to clipboard", "kontak.gmail": "Write in Gmail", "kontak.mail": "Mail app",
    "kontak.tutup": "Close",
    "form.nama": "Name", "form.email": "Email", "form.pesan": "Message", "form.kirim": "Send_Message()", "form.mengirim": "Sending…",
    "form.terkirim": "✓ message sent — I will reply to your email soon", "form.gagal": "✗ could not send — please use one of the options below",
    "form.atau": "// or reach me directly",

    "studi.kembali": "← back_to_projects", "studi.masalah": "The problem", "studi.solusi": "What I built",
    "studi.teknis": "Technical highlights", "studi.tantangan": "Challenges & lessons", "studi.peran": "My role",
    "studi.stack": "Tech stack", "studi.kode": "View source on GitHub", "studi.lain": "Other case studies",
  },
  id: {
    "nav.home": "Beranda", "nav.about": "Tentang", "nav.projects": "Proyek",
    "nav.certs": "Sertifikat", "nav.resume": "Resume",
    "lang.label": "English",

    "hero.teks": "Full-stack web developer yang berfokus pada <b>Next.js, React, PHP, dan JavaScript</b>, dengan latar belakang keamanan siber di bidang penetration testing. Saya membangun aplikasi web yang aman dan skalabel, serta menjelajahi Web3 — dari NFT marketplace hingga tools berbasis AI.",
    "hero.drag": "< tarik ke mana saja />",
    "type": ["Full-Stack Developer | Next.js · React", "Keamanan Siber | Penetration Testing", "Penjelajah Web3 | Solidity · Solana"],

    "skills.core": "// keahlian_inti", "skills.lang": "// bahasa",
    "lv.fluent": "Fasih", "lv.native": "Bahasa ibu", "lv.basic": "Dasar",
    "dadu.klik": "< klik dadunya />", "dadu.hasil": "keluar",
    "galeri.kode": "kode_sumber →", "galeri.studi": "studi_kasus →",
    "game.main": "main_di_roblox →", "game.youtube": "tonton_di_youtube →", "game.sedang": "SEDANG DIBANGUN",
    "sertif.total": "kredensial terverifikasi",
    "kontak.judul": "Mari membangun sesuatu yang <span class=\"ungu-gradasi\">aman &amp; cepat</span>.",
    "kontak.teks": "Terbuka untuk proyek freelance, kolaborasi, atau sekadar ngobrol soal web, keamanan, dan Web3.",

    "proyek.lead": "modul ditemukan",
    "sertif.lead": "kredensial ditemukan", "sertif.semua": "Semua",
    "sertif.kosong.h": "Sertifikat sedang diunggah.", "sertif.kosong.p": "Segera hadir — kredensial terverifikasi akan tampil di sini.",
    "sertif.lihat": "lihat_penuh()", "sertif.verif": "cek_validitas →",

    "about.judul": "Kenali <strong class=\"purple\">Saya</strong>",
    "about.p1": "Halo, saya <span class=\"purple\">Ayub Rantesalu</span> dari <span class=\"purple\">Rantepao, Toraja Utara, Indonesia</span>. Saya seorang <span class=\"purple\">Full-Stack Web Developer</span> dengan minat besar pada <span class=\"purple\">keamanan siber</span> dan <span class=\"purple\">Web3</span>.",
    "about.p2": "Saya pernah mengerjakan proyek freelance seperti NFT marketplace di Solana dan virtual tour 360°, dan Tugas Akhir saya adalah website generator berbasis AI untuk UMKM. Saya terus belajar lewat kursus — sejauh ini <span class=\"purple\">{n} sertifikat terverifikasi</span> dari CODEPOLITAN dan ITBOX.",
    "about.p3": "Selain ngoding, ini beberapa hal yang saya sukai:",
    "about.hobi": ["Main video game", "Basket", "Jalan-jalan"],
    "about.kutipan": "\"Inovasi dimulai dari satu baris kode.\"",
    "about.skill": "Keahlian <strong class=\"purple\">Profesional</strong>",
    "about.tools": "<strong class=\"purple\">Tools</strong> yang saya pakai",
    "about.github": "Hari-hari Saya <strong class=\"purple\">Ngoding</strong>",

    "resume.unduh": "Unduh CV", "resume.muat": "Memuat CV…",
    "footer.dibuat": ">_ Dirancang & dibangun oleh Ayub Rantesalu", "footer.status": "semua sistem berjalan normal",

    "kontak.salin": "✓ email tersalin", "kontak.gmail": "Tulis di Gmail", "kontak.mail": "Aplikasi email",
    "kontak.tutup": "Tutup",
    "form.nama": "Nama", "form.email": "Email", "form.pesan": "Pesan", "form.kirim": "Kirim_Pesan()", "form.mengirim": "Mengirim…",
    "form.terkirim": "✓ pesan terkirim — saya akan membalas ke email kamu", "form.gagal": "✗ gagal terkirim — silakan pakai salah satu pilihan di bawah",
    "form.atau": "// atau hubungi langsung",

    "studi.kembali": "← kembali_ke_proyek", "studi.masalah": "Masalahnya", "studi.solusi": "Yang saya bangun",
    "studi.teknis": "Sorotan teknis", "studi.tantangan": "Tantangan & pelajaran", "studi.peran": "Peran saya",
    "studi.stack": "Teknologi", "studi.kode": "Lihat kode di GitHub", "studi.lain": "Studi kasus lainnya",
  },
};

const LangContext = createContext(null);

const awal = () => {
  try {
    const s = localStorage.getItem("lang");
    if (s === "en" || s === "id") return s;
  } catch (e) { /* abaikan */ }
  return (navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en";
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(awal);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch (e) { /* abaikan */ }
  }, []);

  const nilai = useMemo(() => ({
    lang,
    setLang,
    t: (k) => KAMUS[lang][k] ?? KAMUS.en[k] ?? k,
    p: (o) => (o && typeof o === "object" && ("en" in o || "id" in o) ? o[lang] ?? o.en : o),
  }), [lang, setLang]);

  return <LangContext.Provider value={nilai}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** Menampilkan teks kamus yang berisi tag HTML sederhana (<b>, <span>, <em>). Isinya milik kita sendiri, bukan masukan pengguna. */
export function Html({ k, as: Tag = "span", vars, ...props }) {
  const { t } = useLang();
  let s = t(k);
  if (vars) Object.entries(vars).forEach(([a, b]) => { s = s.replaceAll(`{${a}}`, b); });
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: s }} />;
}
