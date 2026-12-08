/**
 * Daftar sertifikat. Halaman /sertifikat dibangun otomatis dari array ini
 * (urutan = urutan tampil, terbaru di atas).
 *
 * Cara menambah sertifikat:
 * 1. Simpan gambar sertifikat (.webp / .jpg / .png) di src/Assets/Sertifikat/
 * 2. Import gambarnya di bawah, lalu tambahkan satu objek ke SERTIFIKAT.
 *
 * Kolom:
 *   judul     : nama kelas / kursus (sesuai yang tertulis di sertifikat)
 *   penerbit  : lembaga yang menerbitkan
 *   tanggal   : teks bebas, mis. "Sep 2025"
 *   kategori  : dipakai untuk tombol filter
 *   gambar    : hasil import gambar sertifikat
 *   tautan    : link verifikasi kredensial (boleh dikosongkan "")
 *   keahlian  : daftar skill yang ditampilkan sebagai chip
 */

// Gambar penuh (lightbox) + thumbnail 600px (kartu), dimuat lewat glob Vite.
const PENUH = import.meta.glob("../Assets/Sertifikat/*.webp", { eager: true, import: "default" });
const KECIL = import.meta.glob("../Assets/Sertifikat/kecil/*.webp", { eager: true, import: "default" });
const g = (nama) => PENUH[`../Assets/Sertifikat/${nama}.webp`];
const k = (nama) => KECIL[`../Assets/Sertifikat/kecil/${nama}.webp`];

const CP = "CODEPOLITAN";
const ITBOX = "ITBOX";

