# KDP Studio

KDP Studio is a local-first book creation workspace for planning, writing, designing and preparing books that you intend to publish yourself through Amazon Kindle Direct Publishing.

## Book formats

Start projects for:
- Novels and fiction
- Colouring books
- Children's picture books
- Non-fiction and guides
- Journals and planners
- Workbooks and activity books
- Poetry and verse
- Memoirs and biographies
- Cookbooks and recipe collections
- Comics and graphic novels
- Low-content logbooks

## Working features

- Create and organize multiple book projects in a searchable library.
- Browser-local auto-save for manuscripts, notes, metadata, artwork settings and print setup.
- Format-specific starter outlines and manuscript structures.
- Manuscript editor with word count and optional Gemini 3.5 Flash-Lite AI drafting / continuation through Google's Interactions API using your own API key.
- AI Studio book-planning workflow: suggested title, subtitle, reader-facing description, keyword phrases, category ideas, cover tagline and original cover-art direction, with explicit accept-before-apply controls.
- AI art direction: a book-specific visual style guide, character-continuity notes and page/scene-specific, production-ready illustration prompts.
- Generate planned illustrations directly from the AI plan or open/edit each prompt in the illustration studio; generated images remain reviewable and project-local.
- Book details workspace for author, subtitle, description, keywords, categories, language and rights confirmation.
- Gemini image generation (requires your own Google AI Studio API key), optimized image uploads and a procedural SVG colouring-page generator.
- Paperback cover designer and full-wrap SVG/PDF proof exports.
- Interior setup for supported trim sizes, paper/ink and bleed selection.
- Printable HTML reading/layout preview.
- Interior PDF proof with trim dimensions, mirrored margins, page numbers, title/copyright pages, inline artwork, appended full-page artwork plates and even-page-count handling.
- Font upload for PDF exports; select a licensed embeddable font covering every script used. The font selection is session-only.
- Actual generated PDF page count is written back to the project; cover export requires a current interior proof.
- Paper-specific estimated spine calculation, 0.125-inch cover bleed, selected cover artwork and reserved barcode area.
- Image-resolution warnings based on placed size; KDP generally recommends 300 DPI or higher.
- KDP preparation checklist, metadata export, project backup/restore and whole-library backup/restore.
- Responsive dashboard and project workspaces.

## Guides

- [User guide](docs/USER_GUIDE.md)
- [First sample-book validation and acceptance checklist](docs/SAMPLE_BOOK_VALIDATION.md)

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

For a production verification:

```bash
npm run typecheck
npm test
npm run build
npm audit --audit-level=moderate
```

## Optional Gemini features

Enter your own Google AI Studio API key in the app. The key is stored in the current browser's local storage and sent directly from your browser to Google's API when you request generation. Check Google's current availability, quotas, billing and terms. Do not save your key on a shared computer. AI output is a draft: edit it, fact-check it, review rights and check any required AI-content disclosures before publication.

## Data and privacy

Projects are stored in the current browser's local storage. There is no account, cloud sync or server-side project database in this release. Export library backups regularly and keep them somewhere safe. Clearing browser data can remove local projects and the saved Gemini key.

## Important production limits

KDP Studio helps prepare source material; it does not guarantee Amazon acceptance or replace KDP Print Previewer.

- HTML and generated PDFs are production proofs, not certified print-ready PDF/X files. Select a licensed embeddable font that covers every script in the manuscript; verify complex-script shaping and glyph coverage. Uploaded artwork is optimized and embedded. Check effective DPI at placed size and inspect every page, image placement, page break and margin in KDP Previewer.
- Cover exports use estimated spine factors and bleed geometry, but they remain proofs. Compare against the exact downloaded [KDP Cover Calculator and Template](https://kdp.amazon.com/en_US/cover-templates) for the selected binding, trim, paper, marketplace and final page count.
- Page-count maxima, available trim sizes, paper options and margins vary by print option and marketplace. Check current KDP specifications for the exact book.
- AI illustration generation depends on your own Google API key, model availability, quotas and billing. Verify artwork quality and rights.
- There is no cloud collaboration, user authentication, payment system or direct upload to Amazon. You handle book setup, metadata, upload, pricing and publication in your own KDP account.

KDP Studio is an independent preparation tool and is not affiliated with or endorsed by Amazon.
