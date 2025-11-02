# React Portfolio (Assignment 1)

This project fulfills the COMP229 Assignment 1 requirements:
- 5 pages: Home, About Me, Projects, Services, Contact
- Navigation bar with **custom logo (cat.png)**
- Contact form captures data and redirects to Home
- Internal documentation via comments
- Ready for GitHub + cloud deploy (Vercel/Netlify/Render/Railway)

## Get Started
```bash
npm install
npm run dev
```

If you see a scan error about `react-router-dom`, run:
```bash
npm install react-router-dom
```

## Build
```bash
npm run build
```

## Deploy
- Push to GitHub.
- Use Vercel/Netlify/etc. as a static site (build command `npm run build`, output `dist`).
- For client-side routing, enable **SPA fallback** (redirect all requests to `/index.html`).

## Replace Placeholders
- Replace `Your Name` / contact info under `src/pages`.
- Replace `/public/resume.pdf` with your real resume file.
- Replace project images with your screenshots.
