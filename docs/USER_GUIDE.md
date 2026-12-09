# KDP Studio — Quick User Guide

## 1. Create a book

1. Select **Create new book**.
2. Enter a working title and choose the closest format.
3. Add a short idea, intended reader, topic or story direction.
4. Create the project. It appears in **My books**.

Available starting formats include fiction, colouring books, children's picture books, non-fiction, journals, workbooks, poetry, memoirs, cookbooks, comics and logbooks.

## 2. Complete the book brief

Open the project and fill in:
- Author / pen name and subtitle
- Customer-facing book description
- Keywords (comma-separated)
- Categories or browse themes
- Language
- Content rights confirmation
- Research notes and creative direction

The project saves automatically in this browser. Use **Save** if you want to save immediately.

## 3. Write the manuscript

Open **Manuscript**:
- Use **Starter outline** to insert a structure tailored to the chosen format.
- Use **Starter pages** to add a longer working structure.
- Write or paste your content in the editor.
- The word and character counts update as you write.
- The optional Gemini drafting feature requires your own Google AI Studio API key. Review all generated text; AI output is not automatically fact-checked or cleared for rights.

## 4. Create artwork and covers

**Illustrations** can generate book artwork with Gemini using the API key saved in Manuscript, or accept your own PNG/JPEG/WebP/SVG uploads. Images are optimized and stored in the current browser project (up to 8 per book, with a 3.6 MB project artwork budget). Use **Insert in manuscript** on an artwork card to append an artwork marker to the manuscript; the editor opens so you can move that marker to the exact position you want. Referenced images render inline in both the HTML preview and PDF. Images not referenced in the manuscript are added as full-page plates at the end. Check the DPI warning; KDP requires 300 DPI minimum. The procedural SVG colouring-page generator creates 300-DPI-scale artwork and can add the page directly to the project's print illustrations.

**Cover** lets you choose a colour, tagline, author, paper type and page count / trim settings. The full-wrap SVG concept includes front, spine and back areas with a calculated estimated spine. The back cover uses the description from your book brief.

Always download the exact current KDP cover template for your binding, trim, paper and page count. The Studio SVG is a starting design, not a final print-ready cover PDF.

## 5. Set up the interior

Open **Interior**:
- Choose a supported trim size.
- Choose paper / ink.
- Enter the expected final page count.
- Enable full bleed only if the interior artwork reaches the page edges.
- Review the estimated gutter and outside margins.
- Export the printable HTML preview.
- Export an interior PDF proof and full-wrap cover PDF concept from the Export tab.

Open the downloaded HTML file in a desktop browser and choose **Print → Save as PDF** to create a proof for review. The generated PDF is a print-layout proof with embedded image assets, alternating gutter margins, page numbering and an even page count. The actual page count is saved back to the project. To preserve Sinhala, Tamil, Japanese or other non-Latin text, upload a licensed font that includes those characters and scripts in Interior setup before exporting. The selected font is embedded and subsetted into the PDF. The font file is used only for the current browser session and is not included in project backups. Artwork is placed on separate full-page plates after the manuscript; check the reported effective DPI and use 300 DPI or higher. The cover PDF uses the saved page count, paper-specific spine factor and 0.125-inch bleed. It includes the selected cover image and a reserved barcode zone. It remains a proof: compare the final file with the exact downloaded KDP template and run KDP Print Previewer before upload.

## 6. Run the KDP preparation checks

The project **KDP checklist** reviews entered metadata, manuscript content, page count, trim and ink compatibility, cover setup, rights, selected embedded font, freshness of the interior proof, and the last exported artwork DPI report. The global **KDP checker** reviews the saved project metadata and print settings.

These are preparation reminders, not a guarantee that a file will pass KDP. Final requirements depend on the exact marketplace, binding, trim, paper and content.

## 7. Export and back up

From **Export** download:
- Markdown or TXT manuscript source
- Printable HTML interior preview
- Full-wrap cover SVG concept
- Colouring-page SVG
- Project JSON backup
- KDP metadata sheet

From **Settings**, export the entire library as JSON. Store backups somewhere safe. Importing a backup replaces the current browser library.

## 8. Publish manually

Sign in to your own KDP account, create the book listing, enter metadata, upload your checked manuscript and cover files, set pricing and territories, and use KDP Previewer before submitting. KDP Studio does not access your Amazon account or upload/publish on your behalf.

## Data safety

All project content and the optional Gemini API key are stored in the browser's local storage. There is no cloud account or cross-device sync in this release. Do not clear browser data before backing up your projects.
