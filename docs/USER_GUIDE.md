# KDP Studio — Quick User Guide

## 1. Create a book

1. Select **Create new book**.
2. Enter a working title and choose a format.
3. Add the intended reader, subject, story direction or other creative brief.
4. Create the project. It appears in **My books**.

Starting formats include fiction, colouring books, children's picture books, non-fiction, journals, workbooks, poetry, memoirs, cookbooks, comics and logbooks.

## 2. Complete the book brief

Add the author / pen name, subtitle, reader-facing description, keywords, categories or browse themes, language, rights confirmation, research notes and creative direction. Projects auto-save in this browser. Export backups regularly.

## 3. Write the manuscript

In **Manuscript**, use the format-specific starter outline or starter pages, then replace every placeholder with finished material. Word and character counts update as you write. Optional Gemini drafting requires your own Google AI Studio API key. Review generated text for accuracy, originality, rights and any required AI-content disclosures.

## 4. Create artwork and covers

**Illustrations** supports Gemini-generated artwork (with your API key) and PNG/JPEG/WebP/SVG uploads. Artwork is optimized and stored in the current browser project (up to 8 assets per book and a 3.6 MB project artwork budget).

Use **Insert in manuscript** to add an artwork marker. The marker is appended to the manuscript; move it to the intended position in the editor. Referenced artwork is rendered inline in HTML and PDF proofs. Artwork not referenced by a marker is appended as a full-page plate at the end of the interior PDF. The procedural colouring-page generator creates print-scale artwork. Check every image's effective-DPI warning; KDP's general recommendation is 300 DPI or higher.

**Cover** lets you configure the colour, tagline, author, paper and trim/page settings. The exported full-wrap SVG/PDF is a design proof, not a substitute for the exact KDP cover template.

## 5. Produce interior and cover proofs

In **Interior**:
- Select a trim size and paper/ink option supported for your marketplace.
- Set the final expected page count and choose bleed only when artwork reaches the page edges.
- Review the gutter and outside margins.
- Select a licensed, embeddable TTF/OTF/WOFF/WOFF2 font that covers every character in your manuscript. The font is used for the current browser session and is not included in project backups; reselect it after reloading the app.
- Export the interior PDF proof. The PDF generator uses the selected font when supplied; a fallback-font result is not a final multilingual/embedded-font proof.
- Review the generated page count, page breaks, alternating inside gutter, outside margins, images and even-page-count handling.
- After the interior proof is current, export the full-wrap cover PDF. It uses the generated page count, paper-specific estimated spine width, 0.125-inch bleed, selected front-cover artwork and a reserved barcode area.

The HTML interior preview is a convenient reading/layout preview; it is not the print PDF. It uses browser print CSS and browser-installed fonts. The PDF export is the downloadable print-layout proof.

## 6. Run the KDP preparation checks

The project checklist reviews metadata, manuscript completeness, page count, trim/ink compatibility, cover details, rights, font selection, interior-proof freshness and artwork DPI. These checks are reminders, not an Amazon acceptance guarantee.

## 7. Export and back up

The Export area provides manuscript source, HTML preview, interior PDF, full-wrap cover PDF/SVG, colouring SVG, project JSON and KDP metadata exports. Settings provides a whole-library JSON backup. Store backups outside the browser; clearing browser data can permanently remove local projects and the Gemini key.

## 8. Validate and publish manually

Before publishing:
1. Download the exact current KDP cover template for the chosen marketplace, trim, paper, ink and final page count.
2. Compare the Studio cover proof with that template, including the spine, bleed, safe areas and barcode reservation.
3. Open the interior and cover in KDP Print Previewer and resolve every warning.
4. Order and inspect a physical proof copy when practical.
5. Upload the approved files and publish manually in your own KDP account.

KDP Studio does not access your Amazon account or upload/publish on your behalf. The app's PDFs are production proofs, not certified PDF/X files; final acceptance is determined by KDP.

## Data safety

Projects and the optional Gemini API key are stored in this browser's local storage. There is no account, cloud database or cross-device sync. Export backups before clearing browser data or moving to another device.
