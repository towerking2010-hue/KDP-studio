# First sample-book validation

This is the repeatable acceptance procedure for the first end-to-end KDP Studio paperback sample. It deliberately separates checks the repository can automate from checks that require a real KDP account, the user's font and artwork, and (ideally) a physical proof.

## Fixed sample profile

| Field | Sample value |
|---|---|
| Book | The Lantern Keeper — A KDP Studio Test Novel |
| Format | Novel & fiction |
| Trim | 6 × 9 in |
| Interior | Black ink, cream paper |
| Bleed | No bleed |
| Target page count | 100 pages |
| Language | English |
| Cover | Single-colour concept with title, author and back description |
| Publishing | Manual |

For this profile, the expected estimated cream-paper spine is **0.2500 in** (100 × 0.0025). The expected full-wrap cover canvas including 0.125-inch bleed on each outer edge is **12.5000 × 9.2500 in**. These are geometry checks, not a final cover template: compare the result with the current KDP template for the selected marketplace and binding.

## Automated repository checks

Run from the repository root:

```bash
npm ci
npm run typecheck
npm test
npm run build
npm audit --audit-level=moderate
```

The PDF regression suite now also generates a deterministic long-form sample manuscript and checks that its 6 × 9-inch interior lays out to roughly 100 even-numbered pages; it generates the matching 100-page cream-paper cover and verifies the expected 0.2500-inch spine and 12.5000 × 9.2500-inch wrap. The automated fixture uses pdf-lib's fallback font to exercise layout only; it does **not** verify licensed-font embedding, visual typography, the user's actual manuscript, marketplace template fit or Amazon acceptance. A green build does not establish those external results.

## Manual in-app sample run

1. Open the app in a desktop browser and create the sample novel.
2. Fill the author, description, keywords, categories, language and rights fields.
3. Replace the starter outline with original sample prose long enough to produce the intended interior. The **generated PDF page count**, not the estimate alone, is authoritative for the cover.
4. In Interior, choose 6 × 9 in, cream paper, black ink, no bleed and a licensed font that permits embedding. Confirm the font covers all manuscript characters.
5. Export the interior PDF. Reopen it in a PDF viewer and check page size, page count, text, glyphs, margins, page numbers, blank pages, paragraph flow and any artwork. Confirm no text is clipped or placed in the gutter.
6. Confirm the generated page count is within the current KDP range for the exact print option.
7. Export the cover PDF after the interior proof is current. Confirm the cover is one page, includes front/spine/back, and compare its geometry and all safe areas against the downloaded KDP template. Confirm the barcode reservation does not collide with back-cover text or artwork.
8. Run both files through KDP Print Previewer for the exact marketplace and resolve every warning. If possible, order a physical proof and inspect trim, binding, legibility, image quality and colour.
9. Export a project backup and verify it can be restored. Remember that the custom font is session-only and must be reselected after reload.

## Acceptance record

Record these values for the actual run; do not mark the sample accepted based only on the repository CI result.

- [ ] Sample project created and saved.
- [ ] Manuscript reviewed and rights confirmed.
- [ ] Licensed font selected and all glyphs checked.
- [ ] Interior PDF exported; actual page count: ______.
- [ ] Interior page size / margins / page flow visually checked.
- [ ] Artwork DPI checked (or no artwork used).
- [ ] Cover PDF exported from the current interior proof.
- [ ] Cover compared against the exact downloaded KDP template.
- [ ] KDP Print Previewer completed; warnings: ______.
- [ ] Physical proof inspected (if ordered).
- [ ] Project backup exported and restore checked.

**External validation boundary:** KDP Print Previewer and physical proof checks require the user's own Amazon KDP account and cannot be truthfully completed by repository CI or by an assistant without access to that account and the actual sample files. Until those checks are performed, the sample remains unvalidated for Amazon submission.
