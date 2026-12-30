# Copy-Paste Prompts for Your Coding AI Agent

Pick the prompt below that matches **how** you are using your AI agent, copy it, edit the bracketed parts, and send it.

---

## Prompt 1 — Inside an AI coding editor / agent that opens your project folder
(Cursor, VS Code + GitHub Copilot Agent, Windsurf, Claude Code, Antigravity, etc.)

Open the unzipped `portfolio-source` folder in that tool first, then paste:

```text
You are working inside my personal portfolio website repository. First read AGENTS.md and README.md so you understand the project structure and project-specific rules.

Tech stack:
- React 18 + Vite 7 + Tailwind CSS v3 + lucide-react icons.
- Almost everything on the page lives in src/App.jsx (sections, `experiences` timeline array + `<ExperienceItem>`, `techProjects` array (`liveLink`) & `documentationProjects` array (`files`) for the two Recent Projects categories, modal slideshow, contact info, and the `theme` state for Light/Dark mode). Global legacy CSS is in src/index.css (do NOT edit it — use Tailwind classes including `!` and `dark:` variants). Theme setup: `index.html` has a pre-paint script + `<style id="theme-base">`, and `tailwind.config.cjs` has `darkMode: 'class'`. Images are in the top-level Images/ folder (capital "I") and imported in src/App.jsx using paths like '/Images/Tech1.png'.
- Theme rules: Dark Mode is the DEFAULT on every fresh visit (ignore `prefers-color-scheme`); it is applied under the `.dark` class on `<html>` unless the user previously saved `'light'` in `localStorage` (`'theme'`). The navbar Sun/Moon toggle switches themes, saves the user's explicit choice, and transitions smoothly (`transition-colors duration-300`). Light Mode is a rich gradient theme (white/`#EFF6FF`/`#F8FAFC`/warm `#FFF7ED` backgrounds, white-blue-tinted cards with `#D8E4F8` borders and deep navy shadows, gradient accent bars/icon boxes/buttons, Navy `#0F4C81` headings, Charcoal `#1E293B` body, Slate `#475569` secondary text, Amber gradient `#F59E0B`→`#D97706` with text `#1E293B` ONLY on primary CTA buttons/active indicators). Pair every Light `bg-gradient-*` with `dark:bg-none` so Dark Mode keeps its solid surfaces. My contact email is `yabsrayihenew2@gmail.com` (footer email pill/Email Me button `mailto:`), phone `0911365411` (footer pill `tel:`), and the footer `Yabsra Yihenew` pill links my LinkedIn profile.
- Files I add myself in `public/` (do NOT create dummy PDFs or fake images): `public/Yabsra-Yihenew-CV.pdf` (linked at `/Yabsra-Yihenew-CV.pdf`), `public/og.png` (meta tags), and my documentation PDFs in `public/documents/` (referenced in `documentationProjects[].files` as `/documents/...`).
- Ignore any file named "untitled" if you see it — it is an outdated draft, not used by the website.

