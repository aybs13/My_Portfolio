import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiPhp,
  DiGit,
} from "react-icons/di";
import { SiNextdotjs, SiSolidity, } from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "0ms" }}>
        <DiJavascript1 />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "70ms" }}>
        <DiNodejs />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "140ms" }}>
        <DiReact />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "210ms" }}>
        <DiPython />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "280ms" }}>
        <DiMongodb />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "0ms" }}>
        <SiNextdotjs />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "70ms" }}>
        <SiSolidity />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "140ms" }}>
        <DiPhp />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "210ms" }}>
        <DiGit />
      </Col>
    </Row>
  );
}

export default Techstack;
