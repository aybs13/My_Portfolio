import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import imgAiGenerator from "../../Assets/Projects/ai-website-generator.webp";
import imgNft from "../../Assets/Projects/nft-marketplace.webp";
import imgEkantin from "../../Assets/Projects/e-kantin.webp";
import imgSpp from "../../Assets/Projects/spp-smakat.webp";
import imgAbsensi from "../../Assets/Projects/absensi.webp";
import imgSolana from "../../Assets/Projects/solana-nft.webp";
import imgTour from "../../Assets/Projects/virtual-tour.webp";

/*
 * Daftar proyek. Deskripsi disusun dari README dan isi kode tiap repositori.
 * Tambah proyek baru cukup dengan menambah satu objek di sini.
 */
const PROYEK = [
  {
    title: "AI Website Generator for MSMEs",
    imgPath: imgAiGenerator,
    description:
      "Turns a short business form into a company-profile and product-catalog website. Content is generated with the Claude API, validated against a schema with automatic retries, then mapped to tested React components with 10 design themes. Built with Next.js and TypeScript.",
    ghLink: "https://github.com/aybs13/Website-AI-Generator",
    demoLink: "",
  },
  {
    title: "NFT Marketplace",
    imgPath: imgNft,
    description:
      "A decentralized marketplace to mint, list, and buy NFTs. An ERC-721 smart contract written in Solidity (OpenZeppelin, Hardhat) powers the market, with a Next.js frontend that talks to the chain through ethers.js and stores NFT metadata on IPFS via Pinata.",
    ghLink: "https://github.com/aybs13/NFTMarketplace",
    demoLink: "",
  },
  {
    title: "E-Kantin Top-up with Midtrans",
    imgPath: imgEkantin,
    description:
      "A campus cafeteria wallet system built with CodeIgniter 4. Students top up their balance through the Midtrans Snap payment gateway, while admins manage products, users, and the transaction history.",
    ghLink: "https://github.com/aybs13/E-kantintopup",
    demoLink: "",
  },
  {
    title: "SMA Katolik Tuition (SPP) Payment",
    imgPath: imgSpp,
    description:
      "A school tuition payment system built with CodeIgniter 4. Students pay SPP online through Midtrans Snap; admins manage classes, majors, and users, and export payment reports to Excel.",
    ghLink: "https://github.com/aybs13/spp-smakat",
    demoLink: "",
  },
  {
    title: "Employee Attendance API",
    imgPath: imgAbsensi,
    description:
      "A REST API backend for an employee attendance system, built with Express.js, Sequelize, and MySQL, with passwords hashed using bcrypt.",
    ghLink: "https://github.com/aybs13/absensi-pegawai-backend",
    demoLink: "",
  },
  {
    title: "Solana NFT Marketplace",
    imgPath: imgSolana,
    description:
      "An NFT marketplace on the Solana blockchain built with Next.js. Users connect a Phantom wallet, mint NFTs with Metaplex, and list or buy them through the Shyft marketplace API, with shared state managed via the Context API.",
    ghLink: "https://github.com/aybs13/solana-nft-marketplace",
    demoLink: "",
  },
  {
    title: "360° Virtual Tour of Baruppu' Toraja",
    imgPath: imgTour,
    description:
      "A 360° virtual tour of the cultural traditions of Baruppu', Toraja, built with Next.js and TypeScript. Visitors explore panoramic scenes rendered with Panolens/Three.js, read about local traditions and leave testimonials, while an admin dashboard (JWT login, MySQL) manages panoramas, traditions, and reviews with charts.",
    ghLink: "https://github.com/aybs13/Virtual_tour-js",
    demoLink: "",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading muncul-3d">
          My Recent <strong className="purple">Works</strong>
        </h1>
        <p className="section-lead">Here are a few projects I've worked on recently.</p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {PROYEK.map((p, i) => (
            <Col
              md={6}
              lg={4}
              className="project-card muncul-3d"
              key={p.title}
              style={{ "--tunda": `${(i % 3) * 110}ms` }}
            >
              <ProjectCard {...p} isBlog={false} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