What I want you to change:
1. [Describe your first change clearly — for example: Change my name everywhere from "Yabsra Yihenew" to "Your Name".]
2. [For example: Change the Dark Mode blue accent color to emerald green (emerald-400 / emerald-600) while keeping the Dark Mode `#0a0a0b` background and Light Mode palette unchanged.]
3. [For example: Replace my About Me text with: "..."]
4. [For example: Update my email to me@example.com, phone to +251..., LinkedIn to https://..., GitHub to https://...]
5. [For example: Replace the 4 portfolio projects in the `projects` array with these: ... Use /Images/MyNewProject.png which I added to Images/ (or ask me which existing image to use).]

Requirements:
- Keep Dark Mode as default on first visit (ignore OS `prefers-color-scheme`; only a saved `'light'` in `localStorage` opens Light Mode) and keep the existing Dark Mode under `.dark` (`dark:` classes) with the working navbar theme toggle and `localStorage` persistence. Keep the rich Light Mode gradient design intact. Keep WCAG AA text contrast (4.5:1 normal, 3:1 large) in both modes.
- Keep responsive mobile layout (cards must fit at 375px without horizontal overflow, keep `!p-0` on `<ProjectCard>` root), scroll-reveal animations, navigation anchor links, and the project detail modal with its image slideshow working.
- Preserve my content wherever I did NOT ask for a change.
- Do not call React hooks inside loops/callbacks (extract a ProjectCard component if you make the project list dynamic/filterable).
- Do not leave placeholder comments like "// rest of code unchanged".
- Install dependencies if needed and run `npm run build` at the end. Fix any errors until the build passes.
- When finished, summarize what changed and which files you modified.
```

---

## Prompt 2 — Chat-only AI (copy & paste code, no project folder opened)
(ChatGPT, Claude.ai, Gemini, etc. in a web browser)

### Step 1: Paste the code first
- Open **`portfolio-code-for-ai.md`** (inside `portfolio-source.zip` and also alongside it) and copy its entire contents, OR upload `portfolio-code-for-ai.md` as a file attachment.
- If you want the AI to use a **new photo/screenshot**, attach that image file to the chat too (images themselves are `.png` binaries and already live in the `Images/` folder of `portfolio-source.zip`).

### Step 2: Paste this message right after it

```text
Above is the complete text source code of my personal portfolio website built with React 18 + Vite 7 + Tailwind CSS 3 and lucide-react.
The images are PNG files already located in a top-level folder named "Images" (capital I). They are imported in src/App.jsx using paths like '/Images/Tech1.png'. Keep those exact import paths working — do not turn them into placeholder external URLs unless I explicitly ask.
There is also an old unused backup draft named `untitled` — do NOT use it or recreate it. Only work with the files provided above.

Now make these edits for me:
1. [Write what you want changed — name, job title, bio, education, colors, sections, etc.]
2. [New/updated projects: give name, short description, full description, link (optional), and which existing image from Images/ to use — or tell me the filename of a new image I will put into Images/.]
3. [Contact info: email, phone, WhatsApp link, LinkedIn URL, GitHub URL.]

Rules for your response:
1. Return COMPLETE, working contents of every file you changed, each inside its own code block with the exact relative file path written right above it (for example: `src/App.jsx` or `src/index.css` or `index.html`).
2. NEVER write `// ... rest unchanged`, `// keep existing code`, or any placeholder omission — I am going to copy your code block directly into the file.
3. If I gave you a new image, give me the exact filename to save it as inside the `Images/` folder and show the import line you added at the top of `src/App.jsx`.
4. Keep both themes working: default Dark Mode under `.dark` (`dark:` classes, saved in localStorage, toggled via navbar Sun/Moon button, opening in Dark on fresh visit unless `'light'` was saved) and the rich Light Mode (soft white/blue/warm gradients, white-blue cards with deep navy shadows, Navy headings, Amber-gradient primary CTAs only, Light-only accent bars via `dark:hidden` and `dark:bg-none` on gradient elements). Keep WCAG AA contrast in both modes, mobile responsiveness, smooth scrolling, scroll-reveal animations, and the modal image gallery working properly.
5. Do not call React hooks inside `.map()` loops. Keep `useScrollReveal` usage valid.
6. At the end, list which files I need to replace and remind me to put any new images into the `Images/` folder.
```

### Step 3: Put the result back and run it
- Replace the matching files in your unzipped project (`src/App.jsx`, `src/index.css`, `index.html`, etc.) with the AI's returned files.
- Put any new images into `Images/` using the exact filenames the AI imported.
- Run:
  ```bash
  npm install
  npm run dev
  ```
- If you see an error, copy the full error message (from the terminal or browser console) and send it to the AI with:
  ```text
  I got this error after applying your code. Please give me the COMPLETE corrected file(s) with no omitted code, for every file that needs changing:
  [paste full error message here]
  ```

---

## Quick prompt ideas (use one line or combine them)

- "Rewrite all copy so it sounds confident, friendly, and less corporate, without changing layout or structure."
- "Add a new section called Skills between Focus and Portfolio with categories for Programming, Design, and Business, using lucide-react icons and the same card style."
- "Add a CV / Resume download button in the Hero section that downloads `/Yabsra-CV.pdf` (tell me which folder to put the PDF in so Vite bundles it — note: for direct file downloads like a PDF, put it in a `public/` folder and link to `/Yabsra-CV.pdf` with a `download` attribute)."
- "Make the modal gallery have Previous / Next arrow buttons, close when I press the Escape key, and pause autoplay while hovering."
- "Add a working contact form using Formspree or mailto fallback (explain any setup step I need to do)."
- "Change the spacing of the Experience timeline cards slightly, keeping both Light Mode and Dark Mode styles and WCAG AA contrast intact."
