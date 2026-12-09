# KDP Studio

A browser-based workspace for planning, writing, designing and preparing books for Amazon Kindle Direct Publishing.

## Working features

- Create projects for novels and fiction, colouring books, children's books, non-fiction, journals/planners and workbooks.
- Save project details, author/subtitle, trim-size settings, notes and manuscript drafts in browser local storage.
- Edit a manuscript in a Markdown/plain-text editor; create starter pages and format-aware outlines.
- Optional Gemini-powered original drafting in the browser using your own Google AI Studio API key.
- Generate original procedural SVG colouring-page patterns (flowers, mandalas, geometric designs and stars).
- Design a front-cover concept and export a full-wrap paperback SVG with estimated spine and bleed dimensions based on trim size, page count and paper selection.\n- Preview interior trim settings and page setup.
- Use a KDP preparation checklist for metadata, manuscript, trim size and preflight reminders.
- Export manuscript source as Markdown or text, export SVG artwork, or use browser print to save a preview as PDF.
- Responsive dashboard, project library and studio navigation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Optional Gemini drafting

Open a book, go to **Manuscript**, enter your Google AI Studio Gemini API key and save it in the browser. The key is kept in local browser storage and sent directly from your browser to Google's API. Use a key you control, check Google's current quotas and terms, and do not use a shared/public computer. AI-generated material must be reviewed, fact-checked and checked for rights before publishing. The key is optional; templates and the editor work without it.

## Important limitations

This version is a local-first creation studio, not a complete automated publishing service.

- Projects and the optional Gemini key are stored in the current browser only. Clearing browser data or switching devices can remove access; export and back up your work.
- AI drafting requires your own API key and may be subject to provider quotas, availability, billing and regional access. No AI image-generation provider is connected.
- Colouring illustrations are procedural SVG patterns, not a full AI illustration engine.
- The cover tool exports an editable SVG full-wrap layout with a calculated spine and 0.125-inch bleed, but it is not a final KDP-ready cover PDF. Check the current KDP cover calculator/template for the exact final dimensions and barcode/safe zones.
- Browser print is a preview/export aid, not a guaranteed KDP-compliant interior PDF. Manuscripts need professional typesetting and PDF preflight.
- KDP requirements vary by format, trim size, page count, paper and bleed. Always use the current KDP templates and previewer before uploading.
- There is no direct upload to KDP, cloud sync, user authentication or payment system.

## Deployment

Deploy as a Next.js application (for example, on Vercel). Build with `npm run build`; do not configure a custom output directory.

## Publishing responsibility

Authors must verify copyright and image rights, factual accuracy, quality, metadata, categories, pricing and any required AI-content disclosures. KDP Studio does not guarantee acceptance, sales or compliance and does not access your Amazon account.
