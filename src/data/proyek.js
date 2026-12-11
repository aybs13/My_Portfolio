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
import imgSolana from "../Assets/Projects/solana-nft.webp";
import imgTour from "../Assets/Projects/virtual-tour.webp";
import imgDesa from "../Assets/Projects/desa-wisata.webp";
import imgBebo from "../Assets/Projects/kelurahan-bebo.webp";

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
    slug: "virtual-tour-toraja",
    title: "360° Virtual Tour of Baruppu' Toraja",
    kategori: { en: "Culture Tech", id: "Teknologi Budaya" },
    tags: ["Next.js 16", "TypeScript", "Three.js", "MySQL"],
    imgPath: imgTour,
    description: {
      en: "A 360° virtual tour of the cultural traditions of Baruppu', Toraja, built for the North Toraja Tourism Office. Visitors move between Panolens/Three.js panoramas, open hotspots about each tradition, and leave rated testimonials. Admins manage everything from a dashboard secured with bcrypt passwords and an httpOnly session cookie. Recently upgraded to Next.js 16 and React 19.",
      id: "Tur virtual 360° tentang tradisi budaya Baruppu', Toraja, dibuat untuk Dinas Pariwisata Toraja Utara. Pengunjung berpindah antar-panorama Panolens/Three.js, membuka hotspot tiap tradisi, dan memberi testimoni beserta rating. Admin mengelola semuanya dari dasbor yang diamankan dengan password bcrypt dan cookie sesi httpOnly. Baru diperbarui ke Next.js 16 dan React 19.",
    },
    ghLink: "https://github.com/aybs13/Virtual_tour-js",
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
    slug: "desa-wisata-negandeng",
    title: "Ne' Gandeng Tourism Village Booking",
    kategori: { en: "Booking System", id: "Sistem Pemesanan" },
    tags: ["CodeIgniter 4.7", "Midtrans", "MySQL"],
    imgPath: imgDesa,
    description: {
      en: "A booking platform for Ne' Gandeng tourism village in Toraja. Guests pick a Tongkonan house or Alang granary, see the price and coupon discount calculated on the server, and pay through Midtrans Snap. Double bookings are blocked by a date-overlap check, payments are confirmed by verified Midtrans notifications, and admins manage units, coupons, bookings, and refunds.",
      id: "Platform pemesanan untuk Desa Wisata Ne' Gandeng di Toraja. Tamu memilih Tongkonan atau Alang (lumbung), melihat harga dan potongan kupon yang dihitung di server, lalu membayar lewat Midtrans Snap. Pemesanan ganda dicegah dengan cek tanggal yang bertumpuk, pembayaran dikonfirmasi lewat notifikasi Midtrans yang diverifikasi, dan admin mengelola unit, kupon, pemesanan, serta refund.",
    },
    ghLink: "https://github.com/aybs13/Desa_wisata",
    demoLink: "",
  },
  {
    slug: "solana-nft-marketplace",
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
    title: "Kelurahan Bebo' Tourism Website",
    kategori: { en: "Village Website", id: "Website Kelurahan" },
    tags: ["React", "Tailwind CSS", "Leaflet"],
    imgPath: imgBebo,
    description: {
      en: "A profile and tourism website for Kelurahan Bebo' in Toraja that introduces its attractions, such as Tongkonan houses, Erong cliff graves, and terraced rice fields, on an interactive Leaflet map, with a photo gallery and contact page.",
      id: "Website profil dan wisata Kelurahan Bebo' di Toraja yang memperkenalkan objek wisatanya, seperti Tongkonan, Erong di tebing batu, dan sawah terasering, lewat peta interaktif Leaflet, galeri foto, dan halaman kontak.",
    },
    ghLink: "https://github.com/aybs13/kelurahan-bebo",
    demoLink: "",
  },
  {
    slug: "e-kantin-midtrans",
    title: "E-Kantin Top-up with Midtrans",
    kategori: { en: "Payment System", id: "Sistem Pembayaran" },
    tags: ["CodeIgniter 4.7", "Midtrans", "MySQL"],
    imgPath: imgEkantin,
    description: {
      en: "A cashless wallet for a campus cafeteria. Students top up through Midtrans Snap and buy meals with one click; balances change in atomic database updates, so they can never go negative or be credited twice. Top-ups are confirmed by signature-verified Midtrans notifications, and admins manage the menu and users.",
      id: "Dompet non-tunai untuk kantin kampus. Mahasiswa mengisi saldo lewat Midtrans Snap dan membeli makanan dengan satu klik; saldo diubah lewat update database yang atomik, sehingga tidak pernah minus atau bertambah dua kali. Top-up dikonfirmasi lewat notifikasi Midtrans yang tanda tangannya diverifikasi, dan admin mengelola menu serta pengguna.",
    },
    ghLink: "https://github.com/aybs13/E-kantintopup",
    demoLink: "",
  },
  {
    slug: "spp-smakat",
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
];
