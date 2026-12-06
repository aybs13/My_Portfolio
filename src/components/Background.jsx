import React from "react";

/**
 * Latar putih-ungu untuk seluruh halaman. Menggantikan tsParticles yang
 * menggambar 160 titik di kanvas setiap frame. Bercak di sini hanya
 * digeser pelan dengan transform (diproses GPU), jadi nyaris tanpa beban.
 */
function Background() {
  return (
    <div className="bg-latar" aria-hidden="true">
      <span className="bg-bercak bg-bercak-1" />
      <span className="bg-bercak bg-bercak-2" />
      <span className="bg-bercak bg-bercak-3" />
      <span className="bg-kisi" />
    </div>
  );
}

export default Background;
