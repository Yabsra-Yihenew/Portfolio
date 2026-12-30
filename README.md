# Yabsra Yihenew — Portfolio Website

Personal portfolio website built with **React 18**, **Vite 7**, **Tailwind CSS 3**, and **Lucide React** icons.

This folder is the **complete source code** of the website. You can run it on your computer, edit the text/images/links yourself, or open it in an AI coding agent (Cursor, VS Code + Copilot, Windsurf, Claude Code, ChatGPT, etc.) and ask it to make changes for you.

---

## 1. Run the website on your computer

### Step A — Install Node.js (one time)
1. Install **Node.js 22 LTS** (or any version matching `^20.19.0 || >=22.12.0`) from <https://nodejs.org>.
2. Open **Terminal** (macOS/Linux) or **PowerShell** (Windows).
3. Check it installed correctly:
   ```bash
   node -v
   npm -v
   ```

### Step B — Install dependencies and start the dev server
Run these commands **inside this project folder** (the folder containing `package.json`):

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`). The page automatically reloads whenever you save a file.

Other useful commands:

```bash
npm run build     # Build production files into the dist/ folder
npm run preview   # Preview the production build locally
```

> **Note:** Do not double-click `dist/index.html` directly from your file explorer — browsers block some of its file loading. Use `npm run dev` while editing or `npm run preview` to check a build.

---

## 2. Your next steps — adding Live Preview links and Documentation files

Everything is already wired up. You only add URLs and drop files into folders — **no imports needed for PDFs**:

### A. Live Preview links for Tech Category items (`liveLink`)
In `src/App.jsx` find **`const techProjects`** (around **line 543**). Each tech development card has a **`liveLink`** field (currently `""` empty, except `Ewnet Solutions` which already links to `https://ewnetsolutions.netlify.app`).
1. Paste your project's live URL between the quotes (include `https://`):
   ```js
   liveLink: "https://your-project.netlify.app",
   ```
2. Once `liveLink` has a URL:
   - The card's `Live Preview` button turns **solid blue and clickable** (opens your site in a new tab, without opening the modal).
   - Opening the card modal also shows a big white **`Live Preview`** button below the preview image.
3. While `liveLink` is `""`, the card shows a subtle dashed-outline `Live Preview` badge so no broken links exist on the live site.
4. Need to add another tech project or another card? Copy one `{ ... }` block inside `techProjects` and set its `name`, `type`, `desc`, `image` (from `Images/`), and `liveLink`. (Cards render via `<ProjectCard>` which handles its own `useScrollReveal` hook safely.)

Current Tech Category cards: `Task Sync` (`Tech1`), `Alem Habesha` (`Tech2`), `LeBete` (`Tech3`), `Task Tracker` (`Tech4`), `Ewnet Solutions`, and `UI Design & Graphics` (kept so none of your existing designs were deleted).

### B. Documentation files for Documentation Related items (`files`)
Your four documentation covers are now four separate cards under **Documentation Related** (`documentationProjects` in `src/App.jsx` around **line 601**):
- `Ben's Company Profile` (`Bens.png`)
- `Ben's Business Proposal` (`BensP.png`)
- `Telemedicine Business Proposal` (`Telemedicine.png` — GIZE PLC proposal prepared by Ewnet Solutions)
- `YesI Clothing Business Plan` (`YesI.png`)

To attach your real document files:
1. Put your PDFs (or `.docx`, etc.) into the folder **`public/documents/`**.
2. Use simple filenames with **no spaces** (lowercase + hyphens), e.g. `bens-company-profile.pdf`.
3. In `src/App.jsx`, find that document's `files: []` array inside `documentationProjects` and add the path(s), starting with `/documents/`:
   ```js
   // Simple way — filename automatically becomes the button label:
   files: [
     "/documents/bens-company-profile.pdf"
   ]

   // Or with your own button label (you can add several files to one card!):
   files: [
     { label: "Download Company Profile (PDF)", url: "/documents/bens-company-profile.pdf" }
   ]
   ```
4. Save! Your listed files appear as **download buttons directly on the card** (with a `Preview` label for viewing the cover in the modal) AND as large buttons in the modal's **`Documentation Files`** section under the cover preview. Before you add files to `files: []`, the modal cleanly says `"Document files coming soon."` instead of showing broken links.

There are two helper notes saved for you inside `public/`:
- `public/README.md` — explains `og.png` and your CV PDF.
- `public/documents/README.md` — explains adding documentation files.
(Both are plain instruction notes for you — Vite copies files in `public/` into `dist/` on build; you can delete the notes after adding your files if you like.)

