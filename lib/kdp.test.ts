import { describe, expect, it } from "vitest";
import { getKdpChecks, paperbackMargins, paperbackPageLimits, paperbackSpineWidth } from "./kdp";

describe("KDP print calculations", () => {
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
