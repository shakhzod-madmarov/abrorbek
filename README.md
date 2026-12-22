# Dr. Abrorbek Usarov (`dr-abrorbek.uz`)

Official trilingual personal practice website (`uz`, `ru`, `en`) for **Abrorbek Usarov Baxtiyor o'g'li** — orthodontist and prosthodontist with 8+ years of clinical experience practicing in **Tashkent City**.

## Stack
- React 19 + React Router 7 + Tailwind CSS 3 + Vite 6 SSR static prerendering
- Zero-dependency static SEO generator (`scripts/generate-sitemap.mjs`, `scripts/prerender.mjs`, `scripts/validate-jsonld.mjs`)
- Color System: `#0B132B` (Deep Navy), `#1C2541` (Space Navy), `#3A506B` (Steel Blue), `#5BC0BE` (Teal Accent)

## Local Development
```bash
cd frontend
npm install
npm run dev
```

## Production Build & Verification
```bash
cd frontend
npm run lint
npm run build
npm run verify:seo
```
