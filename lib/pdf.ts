import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, degrees } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { paperbackMargins, paperbackSpineWidth, trimSizes, type KdpBook } from "./kdp";

export type PdfArtwork = { id:string; name:string; prompt:string; dataUrl:string; mimeType:string };
export type InteriorPdfResult = { blob:Blob; pageCount:number; lowDpiImages:string[]; usedFallbackFont:boolean };
const pt=(inch:number)=>inch*72;
const dataBytes=(dataUrl:string)=>{const base64=dataUrl.split(",")[1];if(!base64)throw new Error("An artwork image is missing its data.");const raw=atob(base64),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes;};
const safeText=(value:string)=>value.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^\x09\x0A\x0D\x20-\xFF]/g,"?");
function wrap(text:string,font:PDFFont,size:number,width:number){const words=text.split(/\s+/).filter(Boolean),lines:string[]=[];let line="";for(const word of words){let candidate=line?line+" "+word:word;if(font.widthOfTextAtSize(candidate,size)>width){if(line)lines.push(line);line="";for(const char of word){const next=line+char;if(line&&font.widthOfTextAtSize(next,size)>width){lines.push(line);line=char;}else line=next;}}else line=candidate;}if(line)lines.push(line);return lines;}
function blocks(source:string){return source.replace(/\r/g,"").split("\n").reduce<{kind:string;text:string;imageId?:string}[]>((out,line)=>{const s=line.trim();if(!s)return out;const img=s.match(/^!\[([^\]]*)\]\(artwork:([^)]+)\)$/);if(img){out.push({kind:"image",text:img[1]||"Illustration",imageId:img[2]});return out;}const h=s.match(/^(#{1,3})\s+(.+)$/);if(h){out.push({kind:"h"+h[1].length,text:h[2]});return out;}const li=s.match(/^(?:[-*]|\d+[.)])\s+(.+)$/);if(li){out.push({kind:"li",text:li[1]});return out;}out.push({kind:"p",text:s});return out;},[]);}
async function loadFonts(pdf:PDFDocument,fontBytes?:Uint8Array){if(fontBytes?.length){pdf.registerFontkit(fontkit);const font=await pdf.embedFont(fontBytes,{subset:true});return {regular:font,bold:font,italic:font,usedFallbackFont:false};}return {regular:await pdf.embedFont(StandardFonts.TimesRoman),bold:await pdf.embedFont(StandardFonts.TimesRomanBold),italic:await pdf.embedFont(StandardFonts.TimesRomanItalic),usedFallbackFont:true};}
function drawFooter(page:PDFPage,pageNo:number,font:PDFFont){const label=String(pageNo),size=8;page.drawText(label,{x:(page.getWidth()-font.widthOfTextAtSize(label,size))/2,y:pt(.28),size,font,color:rgb(.42,.42,.45)});}
export async function buildInteriorPdf(book:KdpBook,trim:string,_pageEstimate:number,bleed:boolean,artwork:PdfArtwork[]=[],fontBytes?:Uint8Array):Promise<InteriorPdfResult>{
 const pdf=await PDFDocument.create(),fonts=await loadFonts(pdf,fontBytes),[trimW,trimH]=trimSizes[trim]||[6,9],pageW=pt(trimW+(bleed ? .125 : 0)),pageH=pt(trimH+(bleed ? .25 : 0)),m=paperbackMargins(Math.max(24,_pageEstimate),bleed),gutter=pt(m.gutter),outside=pt(m.outside+(bleed ? .125 : 0)),top=pt(.65),bottom=pt(.65),lowDpiImages:string[]=[];

 const makePage=()=>pdf.addPage([pageW,pageH]);
 const titlePage=makePage(),titleFont=fonts.bold,center=(page:PDFPage,text:string,size:number,font:PDFFont,y:number)=>{if(!text)return;const t=fonts.usedFallbackFont?safeText(text):text;page.drawText(t,{x:(pageW-font.widthOfTextAtSize(t,size))/2,y,size,font,color:rgb(.1,.1,.13)});};
 center(titlePage,book.title,24,titleFont,pageH-pt(2.25));if(book.subtitle)center(titlePage,book.subtitle,13,fonts.italic,pageH-pt(2.85));center(titlePage,"By "+(book.author||""),11,fonts.regular,pageH-pt(3.55));
 const copyright=makePage();center(copyright,"Copyright © "+new Date().getFullYear()+" "+(book.author||""),9,fonts.regular,pageH-pt(3.6));center(copyright,"All rights reserved.",9,fonts.regular,pageH-pt(3.9));
 let pageNo=3,page=makePage(),y=pageH-top,bodyHasContent=false;
 const margins=()=>({left:pageNo%2===1?gutter:outside,right:pageNo%2===1?outside:gutter});
 const nextPage=()=>{drawFooter(page,pageNo,fonts.regular);page=makePage();pageNo++;y=pageH-top;};
 const textLines=(text:string,font:PDFFont,size:number,leading:number,indent=0)=>{const mm=margins(),available=pageW-mm.left-mm.right-indent,cleaned=fonts.usedFallbackFont?safeText(text):text,lines=wrap(cleaned,font,size,available);for(const line of lines){if(y<bottom+leading)nextPage();const current=margins();page.drawText(line,{x:current.left+indent,y,size,font,color:rgb(.12,.12,.15)});y-=leading;bodyHasContent=true;}};
 const usedArtwork=new Set<string>();
 for(const b of blocks(book.manuscript||"")){
  if(b.kind==="image"){
   const art=artwork.find(item=>item.id===b.imageId);
   if(!art){textLines("[Missing illustration: "+b.text+"]",fonts.italic,9,13);continue;}
   let image;try{const bytes=dataBytes(art.dataUrl);image=art.mimeType==="image/png"?await pdf.embedPng(bytes):await pdf.embedJpg(bytes);}catch{textLines("[Could not load illustration: "+art.name+"]",fonts.italic,9,13);continue;}
   let mm=margins(),maxW=pageW-mm.left-mm.right,maxH=Math.min(pageH-top-bottom-pt(.3),pt(4.8)),scale=Math.min(maxW/image.width,maxH/image.height),drawW=image.width*scale,drawH=image.height*scale,caption=fonts.usedFallbackFont?safeText(b.text):b.text,captionLines=wrap(caption,fonts.italic,8,maxW),captionHeight=captionLines.length*10+6;
   if(y-drawH-captionHeight<bottom){nextPage();mm=margins();maxW=pageW-mm.left-mm.right;maxH=Math.min(pageH-top-bottom-pt(.3),pt(4.8));scale=Math.min(maxW/image.width,maxH/image.height);drawW=image.width*scale;drawH=image.height*scale;captionLines=wrap(caption,fonts.italic,8,maxW);captionHeight=captionLines.length*10+6;}
   const x=mm.left+(maxW-drawW)/2,yImage=y-drawH;page.drawImage(image,{x,y:yImage,width:drawW,height:drawH});y=yImage-6;
   for(const line of captionLines){if(y<bottom+10)nextPage();const current=margins();page.drawText(line,{x:current.left+(maxW-fonts.italic.widthOfTextAtSize(line,8))/2,y,size:8,font:fonts.italic,color:rgb(.35,.35,.38)});y-=10;}
   y-=10;bodyHasContent=true;usedArtwork.add(art.id);const dpiX=image.width/(drawW/72),dpiY=image.height/(drawH/72);if(Math.min(dpiX,dpiY)<300)lowDpiImages.push(art.name+" ("+Math.round(Math.min(dpiX,dpiY))+" DPI at placed size)");
   continue;
  }
  const heading=b.kind.startsWith("h"),size=b.kind==="h1"?20:b.kind==="h2"?15:b.kind==="h3"?12:10.5,font=heading?fonts.bold:fonts.regular,leading=size*(b.kind==="p"?1.5:1.35);
  if(heading){if(y<bottom+leading*3)nextPage();y-=b.kind==="h1"?15:b.kind==="h2"?10:6;}
  if(b.kind==="li"){if(y<bottom+leading*2)nextPage();const current=margins();page.drawText("-",{x:current.left+2,y,size:10,font:fonts.regular});textLines(b.text,font,size,leading,14);}
  else textLines(b.text,font,size,leading);
  y-=heading?9:8;
 }
 if(!bodyHasContent){textLines("Add your finished manuscript in the Writing studio before publishing.",fonts.italic,10,15);}
 for(const art of artwork.filter(item=>!usedArtwork.has(item.id))){
  let bytes:Uint8Array;try{bytes=dataBytes(art.dataUrl);}catch{continue;}
  let image;try{image=art.mimeType==="image/png"?await pdf.embedPng(bytes):await pdf.embedJpg(bytes);}catch{continue;}
  nextPage();const mm=margins(),rightPage=pageNo%2===1,maxW=bleed?pageW-gutter:pageW-mm.left-mm.right,maxH=bleed?pageH:pageH-top-bottom-pt(.3),scale=bleed?Math.max(maxW/image.width,maxH/image.height):Math.min(maxW/image.width,maxH/image.height),drawW=image.width*scale,drawH=image.height*scale,x=bleed?(rightPage?gutter:0):mm.left+(maxW-drawW)/2,yImage=bleed?(pageH-drawH)/2:bottom+(maxH-drawH)/2;
  page.drawImage(image,{x,y:yImage,width:drawW,height:drawH});const dpiX=image.width/(drawW/72),dpiY=image.height/(drawH/72);if(Math.min(dpiX,dpiY)<300)lowDpiImages.push(art.name+" ("+Math.round(Math.min(dpiX,dpiY))+" DPI at placed size)");
 }
 drawFooter(page,pageNo,fonts.regular);
 if(pdf.getPageCount()%2!==0)pdf.addPage([pageW,pageH]);
 const bytes=new Uint8Array(await pdf.save());return {blob:new Blob([bytes.buffer as ArrayBuffer],{type:"application/pdf"}),pageCount:pdf.getPageCount(),lowDpiImages,usedFallbackFont:fonts.usedFallbackFont};
}
export type CoverPdfResult={blob:Blob;spineWidth:number;coverWidth:number;coverHeight:number;coverImageDpi?:number;usedFallbackFont:boolean};
export async function buildCoverPdf(book:KdpBook,trim:string,pages:number,paper:string,coverArtwork?:PdfArtwork|null,fontBytes?:Uint8Array):Promise<CoverPdfResult>{
 const pdf=await PDFDocument.create(),fonts=await loadFonts(pdf,fontBytes),[w,h]=trimSizes[trim]||[6,9],spine=paperbackSpineWidth(pages,paper),bleed=.125,width=w*2+spine+bleed*2,height=h+bleed*2,page=pdf.addPage([pt(width),pt(height)]),hex=(book.coverColor||"#6656c9").replace("#",""),c=hex.length===6?rgb(parseInt(hex.slice(0,2),16)/255,parseInt(hex.slice(2,4),16)/255,parseInt(hex.slice(4,6),16)/255):rgb(.4,.33,.78),backW=pt(w),spineW=pt(spine),frontX=pt(bleed+w+spine),trimH=pt(h),trimY=pt(bleed);

 page.drawRectangle({x:0,y:0,width:pt(width),height:pt(height),color:c});
 let coverImageDpi:number|undefined;const coverSafe=pt(.25),centerText=(text:string,font:PDFFont,size:number,x:number,y:number,maxWidth:number,color=rgb(1,1,1))=>{const value=fonts.usedFallbackFont?safeText(text):text;let s=size;while(s>7&&font.widthOfTextAtSize(value,s)>maxWidth)s-=.5;page.drawText(value,{x:x-font.widthOfTextAtSize(value,s)/2,y,size:s,font,color});};
 if(coverArtwork){try{const bytes=dataBytes(coverArtwork.dataUrl),img=coverArtwork.mimeType==="image/png"?await pdf.embedPng(bytes):await pdf.embedJpg(bytes),maxW=backW-2*coverSafe,maxH=trimH-2*coverSafe,scale=Math.min(maxW/img.width,maxH/img.height),iw=img.width*scale,ih=img.height*scale;page.drawImage(img,{x:frontX+(backW-iw)/2,y:trimY+(trimH-ih)/2,width:iw,height:ih});coverImageDpi=Math.round(Math.min(img.width/(iw/72),img.height/(ih/72)));}catch{/* retain colour background when image cannot be embedded */}}
 const title=book.title,frontCenter=frontX+backW/2;centerText(book.coverTagline||"",fonts.regular,10,frontCenter,trimY+trimH-pt(.65),backW-2*coverSafe);centerText(title,fonts.bold,28,frontCenter,trimY+trimH*.54,backW-2*coverSafe);if(book.subtitle)centerText(book.subtitle,fonts.regular,12,frontCenter,trimY+trimH*.54-pt(.42),backW-2*coverSafe);if(book.author)centerText(book.author,fonts.regular,13,frontCenter,trimY+coverSafe,backW-2*coverSafe);
 const backX=pt(bleed);centerText(title,fonts.bold,13,backX+backW/2,trimY+trimH-pt(.55),backW-2*coverSafe);page.drawText("ABOUT THIS BOOK",{x:backX+coverSafe,y:trimY+trimH-pt(.95),size:8,font:fonts.bold,color:rgb(1,1,1)});let descY=trimY+trimH-pt(1.18);for(const line of wrap(fonts.usedFallbackFont?safeText(book.description||"About this book"):book.description||"About this book",fonts.regular,9,backW-2*coverSafe).slice(0,18)){page.drawText(line,{x:backX+coverSafe,y:descY,size:9,font:fonts.regular,color:rgb(1,1,1)});descY-=13;}
 const barcodeW=pt(2),barcodeH=pt(1.2);page.drawRectangle({x:backX+backW-barcodeW-coverSafe,y:trimY+coverSafe,width:barcodeW,height:barcodeH,color:rgb(1,1,1)});
 if(pages>=80&&spine>.125){const value=fonts.usedFallbackFont?safeText(title):title,available=spineW-pt(.125);let size=8;while(size>5&&fonts.bold.widthOfTextAtSize(value,size)>trimH-pt(.5))size-=.5;if(fonts.bold.widthOfTextAtSize(value,size)<=trimH-pt(.5))page.drawText(value,{x:pt(bleed+w)+spineW/2-size/2,y:trimY+trimH/2-fonts.bold.widthOfTextAtSize(value,size)/2,size,font:fonts.bold,color:rgb(1,1,1),rotate:degrees(90)});}
 const bytes=new Uint8Array(await pdf.save());return {blob:new Blob([bytes.buffer as ArrayBuffer],{type:"application/pdf"}),spineWidth:spine,coverWidth:width,coverHeight:height,coverImageDpi,usedFallbackFont:fonts.usedFallbackFont};
}
