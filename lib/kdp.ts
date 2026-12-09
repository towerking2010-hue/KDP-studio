export type KdpBook = {
  id: string; title: string; kind: string; author?: string; subtitle?: string;
  description?: string; idea?: string; keywords?: string; categories?: string;
  language?: string; rights?: string; manuscript?: string; trim?: string;
  pages?: number; paper?: string; bleed?: boolean; coverColor?: string;
  coverTagline?: string; artwork?: Array<{id:string;name:string;prompt:string;dataUrl:string;mimeType:string}>;
};

export const trimSizes: Record<string, [number, number]> = {
  "5 x 8 in":[5,8], "5.06 x 7.81 in":[5.06,7.81], "5.25 x 8 in":[5.25,8],
  "5.5 x 8.5 in":[5.5,8.5], "6 x 9 in":[6,9], "6.14 x 9.21 in":[6.14,9.21],
  "6.69 x 9.61 in":[6.69,9.61], "7 x 10 in":[7,10], "7.44 x 9.69 in":[7.44,9.69],
  "7.5 x 9.25 in":[7.5,9.25], "8 x 10 in":[8,10], "8.25 x 6 in":[8.25,6],
  "8.25 x 8.25 in":[8.25,8.25], "8.27 x 11.69 in":[8.27,11.69],
  "8.5 x 8.5 in":[8.5,8.5], "8.5 x 11 in":[8.5,11]
};

export function paperbackMargins(pageCount: number, bleed: boolean) {
  const pages = Math.max(0, Number(pageCount) || 0);
  const gutter = pages <= 150 ? 0.375 : pages <= 300 ? 0.5 : pages <= 500 ? 0.625 : pages <= 700 ? 0.75 : 0.875;
  return { gutter, outside: bleed ? 0.375 : 0.25 };
}

export function paperbackSpineWidth(pageCount: number, paper: string): number {
  const pages = Math.max(0, Math.floor(Number(pageCount) || 0));
  const factor = paper === "cream" ? 0.0025
    : paper === "groundwood" ? 0.00235
    : paper === "premium" ? 0.002347
    : 0.002252; // white and standard-colour stock
  return pages * factor;
}

export function paperbackPageLimits(trim: string, paper: string): number {
  const large = trim === "8.5 x 11 in" || trim === "8.5 x 8.5 in";
  const a4 = trim === "8.27 x 11.69 in";
  const compact = trim === "8.25 x 6 in" || trim === "8.25 x 8.25 in";
  if (large) return paper === "cream" ? 550 : paper === "groundwood" ? 578 : paper === "standard" ? 600 : 590;
  if (a4) return paper === "cream" ? 730 : paper === "groundwood" ? 764 : paper === "standard" ? 0 : paper === "premium" ? 590 : 780;
  if (compact) return paper === "cream" ? 750 : paper === "groundwood" ? 784 : paper === "standard" ? 600 : 800;
  return paper === "cream" ? 776 : paper === "groundwood" ? 812 : paper === "standard" ? 600 : 828;
}

