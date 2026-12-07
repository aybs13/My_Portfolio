import React, { useEffect, useState } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { AiOutlineDownload } from "react-icons/ai";
import { useLang } from "../../i18n";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import pdf from "../../Assets/AyubCV.pdf";

// Worker pdf.js ikut dibundel (tidak bergantung pada CDN luar).
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function ResumeNew() {
  const { t } = useLang();
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const ukur = () => setWidth(window.innerWidth);
    ukur();
    window.addEventListener("resize", ukur);
    return () => window.removeEventListener("resize", ukur);
  }, []);

  // Lebar halaman PDF mengikuti layar agar tidak terpotong di HP.
  const lebarHalaman = Math.min(width - 40, 900);

  const TombolUnduh = () => (
    <Row style={{ justifyContent: "center", position: "relative" }}>
      <Button variant="primary" href={pdf} target="_blank" download="Ayub-Rantesalu-CV.pdf" style={{ maxWidth: "250px" }}>
        <AiOutlineDownload />
        &nbsp;{t("resume.unduh")}
      </Button>
    </Row>
  );

  return (
    <div>
      <Container fluid className="resume-section">
        <TombolUnduh />
        <Row className="resume muncul-3d">
          <Document
            file={pdf}
            className="d-flex justify-content-center"
            loading={<p className="section-lead">{t("resume.muat")}</p>}
          >
            <Page pageNumber={1} width={lebarHalaman} />
          </Document>
        </Row>
        <TombolUnduh />
      </Container>
    </div>
  );
}

export default ResumeNew;
