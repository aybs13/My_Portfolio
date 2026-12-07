import React from "react";
import NetworkBG from "./NetworkBG";

/**
 * Latar seluruh halaman: gradasi putih-ungu lembut (CSS, tanpa beban) +
 * jaringan titik di canvas (lihat NetworkBG.jsx).
 */
function Background() {
  return (
    <div className="bg-latar" aria-hidden="true">
      <span className="bg-bercak bg-bercak-1" />
      <span className="bg-bercak bg-bercak-2" />
      <span className="bg-kisi" />
      <NetworkBG />
    </div>
  );
}

export default Background;
