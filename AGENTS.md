# AGENTS.md — Instructions for Coding AI Agents

Use this file when editing this portfolio project for the user. It explains the stack, file layout, and project-specific gotchas so you do not break the existing site.

## Stack & requirements

- **Framework:** React 18 (`react`, `react-dom`)
- **Bundler / dev server:** Vite 7 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS **v3** (`tailwind.config.cjs` + `postcss.config.cjs`), plus legacy hand-written CSS in `src/index.css`
- **Icons:** `lucide-react` only (do not add another icon library unless explicitly requested)
- **Language:** JavaScript / JSX (`.jsx`, `.js`) — no TypeScript config is set up
- **Node requirement:** `^20.19.0 || >=22.12.0` (Vite 7 requirement; Node 22 LTS recommended)
- **Routing:** Single-page site with anchor links (`#about`, `#experience`, `#focus`, `#portfolio`, `#vision`, `#contact`). No router library.

## Commands

Run from the project root (the folder containing `package.json`):

```bash
npm install        # or: npm ci (uses package-lock.json)
npm run dev        # local dev server (binds 0.0.0.0 on port 5173 via vite.config.js)
npm run build      # production build to dist/ — MUST pass before finishing changes
npm run preview    # preview dist/ locally
```

There is no test runner or ESLint script configured. Verification = `npm run build` succeeding with zero errors + checking layout/behavior on desktop (~1280px) and mobile (~375px) widths when possible.

## File map

| Path | Role |
| --- | --- |
| `index.html` | HTML shell: `<title>Yabsra Yihenew \| AI, Data & Digital Solutions</title>`, meta description, Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`), and Twitter (`twitter:card` = `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`). |
| `public/` | Holds user-supplied static files served from root URLs. Contains placeholder notes `public/README.md` and `public/documents/README.md`. **The user adds `public/og.png` (1200×630), `public/Yabsra-Yihenew-CV.pdf`, and their documentation PDFs in `public/documents/` themselves — do NOT create dummy PDFs or fake `og.png` binaries.** |
| `src/main.jsx` | Entry point. Renders `<App />` into `#root` inside `<React.StrictMode>` and imports `./index.css`. |
| `src/App.jsx` | **Main source file (~950 lines).** Contains all components (`ExperienceItem`, `ProjectCard`, `Modal`, etc.), `experiences` data, `techProjects` & `documentationProjects` data, image imports, and page sections. |
| `src/index.css` | `@tailwind` directives plus legacy CSS rules after them. **Intentionally untouched — do not clean up or delete these legacy rules unless the user explicitly asks.** |
| `tailwind.config.cjs` | Tailwind content globs (`./index.html`, `./src/**/*.{js,jsx,ts,tsx}`). Theme `extend` is empty. |
| `vite.config.js` | React plugin, `optimizeDeps` for `lucide-react`, `server`/`preview` `host: '0.0.0.0'` and `allowedHosts: true` (needed for Arena/Codespaces proxy previews). |
| `Images/` | **Top-level folder** (capital `I`) containing the 20 `.png` images imported by `src/App.jsx` (do NOT put `og.png` or the CV here — those live in `public/`). |

## Source of truth — never use or edit `untitled`

- The real website is `src/App.jsx` with local images from `Images/` and public files from `public/`.
- The original repository contained a stray file named **`untitled`** at the root: an **outdated backup draft** of `App.jsx` that used generic `images.unsplash.com` URLs and is imported nowhere.
- **Never edit `untitled` and never import from it or copy its text/URLs into `src/App.jsx` unless the user explicitly asks.**

## Content fidelity rules (from the owner)

- Keep the current visual identity: dark backgrounds (`#0a0a0b`, `#0d0d0f`), blue accents (`blue-500`, `blue-400`), `bg-white/5` cards with `border-white/10`, `rounded-3xl` cards, wide-tracked uppercase labels, `SectionHeading` headings, and `useScrollReveal` transitions.
- Do **not** invent facts, numbers, employers, degrees, GPAs, or achievements for the user. Only use text the user provides or text already on the page.
- Keep contact details, GPAs (`3.67` CS / `3.15` Management), Ewnet Solutions project + `"Developed by Ewnet Solutions"` footer credit, Focus copy, Vision quote, modal slideshow behaviour, fonts, and colours unchanged unless the user explicitly asks to change them.