export const SERTIFIKAT = [
  {
    judul: "Belajar MongoDB",
    penerbit: CP, tanggal: "Dec 2026", kategori: "Back-End",
    gambar: g("cp-mongodb"), thumb: k("cp-mongodb"), tautan: "https://codepolitan.com/c/BEQX6YQ",
    keahlian: ["MongoDB", "NoSQL", "Database"],
  },
  {
    judul: "Revolusi Deployment: Bangun Website dengan AI Assist dan Deploy Instan + Secure di EdgeOne",
    penerbit: CP, tanggal: "Dec 2026", kategori: "DevOps",
    gambar: g("cp-deployment-edgeone"), thumb: k("cp-deployment-edgeone"), tautan: "https://codepolitan.com/c/T8JRBFQ",
    keahlian: ["Deployment", "EdgeOne", "AI Assist"],
  },
  {
    judul: "OSINT untuk Keamanan Siber: Mengungkap Ancaman Tersembunyi dengan OSINT",
    penerbit: CP, tanggal: "Dec 2026", kategori: "Security",
    gambar: g("cp-osint-keamanan-siber"), thumb: k("cp-osint-keamanan-siber"), tautan: "https://codepolitan.com/c/Y5F4DWB",
    keahlian: ["OSINT", "Cyber Security"],
  },
  {
    judul: "Memahami Celah-Celah Keamanan Sistem",
    penerbit: CP, tanggal: "Dec 2026", kategori: "Security",
    gambar: g("cp-celah-keamanan-sistem"), thumb: k("cp-celah-keamanan-sistem"), tautan: "https://codepolitan.com/c/QXVOYQF",
    keahlian: ["Cyber Security", "Vulnerability"],
  },
  {
    judul: "Belajar ReactJS",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: g("cp-reactjs"), thumb: k("cp-reactjs"), tautan: "https://codepolitan.com/c/ZB8TIZP",
    keahlian: ["React", "JavaScript"],
  },
  {
    judul: "Belajar Next.js dengan Headless CMS",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: g("cp-nextjs-headless-cms"), thumb: k("cp-nextjs-headless-cms"), tautan: "https://codepolitan.com/c/7PGAUSM",
    keahlian: ["Next.js", "Headless CMS"],
  },
  {
    judul: "Membangun Situs Statis Super Cepat dengan AstroJs",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: g("cp-astrojs"), thumb: k("cp-astrojs"), tautan: "https://codepolitan.com/c/2I7IVDR",
    keahlian: ["Astro", "Static Site"],
  },
  {
    judul: "Belajar JavaScript Asynchronous",
    penerbit: CP, tanggal: "Sep 2025", kategori: "JavaScript",
    gambar: g("cp-javascript-async"), thumb: k("cp-javascript-async"), tautan: "https://codepolitan.com/c/VJKOLEB",
    keahlian: ["Promise", "Async/Await"],
  },
  {
    judul: "Belajar Konsep OOP di JavaScript",
    penerbit: CP, tanggal: "Nov 2024", kategori: "JavaScript",
    gambar: g("cp-oop-javascript"), thumb: k("cp-oop-javascript"), tautan: "https://codepolitan.com/c/CIVA0IY",
    keahlian: ["OOP", "JavaScript"],
  },
  {
    judul: "Belajar Menjadi Full Stack JavaScript Web Developer Tingkat Mahir",
    penerbit: ITBOX, tanggal: "Nov 2024", kategori: "Full-Stack",
    gambar: g("itbox-fullstack-js-mahir"), thumb: k("itbox-fullstack-js-mahir"), tautan: "",
    keahlian: ["JavaScript", "Full-Stack"],
  },
  {
    judul: "Fullstack Tutorial MongoDB, Express, Vue, Node — Shopping Cart",
    penerbit: CP, tanggal: "Nov 2024", kategori: "Full-Stack",
    gambar: g("cp-mevn-shopping-cart"), thumb: k("cp-mevn-shopping-cart"), tautan: "https://codepolitan.com/c/Y1AB8GG",
    keahlian: ["MongoDB", "Express", "Vue", "Node.js"],
  },
  {
    judul: "Cyber Security and Penetration Testing Fundamental",
    penerbit: CP, tanggal: "Jun 2024", kategori: "Security",
    gambar: g("cp-cyber-security-pentest"), thumb: k("cp-cyber-security-pentest"), tautan: "https://codepolitan.com/c/FQODXJW",
    keahlian: ["Cyber Security", "Penetration Testing"],
  },
  {
    judul: "Membangun Website Wisata Berbasis GIS dan PWA dengan Laravel, React.js dan Mapbox",
    penerbit: CP, tanggal: "May 2024", kategori: "Full-Stack",
    gambar: g("cp-gis-pwa-laravel-react"), thumb: k("cp-gis-pwa-laravel-react"), tautan: "https://codepolitan.com/c/TBKIWXE",
    keahlian: ["Laravel", "React", "Mapbox", "PWA"],
  },
  {
    judul: "Belajar Membuat Halaman Web Dinamis dengan Express.js dan EJS",
    penerbit: CP, tanggal: "May 2024", kategori: "Back-End",
    gambar: g("cp-express-ejs"), thumb: k("cp-express-ejs"), tautan: "https://codepolitan.com/c/SBOKSZI",
    keahlian: ["Express.js", "EJS"],
  },
  {
    judul: "Belajar Dasar Node.js dan NPM",
    penerbit: CP, tanggal: "Apr 2024", kategori: "Back-End",
    gambar: g("cp-nodejs-npm"), thumb: k("cp-nodejs-npm"), tautan: "https://codepolitan.com/c/IFUGYVF",
    keahlian: ["Node.js", "NPM"],
  },
  {
    judul: "Belajar Dasar Express.js",
    penerbit: CP, tanggal: "Apr 2024", kategori: "Back-End",
    gambar: g("cp-expressjs-dasar"), thumb: k("cp-expressjs-dasar"), tautan: "https://codepolitan.com/c/3SCMWXI",
    keahlian: ["Express.js", "REST API"],
  },
  {
    judul: "Cyber Security Course Level Advanced",
    penerbit: ITBOX, tanggal: "Jun 2023", kategori: "Security",
    gambar: g("itbox-cyber-security-advanced"), thumb: k("itbox-cyber-security-advanced"), tautan: "",
    keahlian: ["Cyber Security"],
  },
  {
    judul: "Cyber Security Course Level Basic",
    penerbit: ITBOX, tanggal: "Jun 2023", kategori: "Security",
    gambar: g("itbox-cyber-security-basic"), thumb: k("itbox-cyber-security-basic"), tautan: "",
    keahlian: ["Cyber Security"],
  },
];
