# Where to put your documentation files (`public/documents/`)

Put the PDFs (or other document files: `.pdf`, `.docx`, etc.) you want people to download into **this folder**:

`public/documents/`

## How to link each file to its card in "Documentation Related"

1. Copy your file into this `public/documents/` folder. Tip: give it a simple URL-friendly filename with **no spaces** and lowercase letters/hyphens, for example:
   - `bens-company-profile.pdf`
   - `bens-business-proposal.pdf`
   - `telemedicine-proposal.pdf`
   - `yesi-business-plan.pdf`
2. Open **`src/App.jsx`** and find **`const documentationProjects`** (it is inside `App()`, right under `techProjects`).
3. In each card's item, add its file path(s) to the **`files: []`** list. Paths must start with **`/documents/`** (leading slash, matching `public/documents/`):

   **Option A — just give the file paths** (button label is automatically the filename):
   ```js
   files: [
     "/documents/bens-company-profile.pdf"
   ]
   ```

   **Option B — give each button a nice label (can have multiple files per card!)**:
   ```js
   files: [
     { label: "Download Company Profile (PDF)", url: "/documents/bens-company-profile.pdf" },
     { label: "Second Document (PDF)", url: "/documents/another-file.pdf" }
   ]
   ```

4. Save — `npm run dev` refreshes automatically. When you have `files` listed, they appear as **download buttons** directly on that card AND inside its popup (`Documentation Files` section). Before you add `files`, no broken download link is shown.

## How to add extra preview images inside a document popup (optional)
Each documentation item has `image` and `modalImage` (its cover). If you also export more pages of a PDF as PNG/JPG images and put them in `Images/` (top-level folder, capital `I`), you can import them at the top of `src/App.jsx` and list them in that item's `detailImages: [...]` array — the popup slideshow will preview those pages automatically.

## Reminder for Tech Category links (`liveLink`)
For tech projects (`techProjects` in `src/App.jsx`), paste each project's live website URL into its **`liveLink: ""`** string (include `https://`), for example:

```js
liveLink: "https://task-sync-example.netlify.app"
```

Once filled in, the card's `Live Preview` chip turns solid blue and opens that URL in a new tab, and the popup also shows a big white `Live Preview` button.
