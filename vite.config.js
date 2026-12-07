import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Alamat lengkap situs setelah di-deploy, TANPA garis miring di akhir.
// Dipakai untuk gambar pratinjau link di LinkedIn/WhatsApp (index.html).
// Contoh: "https://ayubrantesalu.vercel.app". Bisa juga diisi lewat
// environment variable VITE_SITE_URL di dasbor Vercel/Netlify.
const SITE_URL = "";
process.env.VITE_SITE_URL = process.env.VITE_SITE_URL || SITE_URL;

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Pustaka besar dipisah agar halaman awal termuat lebih cepat
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          bootstrap: ["react-bootstrap"],
        },
      },
    },
  },
});
