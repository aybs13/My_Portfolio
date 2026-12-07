import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about-ilustrasi.webp";
import Toolstack from "./Toolstack";
import { Html } from "../../i18n";

function About() {
  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <Html k="about.judul" as="h1" style={{ fontSize: "2.1em", paddingBottom: "20px" }} />
            <div className="muncul-3d"><Aboutcard /></div>
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img muncul-3d"
          >
            <img src={laptopImg} alt="about" className="img-fluid" loading="lazy" />
          </Col>
        </Row>
        <Html k="about.skill" as="h1" className="project-heading muncul-3d" />

        <Techstack />

        <Html k="about.tools" as="h1" className="project-heading muncul-3d" />
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;
