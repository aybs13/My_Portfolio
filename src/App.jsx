import React, { useState, useEffect, lazy, Suspense } from "react";
import Preloader from "./components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer";
import Background from "./components/Background";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Reveal3D from "./components/Reveal3D";
import SysStatus from "./components/SysStatus";
import KontakModal from "./components/KontakModal";

// Halaman selain Home dimuat saat dibuka saja, sehingga muatan awal lebih ringan.
// Resume membawa pdf.js yang besar, jadi tidak ikut di halaman pertama.
const About = lazy(() => import("./components/About/About"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Resume = lazy(() => import("./components/Resume/ResumeNew"));
const Sertifikat = lazy(() => import("./components/Sertifikat/Sertifikat"));

function App() {
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => updateLoad(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <Preloader load={load} />
      <Background />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <Navbar />
        <ScrollToTop />
        <Reveal3D />
        <Suspense fallback={<div className="page-fallback" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/sertifikat" element={<Sertifikat />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Suspense>
        <Footer />
        <SysStatus />
        <KontakModal />
      </div>
    </Router>
  );
}

export default App;