### C. Also add these yourself (`public/`)
1. **`public/og.png`** (`1200 × 630` px) — already referenced in `index.html` (`og:image` and `twitter:image` = `https://yabsrayihenew.netlify.app/og.png`).
2. **`public/Yabsra-Yihenew-CV.pdf`** — already linked by the Hero **Download CV** button at `/Yabsra-Yihenew-CV.pdf`.

---

## 3. Project structure (which files matter)

```text
Portfolio/
├── public/                   # Files here are served from site root / and copied to dist/ on build
│   ├── README.md             # Note: where to put og.png and your CV PDF
│   ├── documents/
│   │   └── README.md         # Note: how to put PDFs in public/documents/ and list them in files: []
│   # You add here: og.png, Yabsra-Yihenew-CV.pdf, and documents/<your-files>.pdf
├── index.html                # HTML shell: <title>, meta description, Open Graph & Twitter tags
├── package.json              # Dependencies and npm scripts (dev, build, preview)
├── package-lock.json         # Exact dependency versions (included for reproducible installs)
├── vite.config.js            # Vite + React config (binds 0.0.0.0, allows preview proxy hosts)
├── tailwind.config.cjs       # Tailwind CSS configuration
├── postcss.config.cjs        # PostCSS / Tailwind processing
├── Images/                   # ALL portfolio images (keep this exact folder name & capital I!)
│   ├── Y.png                 # Browser tab icon (favicon)
│   ├── EwnetSolutionLogo.png, EwnetS1.png, EwnetS2.png, EwnetS3.png
│   ├── Bens.png, BensP.png, Telemedicine.png, YesI.png
│   ├── Tech1.png, Tech2.png, Tech3.png, Tech4.png
│   ├── UI1.png, UI2.png, Alemhabesha.png, 3.png, 4.png, cover.png, Nova.png
├── src/
│   ├── main.jsx              # App entry point — mounts React into #root
│   ├── App.jsx               # ALL page sections, techProjects, documentationProjects, experiences, modal
│   └── index.css             # Tailwind directives + legacy custom CSS (kept untouched)
├── AGENTS.md                 # Instructions written specifically for AI coding agents
└── AI_EDIT_PROMPT.md         # Ready-to-copy prompts you can paste into an AI agent
```

> **About the `untitled` file in the original repo:** `untitled` is an **old backup draft** of the page that used generic Unsplash stock images. Nothing imports it, and it is never edited or used by the real website. The real website is `src/App.jsx` + the local images in `Images/`. Clean `portfolio-source.zip` packages omit `untitled` so an AI agent will not accidentally edit the wrong file.

---

## 4. Where to edit what (in `src/App.jsx` unless noted)

