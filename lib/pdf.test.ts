import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { buildCoverPdf, buildInteriorPdf } from "./pdf";

describe("PDF proof generation", () => {
  it("creates single-page-size interior PDFs with an even page count and embedded metadata", async () => {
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
  it("creates a full-wrap cover using the KDP bleed and spine formula", async () => {
    const result = await buildCoverPdf({ id:"book-2", title:"Cover Test", kind:"Novel & fiction", author:"A" }, "6 x 9 in", 100, "white");
    const parsed = await PDFDocument.load(await result.blob.arrayBuffer());
    expect(parsed.getPageCount()).toBe(1);
    expect(result.spineWidth).toBeCloseTo(0.2252);
    expect(result.coverWidth).toBeCloseTo(12.4752);
    expect(result.coverHeight).toBeCloseTo(9.25);
    expect(parsed.getPage(0).getWidth()).toBeCloseTo(result.coverWidth * 72);
  });
});
