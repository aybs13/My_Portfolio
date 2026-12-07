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
import cpEdgeOne from "../Assets/Sertifikat/cp-deployment-edgeone.webp";
import cpOsint from "../Assets/Sertifikat/cp-osint-keamanan-siber.webp";
import cpCelah from "../Assets/Sertifikat/cp-celah-keamanan-sistem.webp";
import cpReact from "../Assets/Sertifikat/cp-reactjs.webp";
import cpNext from "../Assets/Sertifikat/cp-nextjs-headless-cms.webp";
import cpAstro from "../Assets/Sertifikat/cp-astrojs.webp";
import cpAsync from "../Assets/Sertifikat/cp-javascript-async.webp";
import cpOop from "../Assets/Sertifikat/cp-oop-javascript.webp";
import itboxFullstack from "../Assets/Sertifikat/itbox-fullstack-js-mahir.webp";
import cpMevn from "../Assets/Sertifikat/cp-mevn-shopping-cart.webp";
import cpPentest from "../Assets/Sertifikat/cp-cyber-security-pentest.webp";
import cpGis from "../Assets/Sertifikat/cp-gis-pwa-laravel-react.webp";
import cpEjs from "../Assets/Sertifikat/cp-express-ejs.webp";
import cpNode from "../Assets/Sertifikat/cp-nodejs-npm.webp";
import cpExpress from "../Assets/Sertifikat/cp-expressjs-dasar.webp";
import itboxAdvanced from "../Assets/Sertifikat/itbox-cyber-security-advanced.webp";
import itboxBasic from "../Assets/Sertifikat/itbox-cyber-security-basic.webp";

const CP = "CODEPOLITAN";
const ITBOX = "ITBOX";

export const SERTIFIKAT = [
  {
    judul: "Revolusi Deployment: Bangun Website dengan AI Assist dan Deploy Instan + Secure di EdgeOne",
    penerbit: CP, tanggal: "Dec 2026", kategori: "DevOps",
    gambar: cpEdgeOne, tautan: "https://codepolitan.com/c/T8JRBFQ",
    keahlian: ["Deployment", "EdgeOne", "AI Assist"],
  },
  {
    judul: "OSINT untuk Keamanan Siber: Mengungkap Ancaman Tersembunyi dengan OSINT",
    penerbit: CP, tanggal: "Dec 2026", kategori: "Security",
    gambar: cpOsint, tautan: "https://codepolitan.com/c/Y5F4DWB",
    keahlian: ["OSINT", "Cyber Security"],
  },
  {
    judul: "Memahami Celah-Celah Keamanan Sistem",
    penerbit: CP, tanggal: "Dec 2026", kategori: "Security",
    gambar: cpCelah, tautan: "https://codepolitan.com/c/QXVOYQF",
    keahlian: ["Cyber Security", "Vulnerability"],
  },
  {
    judul: "Belajar ReactJS",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: cpReact, tautan: "https://codepolitan.com/c/ZB8TIZP",
    keahlian: ["React", "JavaScript"],
  },
  {
    judul: "Belajar Next.js dengan Headless CMS",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: cpNext, tautan: "https://codepolitan.com/c/7PGAUSM",
    keahlian: ["Next.js", "Headless CMS"],
  },
  {
    judul: "Membangun Situs Statis Super Cepat dengan AstroJs",
    penerbit: CP, tanggal: "Sep 2025", kategori: "Front-End",
    gambar: cpAstro, tautan: "https://codepolitan.com/c/2I7IVDR",
    keahlian: ["Astro", "Static Site"],
  },
  {
    judul: "Belajar JavaScript Asynchronous",
    penerbit: CP, tanggal: "Sep 2025", kategori: "JavaScript",
    gambar: cpAsync, tautan: "https://codepolitan.com/c/VJKOLEB",
    keahlian: ["Promise", "Async/Await"],
  },
  {
    judul: "Belajar Konsep OOP di JavaScript",
    penerbit: CP, tanggal: "Nov 2024", kategori: "JavaScript",
    gambar: cpOop, tautan: "https://codepolitan.com/c/CIVA0IY",
    keahlian: ["OOP", "JavaScript"],
  },
  {
    judul: "Belajar Menjadi Full Stack JavaScript Web Developer Tingkat Mahir",
    penerbit: ITBOX, tanggal: "Nov 2024", kategori: "Full-Stack",
    gambar: itboxFullstack, tautan: "",
    keahlian: ["JavaScript", "Full-Stack"],
  },
  {
    judul: "Fullstack Tutorial MongoDB, Express, Vue, Node — Shopping Cart",
    penerbit: CP, tanggal: "Nov 2024", kategori: "Full-Stack",
    gambar: cpMevn, tautan: "https://codepolitan.com/c/Y1AB8GG",
    keahlian: ["MongoDB", "Express", "Vue", "Node.js"],
  },
  {
    judul: "Cyber Security and Penetration Testing Fundamental",
    penerbit: CP, tanggal: "Jun 2024", kategori: "Security",
    gambar: cpPentest, tautan: "https://codepolitan.com/c/FQODXJW",
    keahlian: ["Cyber Security", "Penetration Testing"],
  },
  {
    judul: "Membangun Website Wisata Berbasis GIS dan PWA dengan Laravel, React.js dan Mapbox",
    penerbit: CP, tanggal: "May 2024", kategori: "Full-Stack",
    gambar: cpGis, tautan: "https://codepolitan.com/c/TBKIWXE",
    keahlian: ["Laravel", "React", "Mapbox", "PWA"],
  },
  {
    judul: "Belajar Membuat Halaman Web Dinamis dengan Express.js dan EJS",
    penerbit: CP, tanggal: "May 2024", kategori: "Back-End",
    gambar: cpEjs, tautan: "https://codepolitan.com/c/SBOKSZI",
    keahlian: ["Express.js", "EJS"],
  },
  {
    judul: "Belajar Dasar Node.js dan NPM",
    penerbit: CP, tanggal: "Apr 2024", kategori: "Back-End",
    gambar: cpNode, tautan: "https://codepolitan.com/c/IFUGYVF",
    keahlian: ["Node.js", "NPM"],
  },
  {
    judul: "Belajar Dasar Express.js",
    penerbit: CP, tanggal: "Apr 2024", kategori: "Back-End",
    gambar: cpExpress, tautan: "https://codepolitan.com/c/3SCMWXI",
    keahlian: ["Express.js", "REST API"],
  },
  {
    judul: "Cyber Security Course Level Advanced",
    penerbit: ITBOX, tanggal: "Jun 2023", kategori: "Security",
    gambar: itboxAdvanced, tautan: "",
    keahlian: ["Cyber Security"],
  },
  {
    judul: "Cyber Security Course Level Basic",
    penerbit: ITBOX, tanggal: "Jun 2023", kategori: "Security",
    gambar: itboxBasic, tautan: "",
    keahlian: ["Cyber Security"],
  },
];
