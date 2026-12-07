import React from "react";
import { BsMoonStars, BsSun } from "react-icons/bs";
import { gantiMode, useModeGelap } from "./useMode";

/** Tombol ganti mode gelap/terang di navbar. */
function TombolMode() {
  const gelap = useModeGelap();
  return (
    <button
      type="button"
      className="tombol-mode"
      onClick={gantiMode}
      aria-label={gelap ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
      title={gelap ? "Light mode" : "Dark mode"}
    >
      {gelap ? <BsSun /> : <BsMoonStars />}
    </button>
  );
}

export default TombolMode;