| What you want to change | Exact place to edit |
| --- | --- |
| Browser tab title & description | `index.html` → `<title>` and `<meta name="description">` |
| Social-share (Open Graph / Twitter) title, text, image URL | `index.html` → `og:*` and `twitter:*` meta tags (image is `https://yabsrayihenew.netlify.app/og.png` — put the actual image at `public/og.png`) |
| Browser tab icon (favicon) | `Images/Y.png` (loaded in the `useEffect` near line 394 of `src/App.jsx`) |
| Navigation links (`About`, `Experience`, `Focus`, `Portfolio`, `Vision`) | `Nav` component (~line 73) → `['About', 'Experience', 'Focus', 'Portfolio', 'Vision']` array (~line 85). **Note:** the explicit `mx-0 text-[...] tracking-[...]` classes on each `<a>` are intentional so legacy `nav a` CSS in `src/index.css` doesn't push links off-screen at 375px. |
| Small pill badge above name (`Technology Entrepreneur · Product Builder`) | Hero `<section>` (~line 480) |
| Big name (`Yabsra Yihenew`) | Hero `<h1>` (~line 484) |
| Tagline (`Computer Science & Management | AI, Data & Digital Solutions`) | Hero `<h2>` right under `<h1>` (~line 489) |
| Short line under the tagline | Hero `<p>` right under `<h2>` (~line 493) |
| Hero buttons (`View Portfolio`, `Contact Me`, `Download CV`) | In Hero `<section>` inside `src/App.jsx`. In Light Mode `Contact Me` (`href="#contact"`) is the standout Amber primary CTA button while `View Portfolio` and `Download CV` are clean white outline buttons. `Download CV` links to `/Yabsra-Yihenew-CV.pdf` with the `download` attribute — put the PDF in `public/Yabsra-Yihenew-CV.pdf`. In Dark Mode the buttons keep the dark style. |
| About Me — the 3 paragraphs | `<section id="about">` (~line 523): three `<p>` elements at the start of `<div className="space-y-6 ...">` |
| Education degrees & GPAs | Inside `id="about"` (~line 534): `B.Sc. in Computer Science` (`CGPA - 3.67`) and `B.A. in Management` (`CGPA - 3.15`). Kept unchanged. |
| Key Experience summary card | Next to Education (~line 550). Kept unchanged. |
| Quote card under About | (~line 582, inside `#about`): `"I build the bridge between great ideas and the technology that makes them real."` |
| **Work Experience timeline entries (7 roles, newest first)** | **`const experiences = [...]` array** at **line 142** (near top of `src/App.jsx`). Each item has `title`, `organisation`, `dates`, and `bullets` (array of strings). Rendered by `<ExperienceItem>` (~line 212) inside `<section id="experience">` (~line 593, between About and Focus). |
| Four Focus cards (titles, descriptions, icons) | `<section id="focus">` (~line 614): four `<FocusCard ... />` elements |
| Tech Category cards (tech development projects + Live Preview links) | `const techProjects` (~line 543) inside `App()`, rendered in `Tech Category` (~line 827). Set `liveLink` to each live site URL. |
| Documentation Related cards (each document + its files to download) | `const documentationProjects` (~line 601) inside `App()`, rendered in `Documentation Related` (~line 842). Put PDFs in `public/documents/` and paths in `files: []`. Edit `name`, `type`, `desc`, `files`. Cards use `<ProjectCard>` (~line 264). |
| Vision quote & `Build · Scale · Impact` | `<section id="vision">` (~line 705) |
| Email, LinkedIn, GitHub, phone, WhatsApp, footer credit | `<footer id="contact">` (~line 723). Kept unchanged, including `"Developed by Ewnet Solutions"`. |
| Light Mode palette (toggle theme; Dark Mode is the default) | Rich professional light theme (not flat): soft white → `#EFF6FF` → `#F8FAFC` → warm `#FFF7ED` gradient background (per-section `bg-gradient-to-b` utilities in `src/App.jsx` + `html:not(.dark) body` in `index.html`), white/`#F8FAFF` cards with `#D8E4F8` borders, deep coloured shadows (`shadow-[0_12px_40px_rgba(15,76,129,0.10)]`), gradient accent bars (`#0F4C81` → blue → `#F59E0B`, Light only via `dark:hidden`), Navy→blue gradient icon boxes/buttons and a soft visible project-image wash (`opacity-20` under a white gradient overlay) on project cards; text in Deep Navy `#0F4C81` (headings/brand), Soft Charcoal `#1E293B` (body) and Muted Slate `#475569` (secondary descriptions); Warm Amber gradient `#F59E0B` → `#D97706` (text `#1E293B`) on primary CTAs (`Contact Me`, footer `Email Me`) and active indicators. Set via unprefixed Tailwind classes in `src/App.jsx` (pair light gradients with `dark:bg-none` so Dark Mode keeps its solid surfaces). |
| Dark Mode palette (`.dark`, DEFAULT on first visit) | Set via `dark:` Tailwind classes in `src/App.jsx` (keeps original dark backgrounds `#0a0a0b` and `#0d0d0f`, blue `blue-400`/`blue-500` accents and dark card surfaces). Controlled by toggling `.dark` on `<html>` (`tailwind.config.cjs` sets `darkMode: 'class'`). |
| Global CSS / legacy rules | `src/index.css` — **kept untouched**; its legacy rules still apply (see caution below). |

### How to add or replace a portfolio image
1. Copy your new image into the top-level **`Images/`** folder (exact spelling and capital `I`). For example: `Images/MyProject.png`.
2. Import it at the top of `src/App.jsx` together with the other image imports:
   ```jsx
   import MyProject from '/Images/MyProject.png';
   ```
3. Use `MyProject` in `projects` (for example `image: MyProject, modalImage: MyProject`), or in an `<img src={MyProject} alt="..." />` tag.

Files in **`public/`** work differently: do **not** import them in JS (`import ...`). Reference them by root URL — `/Yabsra-Yihenew-CV.pdf` for your CV and `/documents/<filename>.pdf` for documentation files in `public/documents/` — which is already how Download CV and the Documentation `files` list work. The `!p-0` on `<ProjectCard>`'s outer div is intentional: it prevents legacy `.grid > div { padding: 20px }` from adding a double padding frame around cards.

