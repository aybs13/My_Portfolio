/**
 * Satu sumber data proyek: dipakai galeri di Home, halaman Projects, dan
 * halaman studi kasus. Teks yang tampil ke pengunjung ditulis dalam dua
 * bahasa ({ en, id }). Proyek dengan `slug` punya halaman studi kasus
 * (lihat src/data/studiKasus.js).
 */
import imgAiGenerator from "../Assets/Projects/ai-website-generator.webp";
import imgNft from "../Assets/Projects/nft-marketplace.webp";
import imgEkantin from "../Assets/Projects/e-kantin.webp";
import imgSpp from "../Assets/Projects/spp-smakat.webp";
import imgAbsensi from "../Assets/Projects/absensi.webp";
import imgSolana from "../Assets/Projects/solana-nft.webp";
import imgTour from "../Assets/Projects/virtual-tour.webp";

export const PROYEK = [
  {
    slug: "ai-website-generator",
    title: "AI Website Generator for MSMEs",
    kategori: { en: "Final Project", id: "Tugas Akhir" },
    tags: ["Next.js", "TypeScript", "LLM API"],
    imgPath: imgAiGenerator,
    description: {
      en: "Turns a short business form into a company-profile and product-catalog website. A language model fills a validated data schema (with automatic retries), which is then mapped to tested React components across 10 design themes. Built with Next.js and TypeScript.",
      id: "Mengubah formulir singkat tentang usaha menjadi website profil dan katalog produk. Model bahasa mengisi skema data yang divalidasi (dengan pengulangan otomatis), lalu dipetakan ke komponen React yang sudah teruji dengan 10 tema desain. Dibangun dengan Next.js dan TypeScript.",
    },
    ghLink: "https://github.com/aybs13/Website-AI-Generator",
    demoLink: "",
  },
  {
    slug: "nft-marketplace",
    title: "NFT Marketplace",
    kategori: { en: "Web3 dApp", id: "Web3 dApp" },
    tags: ["Solidity", "Hardhat", "ethers.js", "IPFS"],
    imgPath: imgNft,
    description: {
      en: "A decentralized marketplace to mint, list, and buy NFTs. An ERC-721 smart contract written in Solidity (OpenZeppelin, Hardhat) powers the market, with a Next.js frontend that talks to the chain through ethers.js and stores NFT metadata on IPFS via Pinata.",
      id: "Marketplace terdesentralisasi untuk mencetak, menjual, dan membeli NFT. Smart contract ERC-721 yang ditulis dengan Solidity (OpenZeppelin, Hardhat) menjalankan pasarnya, dengan frontend Next.js yang terhubung ke blockchain lewat ethers.js dan menyimpan metadata NFT di IPFS melalui Pinata.",
    },
    ghLink: "https://github.com/aybs13/NFTMarketplace",
    demoLink: "",
  },
  {
    title: "E-Kantin Top-up with Midtrans",
    kategori: { en: "Payment System", id: "Sistem Pembayaran" },
    tags: ["CodeIgniter 4", "Midtrans", "MySQL"],
    imgPath: imgEkantin,
    description: {
      en: "A campus cafeteria wallet system built with CodeIgniter 4. Students top up their balance through the Midtrans Snap payment gateway, while admins manage products, users, and the transaction history.",
      id: "Sistem dompet kantin kampus berbasis CodeIgniter 4. Mahasiswa mengisi saldo lewat payment gateway Midtrans Snap, sementara admin mengelola produk, pengguna, dan riwayat transaksi.",
    },
    ghLink: "https://github.com/aybs13/E-kantintopup",
    demoLink: "",
  },
  {
    title: "SMA Katolik Tuition (SPP) Payment",
    kategori: { en: "School System", id: "Sistem Sekolah" },
    tags: ["CodeIgniter 4", "Midtrans", "Excel Export"],
    imgPath: imgSpp,
    description: {
      en: "A school tuition payment system built with CodeIgniter 4. Students pay SPP online through Midtrans Snap; admins manage classes, majors, and users, and export payment reports to Excel.",
      id: "Sistem pembayaran SPP sekolah berbasis CodeIgniter 4. Siswa membayar SPP secara online lewat Midtrans Snap; admin mengelola kelas, jurusan, dan pengguna, serta mengekspor laporan pembayaran ke Excel.",
    },
    ghLink: "https://github.com/aybs13/spp-smakat",
    demoLink: "",
  },
  {
    title: "Employee Attendance API",
    kategori: { en: "REST API", id: "REST API" },
    tags: ["Express.js", "Sequelize", "MySQL"],
    imgPath: imgAbsensi,
    description: {
      en: "A REST API backend for an employee attendance system, built with Express.js, Sequelize, and MySQL, with passwords hashed using bcrypt.",
      id: "Backend REST API untuk sistem absensi pegawai, dibangun dengan Express.js, Sequelize, dan MySQL, dengan kata sandi yang di-hash menggunakan bcrypt.",
    },
    ghLink: "https://github.com/aybs13/absensi-pegawai-backend",
    demoLink: "",
  },
  {
    title: "Solana NFT Marketplace",
    kategori: { en: "Web3 dApp", id: "Web3 dApp" },
    tags: ["Next.js", "Solana", "Metaplex", "Shyft API"],
    imgPath: imgSolana,
    description: {
      en: "An NFT marketplace on the Solana blockchain built with Next.js. Users connect a Phantom wallet, mint NFTs with Metaplex, and list or buy them through the Shyft marketplace API, with shared state managed via the Context API.",
      id: "NFT marketplace di blockchain Solana yang dibangun dengan Next.js. Pengguna menghubungkan dompet Phantom, mencetak NFT dengan Metaplex, lalu menjual atau membelinya lewat Shyft marketplace API, dengan state bersama yang dikelola melalui Context API.",
    },
    ghLink: "https://github.com/aybs13/solana-nft-marketplace",
    demoLink: "",
  },
  {
    slug: "virtual-tour-toraja",
    title: "360° Virtual Tour of Baruppu' Toraja",
    kategori: { en: "Culture Tech", id: "Teknologi Budaya" },
    tags: ["Next.js", "TypeScript", "Three.js", "MySQL"],
    imgPath: imgTour,
    description: {
      en: "A 360° virtual tour of the cultural traditions of Baruppu', Toraja, built with Next.js and TypeScript. Visitors explore panoramic scenes rendered with Panolens/Three.js, read about local traditions and leave testimonials, while an admin dashboard (JWT login, MySQL) manages panoramas, traditions, and reviews with charts.",
      id: "Tur virtual 360° tentang tradisi budaya Baruppu', Toraja, dibangun dengan Next.js dan TypeScript. Pengunjung menjelajahi panorama yang dirender dengan Panolens/Three.js, membaca tradisi setempat, dan memberi testimoni, sementara dasbor admin (login JWT, MySQL) mengelola panorama, tradisi, dan ulasan lengkap dengan grafik.",
    },
    ghLink: "https://github.com/aybs13/Virtual_tour-js",
    demoLink: "",
  },
];