## How `src/App.jsx` is organized (~line numbers)

1. **Imports (lines 1–46):** `lucide-react` icons (`Code`, `FileText`, `Download`, `ArrowUpRight`, `X`, etc.) + static image imports from `/Images/...` (resolved by Vite from project root and bundled into `dist/assets/`). Keep exact letter case (`ui1` → `UI1.png`, `Bensp` → `BensP.png`, `Yesi` → `YesI.png`).
2. **`useScrollReveal` (~line 49):** `IntersectionObserver` (`threshold: 0.1`), reveals once, unobserves. Elements start `opacity-0 translate-y-*` and become visible when scrolled into view. When screenshotting, scroll through the page and wait ~1s for `duration-1000` transitions.
3. **Components & data blocks:**
   - `Nav` (~line 73): links `['About', 'Experience', 'Focus', 'Portfolio', 'Vision']` + right `Contact` button (`hidden lg:block`). `<a>` elements carry explicit `mx-0 text-[9px]...` classes to override legacy `nav a` CSS.
   - `SectionHeading` (~line 105): blue subtitle `<h2>` + white title `<h3>`.
   - `FocusCard` (~line 120): 4 competency cards.
   - `const experiences` (~line 142) + `ExperienceItem` (~line 212): 7-role vertical timeline (`id="experience"`), `useScrollReveal()` inside `ExperienceItem` at top level.
   - **`getDocFiles(project)` (~line 250):** pure helper that normalizes a documentation item's `files` array into `{ label, url }` entries. Accepts **either** simple strings (`"/documents/a.pdf"`) **or** objects (`{ label: "Download PDF", url: "/documents/a.pdf" }`). Used by both `ProjectCard` and `Modal` so labels match.
   - **`ProjectCard` (~line 264):** shared card component for BOTH Tech and Documentation categories (`{ project, category, onOpen }`, where `category` is `'tech'` or `'documentation'`).
     - Calls `useScrollReveal()` at its own top level.
     - Outer card `div` has `!p-0` (`padding: 0 !important`) — **intentional**: legacy `.grid > div { padding: 20px }` in `src/index.css` otherwise adds a double padding frame and narrows inner content by 40px on mobile. Do not remove `!p-0` while `src/index.css` stays unchanged!
     - Inner content has `p-6 sm:p-8 md:p-12`. Type pill uses `whitespace-nowrap tracking-[0.15em] sm:tracking-[0.4em]` so it stays on one line at 375px.
     - Bottom row (`mt-auto ... flex flex-wrap items-center justify-between gap-4`):
       - `'tech'`: shows `Explore` on left and **`Live Preview`** on right: solid blue `<a>` (`href` from `project.liveLink || project.link`, `target="_blank"`, `rel="noopener noreferrer"`, `onClick={e => e.stopPropagation()}`) when a URL exists, otherwise a muted dashed-border `span` placeholder chip with `Live Preview` text.
       - `'documentation'`: shows `Preview` on left; if `getDocFiles(project)` has items, renders `<a href={file.url} download>` buttons (with `e.stopPropagation()` wrapper so clicking downloads without opening the modal); when `files` is empty, shows a small subtle `FileText` icon circle (no broken download links).
   - **`Modal` (~line 355):** slideshow logic untouched (`slides` = `modalImage || image` + `detailImages`, 3000 ms autoplay crossfade, indicators when `slides.length > 1`, closes via backdrop or X button). Below the slideshow:
     - Tech (`!Array.isArray(project.files)`): shows big white **`Live Preview`** `<a>` button when `project.liveLink || project.link` is set (`rel="noopener noreferrer"`).
     - Documentation (`Array.isArray(project.files)`): shows **`Documentation Files`** section listing `<a download>` buttons for each `getDocFiles(project)` item, or a dashed `"Document files coming soon."` box when `files: []` is empty.