### Light & Dark mode (theme toggle)
- **Dark Mode is the default on first visit.** A fresh visit opens in Dark Mode regardless of device/OS setting (`prefers-color-scheme` is intentionally ignored). Light Mode is one toggle away in the navbar.
- **Theme toggle button** (Moon / Sun icon, labelled *Switch to dark mode* / *Switch to light mode*) sits in the navbar (`Nav` in `src/App.jsx`). Clicking it switches smoothly between Light Mode and Dark Mode (`transition-colors duration-300`) by toggling the `.dark` class on `<html>`.
- **Your choice is remembered** in `localStorage` under key `'theme'` (`'light'` or `'dark'`). Only an explicit saved `'light'` preference overrides the Dark default — a returning visitor who switched to Light sees Light Mode immediately on reload; everyone else (no saved value, or saved `'dark'`) gets Dark Mode.
- **No flash on reload:** a tiny inline `<script>` in `index.html` runs before first paint and adds `.dark` unless `localStorage.getItem('theme') === 'light'` (Dark by default; wrapped in `try/catch` for sandboxed iframes, falling back to Dark). `App` also keeps `.dark` and `color-scheme` in sync with its `theme` state.
- `tailwind.config.cjs` has `darkMode: 'class'`, so every `dark:` utility only applies when `.dark` is on `<html>` (not via OS media queries).
- Dark Mode look is preserved under `.dark` (dark `#0a0a0b` / `#0d0d0f` backgrounds, dark cards, blue accents). Only small WCAG AA contrast adjustments were made in Dark Mode: faint small labels use `gray-400` instead of low-contrast `gray-500`/`gray-600`, solid blue buttons with white text use `blue-600` (hover `blue-700`), and blue-tinted badges use `blue-400` text so all text/badges/buttons pass WCAG AA (4.5:1 normal text, 3:1 large text).

### Important styling note (`src/index.css` legacy rules)
`src/index.css` includes Tailwind directives plus legacy hand-written CSS after them. For example:
- `.grid > div` overrides padding/background/border/radius on direct `div` children of `.grid` (Focus cards, Project cards, Education/Key Experience cards). Card roots use `!` utilities like `!bg-white dark:!bg-white/[0.02]`, `!border-[#E2E8F0] dark:!border-white/[0.06]`, and `!p-0` (Project cards). On sections with `relative`, legacy `section.relative` overrides plain `py-*`, so sections use `!py-44` for spacious vertical padding.
- `body` in `src/index.css` has a dark gradient (`linear-gradient(#071029, #071833)`); `<style id="theme-base">` in `index.html` keeps that dark gradient as the base (`html body`, Dark Mode by default) and overrides it with a soft white/blue/warm gradient in Light Mode (`html:not(.dark) body`) — without editing `src/index.css`.
- `nav a` sets `color` unless `<a>` has explicit Tailwind text-color classes (nav links use `text-[#475569] dark:text-gray-400` and explicit `mx-0 text-[9px]...` sizing classes).

`src/index.css` was intentionally left unchanged — edit Tailwind classes in `src/App.jsx` for styling adjustments.

---

## 5. How to edit this with an AI coding agent

### Option A — AI editor on your computer (best experience)
Works with **Cursor**, **Windsurf**, **VS Code + GitHub Copilot (Agent mode)**, **Claude Code**, etc.

1. Unzip `portfolio-source.zip` (if you downloaded the ZIP) and open the `portfolio-source` folder in your AI editor.
2. Open `AI_EDIT_PROMPT.md` in this project, copy Prompt 1, fill in your requested changes, and paste it into the agent chat.
3. The agent will read `AGENTS.md`, edit `src/App.jsx` (or `index.html` for metadata), and run `npm run build` to verify.

### Option B — Chat website (ChatGPT, Claude, Gemini) — copy & paste
1. Open **`portfolio-code-for-ai.md`** (included inside `portfolio-source.zip` and also provided alongside it) and copy its contents — **or** attach `portfolio-code-for-ai.md` to the chat. It already contains the updated source with the Experience section, new Hero/About copy, Download CV link, and metadata tags.
2. Remind the AI:
   - Portfolio images live in top-level `Images/` (exact filenames are listed in the file).
   - Your CV (`Yabsra-Yihenew-CV.pdf`) and social image (`og.png`) are placed in `public/` by you — never invent fake PDFs or fake OG images.

---

## 6. Publish your edited website (free — Netlify)

Your social tags point to `https://yabsrayihenew.netlify.app/`, so on Netlify:

1. Make sure you added `public/og.png` and `public/Yabsra-Yihenew-CV.pdf` first.
2. Build:
   ```bash
   npm run build
   ```
3. Deploy to **Netlify**:
   - **Drag & drop:** Go to <https://app.netlify.com/drop> and drag the generated `dist/` folder.
   - **From GitHub:** Push your changes and use build command `npm run build` and publish directory `dist`.
   - Set your site name to `yabsrayihenew.netlify.app` (or update `og:url` in `index.html` to your final domain).
