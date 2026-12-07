import React, { useEffect, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { BsEnvelope } from "react-icons/bs";
import TombolMode from "./TombolMode";
import { bukaKontak } from "./KontakModal";
import { useLang } from "../i18n";

function NavBar() {
  const { lang, setLang, t } = useLang();
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);

  // Listener scroll dipasang SEKALI. Versi lama menambah listener baru
  // setiap kali komponen dirender, sehingga makin lama makin berat.
  useEffect(() => {
    const onScroll = () => updateNavbar(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tutup = () => updateExpanded(false);

  return (
    <Navbar expanded={expand} fixed="top" expand="lg" className={navColour ? "sticky" : "navbar"}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex brand" onClick={tutup}>
          <span className="brand-prompt">&gt;_</span>
          <span className="brand-teks">Ayub.R</span>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            <Nav.Item>
              <Nav.Link as={Link} to="/" onClick={tutup}>
                <span className="nav-prompt">&gt;_</span>{t("nav.home")}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/about" onClick={tutup}>
                <span className="nav-prompt">&gt;_</span>{t("nav.about")}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/project" onClick={tutup}>
                <span className="nav-prompt">&gt;_</span>{t("nav.projects")}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/sertifikat" onClick={tutup}>
                <span className="nav-prompt">&gt;_</span>{t("nav.certs")}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={Link} to="/resume" onClick={tutup}>
                <span className="nav-prompt">&gt;_</span>{t("nav.resume")}
              </Nav.Link>
            </Nav.Item>
            <Nav.Item className="nav-mode">
              <div className="tombol-bahasa" role="group" aria-label={t("lang.label")}>
                {["en", "id"].map((l) => (
                  <button
                    key={l}
                    type="button"
                    className={lang === l ? "aktif" : ""}
                    aria-pressed={lang === l}
                    onClick={() => setLang(l)}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <TombolMode />
            </Nav.Item>
            <Nav.Item className="fork-btn">
              <Button onClick={() => { tutup(); bukaKontak(); }} className="fork-btn-inner">
                <BsEnvelope /> <span className="kontak-label">Initialize_Contact()</span>
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
