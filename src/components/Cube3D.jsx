import React from "react";
import { DiJavascript1, DiReact, DiNodejs, DiPython } from "react-icons/di";
import { SiSolidity, SiNextdotjs } from "react-icons/si";

/**
 * Kubus 3D berputar dengan ikon teknologi di tiap sisi.
 * Murni CSS 3D transform (diproses GPU) — tanpa WebGL atau pustaka tambahan.
 */
const SISI = [
  { kelas: "depan", Ikon: DiJavascript1, label: "JavaScript" },
  { kelas: "belakang", Ikon: SiSolidity, label: "Solidity" },
  { kelas: "kanan", Ikon: DiReact, label: "React" },
  { kelas: "kiri", Ikon: DiNodejs, label: "Node.js" },
  { kelas: "atas", Ikon: SiNextdotjs, label: "Next.js" },
  { kelas: "bawah", Ikon: DiPython, label: "Python" },
];

function Cube3D() {
  return (
    <div className="kubus-panggung" aria-hidden="true">
      <div className="kubus">
        {SISI.map(({ kelas, Ikon, label }) => (
          <div key={kelas} className={`kubus-sisi kubus-${kelas}`}>
            <Ikon />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="kubus-bayang" />
    </div>
  );
}

export default Cube3D;