export function getKdpChecks(book: KdpBook) {
  const words = (book.manuscript || "").trim().split(/\s+/).filter(Boolean).length;
  const pages = Number(book.pages || 0);
  const minimumPages = book.paper === "standard" ? 72 : 24;
  const maximumPages = paperbackPageLimits(book.trim || "", book.paper || "white");
  const minimumWords = ["Coloring book", "Journal & planner", "Low-content logbook"].includes(book.kind) ? 1 : 100;
  const colorTrimUnsupported = maximumPages === 0;
  const keywordCount = (book.keywords || "").split(",").filter((x) => x.trim()).length;
  return [
    { label: "Book title entered", ok: !!book.title.trim(), detail: "A clear title is required." },
    { label: "Author name entered", ok: !!book.author?.trim(), detail: "Add your author or pen name." },
    { label: "Book description written", ok: (book.description || book.idea || "").trim().length >= 50, detail: "Prepare a reader-facing description (at least 50 characters)." },
    { label: "Keywords prepared", ok: keywordCount >= 3, detail: "Prepare relevant search phrases." },
    { label: "Categories planned", ok: !!book.categories?.trim(), detail: "Choose appropriate KDP browse categories." },
    { label: "Language selected", ok: !!book.language?.trim(), detail: "Confirm the manuscript language." },
    { label: "Manuscript has meaningful content", ok: words >= minimumWords, detail: words + " words in the current draft. This is a Studio completeness check, not an Amazon-mandated word count." },
    { label: "Paperback page count in range", ok: pages >= minimumPages && maximumPages > 0 && pages <= maximumPages, detail: maximumPages === 0 ? "This trim / ink combination is not listed as available in the current KDP table." : "Current KDP range for this selection is " + minimumPages + "–" + maximumPages + " pages; verify your marketplace." },
    { label: "Trim size selected", ok: !!book.trim && !!trimSizes[book.trim], detail: book.trim || "Choose a supported trim size." },
    { label: "Ink option supports this trim", ok: !colorTrimUnsupported, detail: colorTrimUnsupported ? "Standard colour is not listed for this A4 trim size." : "Check the current KDP options for your marketplace." },
    { label: "Paper and bleed settings present", ok: !!book.paper, detail: "Review paper, ink, bleed and margins against your final KDP option." },
    { label: "Cover concept details entered", ok: !!book.coverColor && !!book.coverTagline, detail: "This is only a design concept; verify artwork, barcode area and exact dimensions against the KDP template." },
    { label: "Content rights checked", ok: book.rights === "owned" || book.rights === "licensed", detail: "Confirm rights for text, artwork, fonts and other assets." }
  ];
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function inlineMarkdown(value: string) {
  return escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`([^`]+)`/g, "<code>$1</code>");
}
export function markdownToHtml(source: string, artwork: NonNullable<KdpBook["artwork"]> = []) {
  const lines = source.replace(/\r/g, "").split("\n");
  let html = "";
  let listTag: "ul" | "ol" | null = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { if (listTag) { html += "</" + listTag + ">"; listTag = null; } continue; }
    const image = line.match(/^!\[([^\]]*)\]\(artwork:([^)]+)\)$/);
    if (image) {
      if (listTag) { html += "</" + listTag + ">"; listTag = null; }
      const art = artwork.find((item) => item.id === image[2]);
      if (art) html += "<figure class=\"book-artwork\"><img src=\"" + escapeHtml(art.dataUrl) + "\" alt=\"" + escapeHtml(image[1] || art.name) + "\" /><figcaption>" + escapeHtml(image[1] || art.name) + "</figcaption></figure>";
      else html += "<p>[Missing illustration: " + escapeHtml(image[1]) + "]</p>";
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      if (listTag) { html += "</" + listTag + ">"; listTag = null; }
      const level = heading[1].length;
      html += "<h" + level + ">" + inlineMarkdown(heading[2]) + "</h" + level + ">";
      continue;
    }
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
    const unordered = line.match(/^[-*]\s+(.+)$/);
    const nextTag = ordered ? "ol" : unordered ? "ul" : null;
    if (nextTag) {
      if (listTag !== nextTag) {
        if (listTag) html += "</" + listTag + ">";
        html += "<" + nextTag + ">";
        listTag = nextTag;
      }
      html += "<li>" + inlineMarkdown((ordered || unordered)![1]) + "</li>";
    } else {
      if (listTag) { html += "</" + listTag + ">"; listTag = null; }
      html += "<p>" + inlineMarkdown(line) + "</p>";
    }
  }
  if (listTag) html += "</" + listTag + ">";
  return html;
}
export function buildInteriorHtml(book: KdpBook, trim: string, pages: number, bleed: boolean) {
  const dims = trimSizes[trim] || [6, 9];
  const margins = paperbackMargins(pages, bleed);\n  const outsideMargin = margins.outside + (bleed ? 0.125 : 0);
  const width = dims[0] + (bleed ? 0.125 : 0);
  const height = dims[1] + (bleed ? 0.25 : 0);
  const title = escapeHtml(book.title);
  const author = escapeHtml(book.author || "");
  const subtitle = escapeHtml(book.subtitle || "");
  const content = markdownToHtml(book.manuscript || "## Start writing your manuscript here.", book.artwork || []);
  const css = "@page{size:" + width + "in " + height + "in;margin:.5in " + outsideMargin + "in}" + "@page:left{margin-left:" + outsideMargin + "in;margin-right:" + margins.gutter + "in}" + "@page:right{margin-left:" + margins.gutter + "in;margin-right:" + outsideMargin + "in}" +
    "*{box-sizing:border-box}body{font-family:Georgia,'Times New Roman',serif;color:#111;font-size:11pt;line-height:1.5}" +
    "h1,h2,h3{font-family:Georgia,serif;page-break-after:avoid}h1{text-align:center;font-size:24pt;margin:1.2in 0 .4in}" +
    "h2{font-size:17pt;margin-top:1.1em}h3{font-size:13pt}p{orphans:3;widows:3;text-indent:1.5em;margin:.25em 0}" +
    "li{margin:.35em 0}ul{padding-left:1.2em}.title-page{text-align:center;page-break-after:always;padding-top:2in}" +
    ".title-page h1{margin:0 0 .4in}.author{text-align:center;text-indent:0}.book-artwork{margin:1em auto;text-align:center;page-break-inside:avoid}.book-artwork img{max-width:100%;max-height:6.5in;object-fit:contain}.book-artwork figcaption{font-size:8pt;text-indent:0;margin-top:.15in}.copyright{page-break-after:always;text-align:center;font-size:9pt;padding-top:4in}" +
    ".notice{font:10pt Arial,sans-serif;background:#fff8df;padding:12px;margin:12px 0}@media print{.notice{display:none}}@media screen{body{max-width:8.5in;margin:24px auto;padding:40px;background:white;box-shadow:0 1px 16px #ddd}}";
  return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>" + title + " — Interior</title><style>" + css +
    "</style></head><body><div class=\"notice\">Production preview only. Verify final page size, margins, bleed, embedded fonts and image resolution in a professional PDF workflow and KDP Previewer before upload.</div>" +
    "<section class=\"title-page\"><h1>" + title + "</h1><p class=\"author\">" + subtitle + "</p><p class=\"author\">By " + author + "</p></section>" +
    "<section class=\"copyright\"><p>Copyright © " + new Date().getFullYear() + " " + author + "</p><p>All rights reserved.</p></section>" +
    content + "</body></html>";
}
