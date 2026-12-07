/**
 * Satu sumber data proyek: dipakai galeri di Home dan halaman Projects.
 * Tambah proyek baru cukup dengan menambah satu objek di sini.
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
    title: "AI Website Generator for MSMEs",
    kategori: "Final Project",
    tags: ["Next.js", "TypeScript", "Claude API"],
    imgPath: imgAiGenerator,
    description:
      "Turns a short business form into a company-profile and product-catalog website. Content is generated with the Claude API, validated against a schema with automatic retries, then mapped to tested React components with 10 design themes. Built with Next.js and TypeScript.",
    ghLink: "https://github.com/aybs13/Website-AI-Generator",
    demoLink: "",
  },
  {
    title: "NFT Marketplace",
    kategori: "Web3 dApp",
    tags: ["Solidity", "Hardhat", "ethers.js", "IPFS"],
    imgPath: imgNft,
    description:
      "A decentralized marketplace to mint, list, and buy NFTs. An ERC-721 smart contract written in Solidity (OpenZeppelin, Hardhat) powers the market, with a Next.js frontend that talks to the chain through ethers.js and stores NFT metadata on IPFS via Pinata.",
    ghLink: "https://github.com/aybs13/NFTMarketplace",
    demoLink: "",
  },
  {
    title: "E-Kantin Top-up with Midtrans",
    kategori: "Payment System",
    tags: ["CodeIgniter 4", "Midtrans", "MySQL"],
    imgPath: imgEkantin,
    description:
      "A campus cafeteria wallet system built with CodeIgniter 4. Students top up their balance through the Midtrans Snap payment gateway, while admins manage products, users, and the transaction history.",
    ghLink: "https://github.com/aybs13/E-kantintopup",
    demoLink: "",
  },
  {
    title: "SMA Katolik Tuition (SPP) Payment",
    kategori: "School System",
    tags: ["CodeIgniter 4", "Midtrans", "Excel Export"],
    imgPath: imgSpp,
    description:
      "A school tuition payment system built with CodeIgniter 4. Students pay SPP online through Midtrans Snap; admins manage classes, majors, and users, and export payment reports to Excel.",
    ghLink: "https://github.com/aybs13/spp-smakat",
    demoLink: "",
  },
  {
    title: "Employee Attendance API",
    kategori: "REST API",
    tags: ["Express.js", "Sequelize", "MySQL"],
    imgPath: imgAbsensi,
    description:
      "A REST API backend for an employee attendance system, built with Express.js, Sequelize, and MySQL, with passwords hashed using bcrypt.",
    ghLink: "https://github.com/aybs13/absensi-pegawai-backend",
    demoLink: "",
  },
  {
    title: "Solana NFT Marketplace",
    kategori: "Web3 dApp",
    tags: ["Next.js", "Solana", "Metaplex", "Shyft API"],
    imgPath: imgSolana,
    description:
      "An NFT marketplace on the Solana blockchain built with Next.js. Users connect a Phantom wallet, mint NFTs with Metaplex, and list or buy them through the Shyft marketplace API, with shared state managed via the Context API.",
    ghLink: "https://github.com/aybs13/solana-nft-marketplace",
    demoLink: "",
  },
  {
    title: "360° Virtual Tour of Baruppu' Toraja",
    kategori: "Culture Tech",
    tags: ["Next.js", "TypeScript", "Three.js", "MySQL"],
    imgPath: imgTour,
    description:
      "A 360° virtual tour of the cultural traditions of Baruppu', Toraja, built with Next.js and TypeScript. Visitors explore panoramic scenes rendered with Panolens/Three.js, read about local traditions and leave testimonials, while an admin dashboard (JWT login, MySQL) manages panoramas, traditions, and reviews with charts.",
    ghLink: "https://github.com/aybs13/Virtual_tour-js",
    demoLink: "",
  },
];
