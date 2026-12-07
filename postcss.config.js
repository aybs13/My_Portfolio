import purgecss from "@fullhuman/postcss-purgecss";

/**
 * PurgeCSS hanya saat build produksi: membuang aturan CSS (kebanyakan dari
 * Bootstrap) yang tidak pernah dipakai di kode. Kelas yang dibuat secara
 * dinamis oleh react-bootstrap / pustaka lain dimasukkan ke safelist.
 */
const produksi = process.env.NODE_ENV === "production";

export default {
  plugins: produksi
    ? [
        purgecss({
          content: ["./index.html", "./src/**/*.{js,jsx}"],
          defaultExtractor: (isi) => isi.match(/[\w-/:%.]+(?<!:)/g) || [],
          safelist: {
            standard: ["html", "body", "show", "collapse", "collapsing", "fade", "active", "disabled"],
            greedy: [
              /^navbar/, /^nav/, /^btn/, /^card/, /^col/, /^row/, /^container/, /^g-/,
              /^kubus/, /^react-pdf/, /^react-activity-calendar/, /^Typewriter/,
              /textLayer/, /annotationLayer/, /^page/, /data-/, /mode/, /tampil/, /ganti-mode/,
              // kelas yang dirakit react-bootstrap dari props (fixed="top", bg, dll.)
              /^fixed-/, /^sticky-/, /^bg-/, /^text-/, /^visually-hidden/, /^img-/, /^figure/,
            ],
          },
          variables: false,
          keyframes: false,
          fontFace: false,
        }),
      ]
    : [],
};
