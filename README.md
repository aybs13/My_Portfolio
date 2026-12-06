# Ayub Rantesalu — Portfolio

Personal portfolio built with **React 18 + Vite**, React Bootstrap, and a white–purple theme.

## Menjalankan

```bash
npm install
npm run dev       # mode pengembangan  -> http://localhost:5173
npm run build     # build produksi ke folder dist/
npm run preview   # mencoba hasil build
```

## Struktur

- `src/components/Home` — halaman utama
- `src/components/About` — tentang saya, skillset, kalender kontribusi GitHub
- `src/components/Projects/Projects.jsx` — daftar proyek (tambah proyek cukup dengan menambah satu objek di `PROYEK`)
- `src/components/Resume` — pratinjau & unduh CV (`src/Assets/AyubCV.pdf`)
- `src/components/Socials.jsx` — daftar media sosial (dipakai di Home & Footer)
- `src/style.css` — seluruh tema warna

## Deploy

Hasil `npm run build` ada di folder `dist/` dan bisa diunggah ke Vercel, Netlify, atau GitHub Pages.
Karena memakai React Router, atur *rewrite* semua path ke `index.html`
(di Vercel/Netlify ini otomatis untuk proyek Vite).
