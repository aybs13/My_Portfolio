import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiLinux,
  SiVisualstudiocode,
  SiPostman,
  SiKalilinux,
} from "react-icons/si";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "0ms" }}>
        <SiLinux />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "70ms" }}>
        <SiVisualstudiocode />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "140ms" }}>
        <SiPostman />
      </Col>
      <Col xs={4} md={2} className="tech-icons muncul-3d" style={{ "--tunda": "210ms" }}>
        <SiKalilinux />
      </Col>
    </Row>
  );
}

export default Toolstack;
