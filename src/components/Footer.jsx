import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { SOSIAL } from "./Socials";
import { useLang } from "../i18n";

function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>{t("footer.dibuat")}</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>© {year} aybs13 · {t("footer.status")}</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            {SOSIAL.map(({ nama, href, Ikon }) => (
              <li className="social-icons" key={nama}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={nama}>
                  <Ikon />
                </a>
              </li>
            ))}
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
