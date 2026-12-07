import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import { PROYEK } from "../../data/proyek";
import { useLang } from "../../i18n";


function Projects() {
  const { t } = useLang();
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading muncul-3d">
          /Gallery_<strong className="purple">Modules</strong>
        </h1>
        <p className="section-lead">$ ls ./projects --all &nbsp;·&nbsp; {PROYEK.length} {t("proyek.lead")}</p>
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
