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
- Manuscript editor with word count and optional Gemini AI drafting / continuation using your own Google AI Studio API key.
- Book details workspace for author, subtitle, customer-facing description, keywords, categories/themes, language and rights confirmation.
- Gemini image generation for book illustrations and colouring artwork (requires your own Google AI Studio API key), plus optimized user image uploads stored in each local project.
- Procedural SVG colouring-page generator with several styles.
- Paperback cover concept designer with trim/paper-based spine estimate and full-wrap SVG concept export.
- Interior setup for supported trim sizes, paper/ink and bleed selection.
- Printable HTML interior preview with trim-size page setup and mirrored gutter/outside margins.
- Client-generated interior PDF with trim dimensions, alternating mirrored gutter margins, page numbers, title/copyright pages, inline manuscript illustrations, unplaced full-page artwork plates, and even-page-count handling.
- Print PDF exports require a user-selected, licensed TTF/OTF/WOFF/WOFF2 font; choose one that covers every script used in the manuscript.
- Actual generated PDF page count is written back to the project and the cover export is gated until a fresh interior proof has been generated.
- Full-wrap cover PDF/SVG concepts with paper-specific KDP spine calculation, 0.125-inch bleed, selected front-cover artwork, and a reserved barcode zone.
- Image-resolution warnings based on the image's actual placed size; KDP requires at least 300 DPI.
- KDP preparation checklist based on the entered project details.
- Export manuscript as Markdown or TXT, interior HTML preview, interior PDF proof, full-wrap cover PDF/SVG proof, colouring SVG, KDP metadata sheet and complete project JSON.
- Library backup and restore as JSON.
- Responsive dashboard and project workspaces.

## Quick start guide\n\nSee [docs/USER_GUIDE.md](docs/USER_GUIDE.md) for the complete workflow from project creation through manual KDP upload.\n\n## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run typecheck
npm run build
npm start
```

## Optional Gemini drafting

Open a project, go to **Manuscript**, enter your own Google AI Studio Gemini API key and save it in the browser. The key is stored in local browser storage and sent directly from your browser to Google's API when you request generation. Check Google's current availability, quotas, billing and terms. Do not save your key on a shared computer. AI output is a draft: edit it, fact-check it, check rights and review any required AI-content disclosures before publication.

## Data and privacy

Projects are stored in the current browser's local storage. There is no account, cloud sync or server-side project database in this release. Export library backups regularly and keep them somewhere safe. Clearing browser data can remove local projects and the saved Gemini key.

## Important production limits

KDP Studio helps prepare source material; it does not guarantee Amazon acceptance or replace the KDP Previewer.

- The HTML interior and generated PDFs are production proofs, not certified print-ready PDF/X files. PDF export is disabled until a user-selected licensed TTF/OTF/WOFF/WOFF2 font is loaded and embedded. Choose a font that covers every script used; verify complex-script shaping and glyph coverage. Uploaded artwork is flattened to JPEG and embedded. The app estimates effective DPI at its placed size and warns below 300 DPI. Inspect every page, image placement, page breaks and margins in the KDP Previewer.
- The paperback SVG/PDF cover exports use KDP's published spine factors and bleed geometry, but they are still proofs. Binding tolerances, exact template overlays, barcode placement and marketplace-specific print options must be checked against the downloaded [KDP Cover Calculator and Template](https://kdp.amazon.com/en_US/cover-templates).
- Page-count maxima, available trim sizes, paper options and margins vary by print option. Always check current KDP specifications and the downloaded template for the exact book.
- AI illustration generation depends on your own Google API key, model availability, quotas and billing. Generated/uploaded assets are optimized browser-local JPEGs (up to 8 per book); verify resolution and print quality. The simple procedural SVG patterns remain a separate fallback.
- There is no cloud collaboration, user authentication, payment system or direct upload to Amazon. You handle book setup, upload, pricing and publication in your own KDP account.

## Deploy the website\n\nThe project is a standard Next.js application and can be deployed on Vercel. Import `towerking2010-hue/KDP-studio`, keep the project root as the root directory, and use the default Next.js build settings (`npm run build`). The core workspace does not require environment variables. Gemini drafting uses the API key entered by the user in their own browser. A Vercel project and domain are not created by this repository until you connect your hosting account and deploy it.\n\n## KDP preparation references

- [Paperback submission guidelines](https://kdp.amazon.com/en_US/help/topic/G201857950)
- [Trim size, bleed and margins](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6)
- [KDP cover calculator](https://kdp.amazon.com/en_US/cover-templates)

KDP Studio is an independent preparation tool and is not affiliated with or endorsed by Amazon.