4. **`App` (default export, ~line 520):**
   - `const techProjects` (~line 543, inside `App()`): 6 Tech Category items (`Task Sync` → `Tech1`, `Alem Habesha` → `Tech2`, `LeBete` → `Tech3`, `Task Tracker` → `Tech4` — titles taken from text in their screenshots; `Ewnet Solutions` with its original copy/images and `liveLink`/`link` `https://ewnetsolutions.netlify.app`; `UI Design & Graphics` with its 7 design images in `detailImages`). The four individual web items have `image` + `modalImage` set to their own screenshot (`detailImages` not set → 1 crisp slide each).
   - `const documentationProjects` (~line 601, inside `App()`): 4 Documentation Related items — `Ben's Company Profile` (`Bens`), `Ben's Business Proposal` (`Bensp`), `Telemedicine Business Proposal` (`Telemedicine`, description from cover facts: GIZE PLC + Ewnet Solutions), `YesI Clothing Business Plan` (`Yesi`). Each has its own cover as `image` & `modalImage` and **`files: []`** awaiting the user's files.
   - Rendered sections in order: Hero (no `id`), About (`id="about"`), Experience (`id="experience"`), Focus (`id="focus"`), Portfolio (`<section id="portfolio">` — keeps `<SectionHeading title="Recent Projects" subtitle="Portfolio" />`, then **two category groups**: **Tech Category** (`<h3>Tech Category</h3>` + `<div data-category="tech" className="grid md:grid-cols-2 gap-12">` mapping `techProjects` to `<ProjectCard category="tech">`), then **Documentation Related** (`<h3>Documentation Related</h3>` + `<div data-category="documentation" className="grid md:grid-cols-2 gap-12">` mapping `documentationProjects` to `<ProjectCard category="documentation">`) separated by a subtle `mt-24 pt-16 border-t border-white/5` divider), Vision (`id="vision"`), Contact footer (`id="contact"`).

## Project-specific gotchas (important!)

1. **Hooks — safe in `ProjectCard`:** `techProjects` and `documentationProjects` are both mapped over to render `<ProjectCard ... />` components; `useScrollReveal()` lives inside `ProjectCard` at top level. **Never call `useScrollReveal()` directly inside `.map()` in `App`** — always add/map `<ProjectCard>` items so filtering, variable lengths, or adding cards won't trigger React hook-order errors.
2. **Legacy `src/index.css` rules — do not edit `src/index.css`:**
   - `nav a` sets `font-size:12px`, `letter-spacing:0.35em`, `margin:0 10px` — overridden by explicit Tailwind classes on Nav `<a>` elements.
   - `.grid > div` sets `padding:20px` on direct `div` children of `.grid` — neutralized on `ProjectCard` outer cards by `!p-0` (inner content supplies `p-6 sm:p-8 md:p-12`). Other legacy effects (like Education/Focus card padding) are original — leave them.
   - `.container` sets `max-width:1100px; padding:0 24px`. Hero glows use fixed `w-[500px]` inside `overflow-hidden` section — fine.
3. **`public/` vs `Images/`:**
   - `Images/` (capital `I`) = portfolio images imported in `src/App.jsx` via `import X from '/Images/File.png'`.
   - `public/` = non-imported static files referenced by root URL:
     - `public/og.png` → `https://yabsrayihenew.netlify.app/og.png` in `index.html`
     - `public/Yabsra-Yihenew-CV.pdf` → `/Yabsra-Yihenew-CV.pdf` in Hero Download CV button
     - `public/documents/*.pdf` → `/documents/<filename>.pdf` inside `documentationProjects[].files`!
   - In `files` arrays, write URLs starting with `/documents/`, never `import` PDFs into JS.
   - Until the user adds their real files, CV, `og.png`, and empty `files: []` links/files are intentionally not fake-populated.
4. **Content accuracy:** Do not invent client names, outcomes, numbers, GPAs, or achievements. Tech/Doc card names/descriptions come from existing copy or text printed on the cover images themselves. Never edit `untitled`.

## Editing guardrails

- Use existing `lucide-react` icons.
- Preserve responsiveness (`sm:`, `md:`, `lg:` variants alongside mobile base classes).
- Add `rel="noopener noreferrer"` on new `target="_blank"` links.
- Do not modify `untitled`. Do not touch `src/index.css` unless explicitly asked.
- Run `npm run build` after changes and fix all errors. Summarize changed files and tell the user how to preview (`npm run dev`).
