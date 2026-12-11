import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

// Alamat lengkap situs setelah di-deploy, TANPA garis miring di akhir.
// Dipakai untuk gambar pratinjau link di LinkedIn/WhatsApp (index.html).
// Contoh: "https://ayubrantesalu.vercel.app". Bisa juga diisi lewat
// environment variable VITE_SITE_URL di dasbor Vercel/Netlify.
const SITE_URL = "https://ayubrantesalu-portfolio.netlify.app";
process.env.VITE_SITE_URL = process.env.VITE_SITE_URL || SITE_URL;

/**
 * Setelah build, buat dist/project/<slug>/index.html untuk setiap proyek yang
 * punya studi kasus. Isinya sama dengan index.html, hanya judul, deskripsi, dan
 * tag Open Graph-nya diganti, sehingga link studi kasus yang dibagikan di
 * LinkedIn/WhatsApp tampil dengan judul proyeknya sendiri. Netlify menyajikan
 * file ini lebih dulu sebelum aturan SPA di public/_redirects.
 */
function halamanStudiKasus() {
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "halaman-studi-kasus",
    apply: "build",
    closeBundle() {
      const dist = path.resolve("dist");
      const indexPath = path.join(dist, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const shell = fs.readFileSync(indexPath, "utf8");
      const data = fs.readFileSync(path.resolve("src/data/proyek.js"), "utf8");
      const blok = data.split(/\n  \{\n/).slice(1);
      let n = 0;
      for (const b of blok) {
        const slug = (b.match(/slug: "([^"]+)"/) || [])[1];
        const title = (b.match(/title: "([^"]+)"/) || [])[1];
        const desc = (b.match(/description: \{\s*en: "((?:[^"\\]|\\.)*)"/) || [])[1];
        if (!slug || !title || !desc) continue;
        const judul = esc(`${title} — Case Study | Ayub Rantesalu`);
        const isi = esc(desc.replace(/\\"/g, '"'));
        const url = `${SITE_URL || process.env.VITE_SITE_URL}/project/${slug}`;
        const html = shell
          .replace(/<title>[^<]*<\/title>/, `<title>${judul}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${isi}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${judul}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${isi}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
          .replace(/(<meta property="og:type" content=")[^"]*/, "$1article")
          .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${judul}`)
          .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${isi}`);
        const dir = path.join(dist, "project", slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
        n++;
      }
      console.log(`[halaman-studi-kasus] ${n} halaman studi kasus dibuat`);
    },
  };
}

export default defineConfig({
  plugins: [react(), halamanStudiKasus()],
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
