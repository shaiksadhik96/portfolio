# Shaik Sadhik – Portfolio

React 19 + Vite + Tailwind CSS 4 + Framer Motion.

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run deploy     # publish dist/ to GitHub Pages
```

- Content lives in `src/data.js`; sections are in `src/components/`.
- Resume: replace `public/Sadhik_Shaik_Resume.pdf` to update the download.
- Contact form: copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` (e.g. a Formspree URL) to send messages directly; otherwise it opens the visitor's email app.
- Press `Ctrl+K` on the site for the command palette.
