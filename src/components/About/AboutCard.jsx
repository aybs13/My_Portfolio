import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { useLang, Html } from "../../i18n";
import { SERTIFIKAT } from "../../data/sertifikat";

function AboutCard() {
  const { t } = useLang();
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <Html k="about.p1" as="p" style={{ textAlign: "justify" }} />
          <Html k="about.p2" as="p" style={{ textAlign: "justify" }} vars={{ n: SERTIFIKAT.length }} />
          <p style={{ textAlign: "justify" }}>{t("about.p3")}</p>
          <ul>
            {t("about.hobi").map((h) => (
              <li className="about-activity" key={h}>
                <ImPointRight /> {h}
              </li>
            ))}
          </ul>
          <p style={{ color: "var(--ungu-2)", marginTop: "20px" }}>{t("about.kutipan")}</p>
          <footer className="blockquote-footer">Ayub Rantesalu</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
