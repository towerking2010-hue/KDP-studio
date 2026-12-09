import { describe, expect, it } from "vitest";
import { buildInteriorHtml, getKdpChecks, markdownToHtml, paperbackMargins, paperbackPageLimits, paperbackSpineWidth } from "./kdp";

describe("KDP print calculations", () => {
  it("renders saved artwork markers as inline figures in HTML proofs", () => {
    const html = markdownToHtml("A story\n\n![Fox](artwork:fox-1)", [{ id:"fox-1", name:"Fox", prompt:"A fox", dataUrl:"data:image/jpeg;base64,abc", mimeType:"image/jpeg" }]);
    expect(html).toContain('alt="Fox"');
    expect(html).toContain("<figcaption>Fox</figcaption>");
  });

  it("keeps mirrored inside gutters and trim-safe outside bleed margins in HTML proofs", () => {
    const html = buildInteriorHtml({ id:"margin-test", title:"Margins", kind:"Novel & fiction" }, "6 x 9 in", 120, true);
    expect(html).toContain("@page:left{margin-left:0.5in;margin-right:0.375in}");
    expect(html).toContain("@page:right{margin-left:0.375in;margin-right:0.5in}");
    expect(html).toContain("6.125in 9.25in");
  });
  it("uses the published page-count gutter thresholds", () => {
    expect(paperbackMargins(150, false).gutter).toBe(0.375);
    expect(paperbackMargins(151, false).gutter).toBe(0.5);
    expect(paperbackMargins(301, true).gutter).toBe(0.625);
    expect(paperbackMargins(701, true).gutter).toBe(0.875);
    expect(paperbackMargins(151, true).outside).toBe(0.375);
  });
  it("calculates paper-specific spine widths", () => {
    expect(paperbackSpineWidth(100, "white")).toBeCloseTo(0.2252);
    expect(paperbackSpineWidth(100, "cream")).toBeCloseTo(0.25);
    expect(paperbackSpineWidth(100, "groundwood")).toBeCloseTo(0.235);
    expect(paperbackSpineWidth(100, "standard")).toBeCloseTo(0.2252);
    expect(paperbackSpineWidth(100, "premium")).toBeCloseTo(0.2347);
  });
  it("uses the KDP maximum page-count table and rejects unavailable options", () => {
    expect(paperbackPageLimits("6 x 9 in", "white")).toBe(828);
    expect(paperbackPageLimits("6 x 9 in", "cream")).toBe(776);
    expect(paperbackPageLimits("8.27 x 11.69 in", "standard")).toBe(0);
    expect(paperbackPageLimits("8.5 x 11 in", "white")).toBe(590);
  });
  it("does not present an unavailable trim and ink option as valid", () => {
    const checks = getKdpChecks({ id:"test", title:"Test", kind:"Novel & fiction", author:"A", description:"A".repeat(60), keywords:"one,two,three", categories:"Fiction", language:"English", manuscript:"A".repeat(1000), trim:"8.27 x 11.69 in", pages:120, paper:"standard", rights:"owned", coverColor:"#6656c9", coverTagline:"A tagline" });
    expect(checks.find(x => x.label === "Ink option supports this trim")?.ok).toBe(false);
    expect(checks.find(x => x.label === "Paperback page count in range")?.ok).toBe(false);
  });
});
