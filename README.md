# KDP Studio

A browser-based workspace for planning, writing, designing and preparing books for Amazon Kindle Direct Publishing.

## Working features

- Create projects for novels and fiction, colouring books, children's books, non-fiction, journals/planners and workbooks.
- Save project details, author/subtitle, trim-size settings, notes and manuscript drafts in browser local storage.
- Edit a manuscript in a simple Markdown/plain-text editor; create starter pages and format-aware outlines.
- Generate original procedural SVG colouring-page patterns (flowers, mandalas, geometric designs and stars).
- Design a basic front-cover concept with editable colour and text, and preview interior trim settings.
- Use a KDP preparation checklist for metadata, manuscript, trim size and preflight reminders.
- Export manuscript source as Markdown or text, export SVG artwork, or use browser print to save a preview as PDF.
- Responsive dashboard, project library and studio navigation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important limitations

This version is a local-first creation studio, not a complete automated publishing service.

- Projects are stored in the current browser only. Clearing browser data or switching devices can remove access; export and back up your work.
- There is no connected AI provider yet. Starter outlines and pages are deterministic templates, not AI-generated prose or illustrations.
- The cover tool creates a front-cover concept only. It does not calculate or compose a full wraparound cover/spine.
- Browser print is a preview/export aid, not a guaranteed KDP-compliant interior PDF. Manuscripts need professional typesetting and PDF preflight.
- KDP requirements vary by format, trim size, page count, paper and bleed. Always use the current KDP templates and previewer before uploading.
- There is no direct upload to KDP, cloud sync, user authentication or payment system.

## Deployment

Deploy as a Next.js application (for example, on Vercel). Build with `npm run build`; do not configure a custom output directory.

## Publishing responsibility

Authors must verify copyright and image rights, factual accuracy, quality, metadata, categories, pricing and any required AI-content disclosures. KDP Studio does not guarantee acceptance, sales or compliance and does not access your Amazon account.
