import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Tilt from "react-parallax-tilt";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { BsLayers } from "react-icons/bs";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n";

function ProjectCards(props) {
  const { t, p } = useLang();
  return (
    <Tilt
      className="project-tilt"
      tiltMaxAngleX={5}
      tiltMaxAngleY={5}
      scale={1.01}
      transitionSpeed={1500}
      glareEnable
      glareMaxOpacity={0.12}
      glareColor="#ffffff"
      glareBorderRadius="20px"
    >
      <Card className="project-card-view">
        <Card.Img variant="top" src={props.imgPath} alt={props.title} loading="lazy" />
        <Card.Body>
          <Card.Title>&gt; {props.title}</Card.Title>
          {props.kategori && <span className="modul-kategori">{p(props.kategori)}</span>}
          {props.description && <Card.Text>{p(props.description)}</Card.Text>}
          {props.tags && (
            <div className="chip-baris">
              {props.tags.map((t) => <span className="chip chip-kecil" key={t}>{t}</span>)}
            </div>
          )}
          <div className="project-tombol">
            {/* Tombol hanya muncul bila tautannya ada */}
            {props.slug && (
              <Button as={Link} to={`/project/${props.slug}`} variant="primary" className="btn-studi">
                <BsLayers /> &nbsp;{t("galeri.studi").replace(" →", "")}
              </Button>
            )}
            {props.ghLink && (
              <Button variant="primary" href={props.ghLink} target="_blank" rel="noreferrer">
                <BsGithub /> &nbsp;{props.isBlog ? "Blog" : "GitHub"}
              </Button>
            )}
            {!props.isBlog && props.demoLink && (
              <Button variant="primary" href={props.demoLink} target="_blank" rel="noreferrer">
                <CgWebsite /> &nbsp;Demo
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
    </Tilt>
  );
}
export default ProjectCards;
