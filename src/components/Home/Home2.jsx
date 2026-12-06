import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/profil.webp";
import Tilt from "react-parallax-tilt";
import { SOSIAL } from "../Socials";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description muncul-3d">
            <h1 className="home-about-teks">
            I am a dedicated Cybersecurity Expert, Full-Stack Web Developer, 
            and Web3 Explorer with a passion for designing secure, scalable, 
            and decentralized web applications. My background in cybersecurity equips me to protect systems against diverse vulnerabilities,
            ensuring strong security and resilience. My expertise in full-stack development enables me to create efficient, 
            high-performance solutions for complex technical needs. Leveraging these skills and my Web3 exploration, I excel in building secure, 
            decentralized infrastructures and optimizing web applications for exceptional user experiences while upholding top security standards.
            </h1>
          </Col>
          <Col md={4} className="myAvatar muncul-3d" style={{ "--tunda": "120ms" }}>
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} glareEnable glareMaxOpacity={0.25} glareColor="#ffffff" glareBorderRadius="20%" transitionSpeed={1200}>
              <img src={myImg} className="img-fluid" alt="Ayub Rantesalu" loading="lazy" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social muncul-3d">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              {SOSIAL.map(({ nama, href, Ikon }) => (
                <li className="social-icons" key={nama}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={nama} className="icon-colour home-social-icons">
                    <Ikon />
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
