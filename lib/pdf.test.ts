import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { buildCoverPdf, buildInteriorPdf } from "./pdf";

describe("PDF proof generation", () => {
  it("creates single-page-size interior PDFs with an even page count and no document metadata", async () => {
    const result = await buildInteriorPdf({ id:"book-1", title:"A Test Book", kind:"Novel & fiction", author:"Test Author", manuscript:"# Chapter One\n\nA paragraph of sample manuscript text." }, "6 x 9 in", 120, false);
    const parsed = await PDFDocument.load(await result.blob.arrayBuffer());
    expect(parsed.getPageCount()).toBe(result.pageCount);
    expect(result.pageCount % 2).toBe(0);
    expect(parsed.getPage(0).getWidth()).toBeCloseTo(432);
    expect(parsed.getPage(0).getHeight()).toBeCloseTo(648);
    expect(parsed.getTitle()).toBeUndefined();
  });
  it("adds the correct 0.125-inch width and 0.25-inch height for interior bleed", async () => {
    const result = await buildInteriorPdf({ id:"bleed-book", title:"Bleed Test", kind:"Novel & fiction", manuscript:"A short paragraph." }, "6 x 9 in", 120, true);
    const parsed = await PDFDocument.load(await result.blob.arrayBuffer());
    expect(parsed.getPage(0).getWidth()).toBeCloseTo(441);
    expect(parsed.getPage(0).getHeight()).toBeCloseTo(666);
  });
  it("lays out a representative long-form paperback manuscript as a roughly 100-page interior", async () => {
    const paragraph = "Mara crossed the quiet station as the evening lamps came alive. She carried the old brass key in her coat pocket, remembering the promise she had made beside the river. Every doorway held a different memory, and every conversation brought her closer to the truth. She stopped to listen, wrote a note in her journal, and chose the next small step with care.";
    const manuscript = Array.from({ length: 100 }, (_, index) =>
      "## Chapter " + (index + 1) + "\n\n" + Array.from({ length: 8 }, () => paragraph).join("\n\n")
    ).join("\n\n");
    const result = await buildInteriorPdf({
      id:"sample-100-page", title:"The Lantern Keeper — Sample Novel", kind:"Novel & fiction",
      author:"KDP Studio Sample", manuscript
    }, "6 x 9 in", 100, false);
    const parsed = await PDFDocument.load(await result.blob.arrayBuffer());
    expect(result.usedFallbackFont).toBe(true);
    expect(parsed.getPageCount()).toBe(result.pageCount);
    expect(result.pageCount).toBeGreaterThanOrEqual(80);
    expect(result.pageCount).toBeLessThanOrEqual(120);
    expect(result.pageCount % 2).toBe(0);
    expect(parsed.getPage(0).getWidth()).toBeCloseTo(432);
    expect(parsed.getPage(0).getHeight()).toBeCloseTo(648);
  });
  it("creates a full-wrap cover using the 100-page cream-paper spine formula", async () => {
    const result = await buildCoverPdf({ id:"sample-cover", title:"The Lantern Keeper — Sample Novel", kind:"Novel & fiction", author:"KDP Studio Sample" }, "6 x 9 in", 100, "cream");
    const parsed = await PDFDocument.load(await result.blob.arrayBuffer());
    expect(parsed.getPageCount()).toBe(1);
    expect(result.spineWidth).toBeCloseTo(0.25);
    expect(result.coverWidth).toBeCloseTo(12.5);
    expect(result.coverHeight).toBeCloseTo(9.25);
    expect(parsed.getPage(0).getWidth()).toBeCloseTo(result.coverWidth * 72);
  });
});
