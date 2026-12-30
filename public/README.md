# Placeholder note — files to add yourself in `public/`

No images or PDFs are generated or faked here. Add your real files to this `public/` folder with these exact filenames:

## 1. `public/og.png` (Open Graph / social share preview image)
- **Expected size:** `1200 × 630` px (PNG format).
- **Where it is already referenced:** `index.html` uses:
  - `og:image` → `https://yabsrayihenew.netlify.app/og.png`
  - `twitter:image` → `https://yabsrayihenew.netlify.app/og.png`
  (and `twitter:card` is `summary_large_image`).

## 2. `public/Yabsra-Yihenew-CV.pdf` (your CV)
- **Expected filename:** `Yabsra-Yihenew-CV.pdf` (exact spelling and hyphenation).
- **Where it is already linked:** The **Download CV** button in the Hero section links to `/Yabsra-Yihenew-CV.pdf`.

## Why put them in `public/`?
Vite serves everything inside `public/` from the **root URL** (`/`):
- During `npm run dev`, `public/og.png` is available at `http://localhost:5173/og.png` and `public/Yabsra-Yihenew-CV.pdf` at `/Yabsra-Yihenew-CV.pdf`.
- During `npm run build`, Vite copies them straight into `dist/og.png` and `dist/Yabsra-Yihenew-CV.pdf` so Netlify serves them at:
  - `https://yabsrayihenew.netlify.app/og.png`
  - `https://yabsrayihenew.netlify.app/Yabsra-Yihenew-CV.pdf`

Until you add the two real files, those two URLs will simply not resolve to your assets yet — that is expected. No import statements are needed for files in `public/`.
