# Ayub Rantesalu — Portfolio

My personal portfolio website, built with **React 18 + Vite**. It showcases my projects, case studies, certificates and resume.

## Features

- Home page with typewriter intro and social links
- About section with skillset and a live GitHub contribution calendar
- Project list and case studies driven by a single data file
- In-browser resume preview and download (react-pdf)
- Light and dark theme, English / Indonesian language switch
- Unused CSS removed at build time with PurgeCSS; SEO and Open Graph meta tags

## Tech stack

React 18 · Vite 6 · React Router 6 · React Bootstrap · react-pdf · PurgeCSS · Vercel

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Structure

| Path | Content |
| --- | --- |
| `src/components/Home` | Home page |
| `src/components/About` | About me, skills, GitHub calendar |
| `src/components/Projects/Projects.jsx` | Projects (add one object to `PROYEK` to add a project) |
| `src/components/Resume` | Resume preview and download (`src/Assets/AyubCV.pdf`) |
| `src/components/Socials.jsx` | Social links used in Home and Footer |
| `src/i18n.jsx` | Translations |
| `src/style.css`, `src/gelap.css` | Light and dark theme |

## Deploy

Deployed on Vercel. `vercel.json` rewrites every route to `index.html` so React Router works on refresh.

## Author

**Ayub Rantesalu** — [GitHub](https://github.com/aybs13) · ayubrantesalu7@gmail.com
