# Andrew Park — Portfolio

A single-page portfolio site built with React + Vite. Toggle between "Frontend" and "Full-Stack" modes — the headline, summary, experience bullets, skills, and downloadable resume all update to match.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output goes to `dist/`.

## Deploy

This is a static site after build — deploy the `dist/` folder to Vercel, Netlify, or GitHub Pages.

**Vercel (recommended, matches the featured project's stack):**

```bash
npm i -g vercel
vercel
```

Or connect the repo at vercel.com and it will auto-detect the Vite framework preset (build command `npm run build`, output directory `dist`).

## Structure

- `src/data.js` — all resume content (summary, experience bullets, skills) for both modes, plus the featured project details. Edit this file to update copy without touching layout code.
- `src/App.jsx` — page layout and the mode toggle logic.
- `src/index.css` — dark theme styling.
- `public/resumes/` — the two downloadable resume PDFs.

## Customize

- Add real social links (GitHub, LinkedIn) in `src/App.jsx` next to the email link in the contact section.
- Swap the CSS-drawn project mockup in `App.jsx` (`ProjectMockup`) for a real screenshot by dropping an image into `public/images/` and replacing the component.
