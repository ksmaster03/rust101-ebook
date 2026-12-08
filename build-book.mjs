/**
 * build-book.mjs: TEMPLATE ของสกิล /ebook · ประกอบหนังสือเป็น 3 ฟอร์แมต:
 *   dist/<slug>.html  (self-contained: ฟอนต์+ภาพฝัง base64)
 *   dist/<slug>.pdf   (render จาก HTML เดียวกันด้วย Chromium/print_pdf.mjs)
 *   dist/<slug>.epub  (pandoc + ฝังฟอนต์ Kanit + cover)
 *
 * วิธีใช้: คัดลอกไฟล์นี้ไปไว้ที่รากโปรเจกต์ แล้วแก้ค่าคงที่ด้านล่าง
 *          (DIR / SLUG / TITLE / SUB1 / SUB2 / AUTHOR / CREDIT / จำนวนบท) + สีใน :root และ .cover
 *
 * ต้องมี: raw/chNN.md, fonts/Kanit-*.ttf, (ออปชัน) images/cover.* + images/chNN.*
 * ต้องการ: pandoc ใน PATH, playwright + chromium ที่ D:/Project/chatgpt-bridge
 *          (เช็กก่อน: ls ~/AppData/Local/ms-playwright/: ไม่มีให้ npx playwright install chromium)
 *
 * ทนไฟล์หาย: บทที่ยังไม่มีจะข้าม ภาพที่ยังไม่มีก็ข้าม → build ทดสอบได้ตั้งแต่เขียนไม่ครบ
 *
 * ‼ ทุกครั้งที่ build เสร็จ ให้รันสองอย่างนี้ต่อ (build เขียนทับ PDF ทั้งไฟล์):
 *     python <skill>/scripts/full-bleed-cover.py <proj>    → ปกเต็มขอบ ไม่มี margin/header
 *     python <skill>/scripts/check-pdf-pages.py <proj>     → ต้องได้ 0 บรรทัดที่โดนขอบตัด
 * ภาพ: เลือก .jpg ก่อน .png เสมอ: ต้องรัน scripts/optimize-images.py ก่อน ไม่งั้น PDF บวม 10 เท่า
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const pexec = promisify(execFile);
const DIR = 'D:/Project/rust101-ebook';
const RAW = path.join(DIR, process.env.EBOOK_RAW || 'raw');
const IMG = path.join(DIR, 'images');
const DIST = path.join(DIR, process.env.EBOOK_DIST || 'dist');
const FONTS = path.join(DIR, 'fonts');
// แผนภาพไทยจากโค้ด (ทางเลือก ดูขั้น 5.5): ถ้ามี diagrams.mjs ที่รากโปรเจกต์ บล็อก ```diagram {JSON} ในบท
// จะถูกแปลงเป็น HTML/SVG (ตัวอักษรเป็นข้อความจริง ฝัง Kanit คมแบบเวกเตอร์ใน PDF) และเป็น PNG ใน EPUB
// ไม่มีไฟล์นี้ = build แบบเดิมทุกอย่าง
const DG = existsSync(path.join(DIR, 'diagrams.mjs'))
  ? await import(pathToFileURL(path.join(DIR, 'diagrams.mjs')).href) : null;

// ขอบกระดาษ (มม.): ใช้ร่วมกันระหว่าง CSS กับ print_pdf.mjs ห้ามให้สองที่ไม่ตรงกัน
// ภาพเต็มขอบ (.chapimg) ดันตัวเองออกไปชนขอบด้วยค่านี้พอดี
const SIDE_MM = 13;
const SLUG = 'rust101';                       // ชื่อไฟล์ผลลัพธ์ dist/<slug>.pdf
const TITLE = 'Rust 101 (Not 67)';
const YEAR = '2569';   // ‼ ต้องตรงกับ kicker บนปก (covers.json) เล่ม AEO ปกเขียน 2569 แต่หน้าชื่อเรื่อง hardcode 2026
const SUB1 = 'เรียนภาษา Rust ตั้งแต่ศูนย์ โดยมี Claude เป็นคู่หู';
const SUB2 = 'จนสร้างเครื่องมือ เว็บ API และ MCP server ได้เอง';   // ‼ ห้ามมีขีดยาว em dash ในค่านี้ มันขึ้นหน้าชื่อเรื่องจริง
const AUTHOR = 'โกสินทร์ แสงทอง';   // ชื่อจริงตามที่ยื่น ISBN (หน้าชื่อเรื่อง + metadata EPUB) · นามปากกาใส่ใน CREDIT ได้
const CREDIT = 'โกสินทร์ต้องบินได้ · GrowGenius';   // โผล่ที่ .bookbar / .bookfoot / header+footer ของ PDF
// <-- แก้จำนวนบทตรงนี้
const CHAPTERS = Array.from({ length: 20 }, (_, i) => `ch${String(i + 1).padStart(2, '0')}`);

const b64 = (p) => readFileSync(p).toString('base64');
const fontFace = (fam, w, weight) =>
  `@font-face{font-family:'${fam}';font-style:normal;font-weight:${weight};` +
  `src:url(data:font/ttf;base64,${b64(path.join(FONTS, `${fam}-${w}.ttf`))}) format('truetype');}`;

// Kosin 03/10/2569 มาตรฐาน v4: เนื้อความใช้ฟอนต์มีหัว (Sarabun) หัวข้อใช้ Kanit
const FONT_CSS = [
  fontFace('Sarabun', 'Regular', 400),
  fontFace('Sarabun', 'SemiBold', 600),
  fontFace('Sarabun', 'Bold', 700),
  fontFace('Kanit', 'Regular', 400),
  fontFace('Kanit', 'Medium', 500),
  fontFace('Kanit', 'SemiBold', 600),
].join('\n');

const CSS = `
${FONT_CSS}
${DG ? DG.DIAGRAM_CSS : ''}
:root{--ink:#1a1a1a;--muted:#4a4a4a;--accent:#1a1a1a;--accent2:#1a1a1a;--bg:#ffffff;--soft:#ffffff;--line:#9a9a9a;--code:#ffffff;}
*{box-sizing:border-box;}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;}
body{font-family:'Sarabun','Leelawadee UI',Tahoma,sans-serif;color:var(--ink);line-height:1.8;font-size:19.5px;margin:0;background:var(--bg);}
.wrap{max-width:760px;margin:0 auto;padding:0 26px;}
h1,h2,h3{font-family:'Kanit','Leelawadee UI',Tahoma,sans-serif;line-height:1.32;font-weight:600;color:var(--ink);}   /* ไม่ใส่ letter-spacing: หัวข้อเป็นภาษาไทย */
h1{font-size:2.05rem;margin:0 0 .25em;}
h2{font-size:1.3rem;margin:1.9em 0 .45em;}
h3{font-size:1.08rem;margin:1.4em 0 .35em;font-weight:600;}
p{margin:.55em 0;}
/* Kosin 01/10/2569 กันคำถูกตัดกลางคำ */
.nb{white-space:nowrap;}
/* Kosin 01/10/2569 กันบรรทัดสุดท้ายของย่อหน้าเหลือคำเดียว */
p,li,blockquote,td,dd{text-wrap:pretty;}
a{color:var(--accent);word-break:break-word;}
strong{font-weight:700;}
ul,ol{padding-left:1.35em;margin:.5em 0;}
/* ‼ เลขลำดับสองหลัก (10. ขึ้นไป) กว้างกว่า 1.35em ยื่นออกนอกเขตพิมพ์ แล้ว PDF ตัดหลักแรกทิ้ง
   (เจอในรายการอ้างอิงท้ายเล่ม AEO เหนือดวง) เผื่อที่ให้เลขสามหลักไว้ด้วย */
ol{padding-left:2.4em;}
li{margin:.2em 0;}
/* ฟอนต์ mono ไม่มีตัวไทย ใส่ Kanit ต่อท้ายให้ตัวไทยในโค้ด/prompt ตกมาที่ฟอนต์ที่จัดสระถูก ไม่ใช่ฟอนต์สำรองที่ระบบสุ่มให้ */
code{font-family:Consolas,'Sarabun','Leelawadee UI',Tahoma,monospace;font-size:.88em;}
pre{background:none;color:var(--ink);padding:10px 14px;border:1px solid var(--line);border-radius:0;overflow-x:auto;font-size:.8rem;line-height:1.55;margin:1em 0;}
pre code{background:none;color:inherit;padding:0;font-size:1em;}
blockquote{margin:1.3em 0;padding:.55em 0 .6em;border-top:1.2px solid var(--ink);border-bottom:1.2px solid var(--ink);color:var(--ink);}
blockquote strong{color:var(--ink);}
table{border-collapse:collapse;width:100%;margin:1em 0 1.2em;font-size:.92em;border-top:1.2px solid var(--ink);border-bottom:1.2px solid var(--ink);}
th,td{border:none;border-bottom:.6px solid var(--line);padding:6px 10px 6px 0;text-align:left;vertical-align:top;}
th{font-weight:700;border-bottom:.9px solid var(--ink);}
tbody tr:last-child td{border-bottom:none;}
caption{caption-side:top;text-align:left;font-family:'Kanit',sans-serif;font-weight:500;font-size:.95em;padding:0 0 .35em;color:var(--ink);}
hr{border:none;border-top:1px solid var(--line);margin:2em 0;}
.bookbar{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--line);
  color:var(--muted);font-size:.78rem;text-align:center;padding:7px 12px;}   /* CREDIT เป็นไทย ห้าม letter-spacing */
.bookfoot{border-top:1px solid var(--line);margin-top:3em;padding:34px 0 46px;text-align:center;
  color:var(--muted);font-size:.9rem;font-weight:600;}
.bookfoot span{display:inline-block;margin-top:6px;font-weight:400;font-size:.82rem;color:var(--muted);}
.chapimg{width:100%;display:block;margin:0;}
/* ภาพที่สองของบท (chNN-b ถ้ามี) แทรกก่อนหัวข้อ ## กลางบท */
.midimg{display:block;width:100%;margin:0;}
/* Kosin 01/10/2569 ภาพและกรอบข้อมูลในเนื้อหา: ![คำบรรยาย](images/x.jpg){.shoplogo} และ ::: shopcard ... ::: (เล่มวากิว บท 4) */
figure{margin:1.2em 0;text-align:center;break-inside:avoid;page-break-inside:avoid;}
figure img{max-width:100%;}
figcaption{font-size:.86em;color:var(--muted);margin-top:.45em;line-height:1.55;}
figure.numfig{margin:.9em 0 1.3em;text-align:left;}
figure.numfig figcaption b{font-family:'Kanit',sans-serif;font-weight:500;color:var(--ink);}
/* หัวรองใต้ชื่อบท + เป้าหมายบท + อักษรตัวแรกใหญ่ + อภิธานศัพท์ (มาตรฐาน v4) */
.deck{font-family:'Kanit',sans-serif;font-weight:400;font-size:1.06em;line-height:1.6;color:var(--muted);margin:.2em 0 1em;}
.deck p{margin:0;}
.outcomes{margin:1.2em 0 1.5em;padding:.6em 0 .55em;border-top:1.2px solid var(--ink);border-bottom:1.2px solid var(--ink);break-inside:avoid;page-break-inside:avoid;}
.outcomes p{margin:0 0 .2em;font-family:'Kanit',sans-serif;font-weight:500;}
.outcomes ol{margin:.2em 0 0;}
/* กล่องสูงเท่าเมตริกฟอนต์จริง (1.5em) ให้ตัวแบ่งหน้านับความสูงถูก แล้วใช้ shape-outside ให้ข้อความอ้อมแค่ 2 บรรทัด */
.dropcap{float:left;font-family:'Kanit',sans-serif;font-weight:500;font-size:3.6em;line-height:1.5;padding:0 .09em 0 0;margin:-.263em 0 0;shape-outside:inset(0 0 .33em 0);}
/* ตัวใหญ่: ยอดตัวเสมอยอดบรรทัดแรก ฐานเสมอฐานบรรทัดสอง · padding-top รับเมตริกส่วนบนของตัวใหญ่ไว้ในกล่องย่อหน้า (ไม่ล้นเขตพิมพ์ตอนอยู่ต้นหน้า) */
.dc{display:flow-root;padding-top:.97em;}
/* ตัวเอียงไทยไม่มีในฟอนต์ เบราว์เซอร์จะเอียงเทียมจนตัวล้ำขอบซ้าย ใช้ Kanit ตัวตรงแทนเพื่อให้ต่างจากเนื้อความ */
em{font-style:normal;font-family:'Kanit','Leelawadee UI',Tahoma,sans-serif;font-weight:400;}
.glossary dt{font-family:'Kanit',sans-serif;font-weight:500;margin-top:.7em;}
.glossary dd{margin:0 0 0 1.2em;}
.preface .eyebrow{font-family:'Kanit',sans-serif;font-size:.9rem;font-weight:500;color:var(--muted);margin-bottom:.4em;}
.preface h2{margin-top:0;font-size:1.5rem;}
.preface .sign{margin-top:1.6em;font-weight:700;}
.preface .sign span{display:block;font-weight:400;font-size:.9rem;color:var(--muted);margin-top:2px;}
section.preface:not(.chapter){page-break-before:always;page-break-after:always;padding-top:20px;}
.imgcredit{margin-top:2em;padding-top:.7em;border-top:.6px solid var(--line);font-size:.9em;color:var(--muted);}
.shoplogo{width:44mm;max-width:46%;height:auto;display:block;margin:0 auto;}
.shopcard{display:flex;align-items:center;gap:9mm;border-top:1.2px solid var(--ink);border-bottom:1.2px solid var(--ink);padding:6mm 0;margin:1.3em 0;break-inside:avoid;page-break-inside:avoid;}
.shopcard figure{margin:0;flex:0 0 40mm;}
.shopcard figcaption{display:none;}
.shopcard .shoplogo{width:40mm;max-width:none;}
.shopcard ul{list-style:none;margin:0;padding:0;}
.shopcard li{margin:.25em 0;}
.shopcard li strong{display:inline-block;min-width:26mm;}
/* ปก: ภาพเต็มหน้าอย่างเดียว: ตัวภาพมีชื่อเรื่องพิมพ์อยู่แล้วจากขั้น 7.5
   ห้ามวางเป็นภาพเล็กกลางหน้าแล้วพิมพ์ชื่อเรื่องซ้ำใต้ภาพ (Gotcha 24) */
.cover{position:relative;height:100vh;margin:0;padding:0;background:#07162b;overflow:hidden;page-break-after:always;}
.cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;margin:0;border-radius:0;box-shadow:none;}
/* หน้าชื่อเรื่อง (half-title): หน้าถัดจากปก เหมือนหนังสือจริง
   ‼ ห้าม letter-spacing กับข้อความไทย (สระ/วรรณยุกต์หลุด) */
.titlepage{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;
  padding:60px 32px;page-break-after:always;}
.titlepage .kicker{font-family:'Kanit',sans-serif;font-size:.86rem;color:var(--muted);margin-bottom:16px;font-weight:500;}
.titlepage h1{font-size:3.4rem;margin:.1em 0 .3em;}
.titlepage .s1{font-size:1.12rem;color:var(--ink);font-weight:600;max-width:540px;line-height:1.62;}
.titlepage .s2{font-size:.97rem;color:var(--muted);max-width:540px;margin:1.1em auto 0;line-height:1.68;}
.titlepage .by{margin-top:44px;font-size:.95rem;color:var(--muted);}
/* toc */
.toc{page-break-after:always;padding:44px 0 10px;}
.toc h2{border:none;font-size:1.7rem;margin-bottom:.6em;}
.toc ol{list-style:none;padding:0;counter-reset:c;}
.toc li{counter-increment:c;display:flex;gap:12px;padding:8px 0;align-items:baseline;}
.toc li::before{content:counter(c);font-family:'Kanit',sans-serif;font-weight:500;min-width:1.8em;}
.toc li.act{counter-increment:none;font-family:'Kanit',sans-serif;font-weight:500;color:var(--muted);margin-top:.9em;}
.toc li.act::before{display:none;}
/* คำโปรยเปิดบท (blockquote ที่เป็นของชิ้นแรกของบท ใช้ในนิยาย) ไม่มีเส้น ย่อเข้า ตัวเล็กลง */
.epigraph{border:none;padding:0 0 0 1.4em;margin:0 0 2em;color:var(--muted);font-size:.95em;}
.toc li.nonum{counter-increment:none;}
.toc li.nonum::before{content:'';}
.toc a{color:var(--ink);text-decoration:none;font-weight:400;}
/* chapter */
.chapter{page-break-before:always;padding-top:20px;}
.chapter .num{display:block;font-family:'Kanit',sans-serif;font-size:.95rem;font-weight:500;color:var(--muted);margin-bottom:4px;}   /* "บทที่ N" เป็นไทย ห้าม letter-spacing */
/* หน้าสปอนเซอร์: มาตรฐานของทุกเล่ม อยู่ถัดจากปกทันที (ห้ามตัดออก)
   ‼ ห้าม letter-spacing กับข้อความไทยในบล็อกนี้ (สระ/วรรณยุกต์หลุด) */
.sponsorpage{page-break-after:always;padding:56px 0;}
.sponsorpage .wrap{max-width:640px;}
.sponsorblock{border-top:1.2px solid var(--ink);padding:26px 0;margin-bottom:10px;}
.sponsorblock .eyebrow{font-family:'Kanit',sans-serif;font-size:.82rem;color:var(--muted);font-weight:500;margin-bottom:.6em;}
.sponsorblock h2{border:none;margin:0 0 .5em;font-size:1.5rem;padding:0;font-weight:800;}
.sponsorblock p{color:var(--muted);font-size:1rem;margin:0 0 .6em;}
.sponsorblock .site{display:inline-block;margin-top:.4em;font-weight:800;font-size:1.05rem;color:var(--ink);}

.contactrow{display:flex;gap:28px;margin-top:1.1em;flex-wrap:wrap;}
.contactitem .label{font-size:.8rem;color:var(--muted);margin-bottom:.2em;}
.contactitem .value{font-size:1.05rem;font-weight:700;color:var(--ink);}

@media print{
  /* ‼ ไทยต้องการ line-height สูงกว่าอังกฤษ ถ้าแน่นไป สระบน/ล่างจะยื่นออกนอก line box
     แล้วโดนขอบหน้าตัดครึ่ง: อาการ "ตัวหนังสือขาดครึ่งบรรทัด" ท้ายหน้า (Gotcha 22) */
  body{font-size:14.5pt;line-height:1.72;}
  .wrap{max-width:none;padding:0;}
  .cover{height:264mm;}                 /* A4 297mm − margin บน 16 − ล่าง 17 */
  .titlepage{min-height:auto;height:250mm;}
  .titlepage h1{font-size:32pt;}
  pre{font-size:9.5pt;white-space:pre-wrap;word-break:break-word;}
  /* ‼ หัวข้อไทยก็ต้องการ line-height สูงเหมือนเนื้อความ: วรรณยุกต์บนหัวข้อยื่นเกิน
     line box แล้วโดนขอบบนตัดตอนหัวข้อไปโผล่ต้นหน้าพอดี (เจอในหนังสือเทคนิคที่มี h2/h3 เยอะ
     นิยายไม่เจอเพราะไม่มีหัวข้อย่อย) */
  h1,h2,h3{line-height:1.5;}
  /* ‼ ห้ามใช้ page-break-after:avoid กับ h2/h3: Chromium ตรึงหัวข้อไว้ท้ายหน้า
     แล้วปล่อยให้ตัวหัวข้อเองล้นออกนอกกระดาษ 22pt แทนที่จะย้ายทั้งหัวข้อไปหน้าใหม่
     (เจอพร้อมกัน 3 เล่ม ค่าล้นเท่ากันเป๊ะ = ไม่ใช่ความบังเอิญ)
     ห้ามผ่ากลางหัวข้อได้ แต่ต้องปล่อยให้มันขึ้นหน้าใหม่ได้ */
  /* ‼ ghost glyph: หัวข้อย้ายไปหน้าถัดไปแล้ว แต่ยอดสระ/วรรณยุกต์ยังค้างพิมพ์ท้ายหน้าเดิม
     contain:paint บังคับให้วาดได้เฉพาะในกล่องตัวเอง (เจอในเล่ม Pentester และ AEO เหนือดวง) */
  h2,h3{break-inside:avoid;page-break-inside:avoid;contain:paint;}
  h1{break-after:avoid;page-break-after:avoid;}
  /* ‼ Chromium ไม่ทำตาม orphans/widows ให้ครบ ต้องห้ามแบ่งกลางย่อหน้าตรง ๆ
     ใช้ได้เพราะย่อหน้าหนังสือสั้น: ถ้าเล่มไหนย่อหน้ายาวมาก ให้วัดก่อนตัดสิน */
  p,li{orphans:2;widows:2;break-inside:avoid;page-break-inside:avoid;}
  /* ‼ ห้ามใส่ break-inside:avoid ให้ pre/table: ถ้าบล็อกไหนสูงเกินหนึ่งหน้า Chromium
     จะปล่อยให้ล้นออกนอกเขตพิมพ์แทนที่จะแบ่ง (เจอในหนังสือเทคนิคที่มีโค้ดยาว ๆ)
     สองอย่างนี้ต้องแบ่งข้ามหน้าได้ ส่วนที่เหลือสั้นพอจะห้ามแบ่งได้ปลอดภัย */
  pre,table{break-inside:auto;page-break-inside:auto;}
  table.short{break-inside:avoid;page-break-inside:avoid;}
  /* ‼ ตารางที่เซลล์มีข้อความยาวจะกว้างเกินหน้ากระดาษ แล้ว Chromium จะ "ย่อทั้งเอกสาร"
     ให้พอดีหน้า (shrink-to-fit): อาการคือตัวอักษรทั้งเล่มเล็กลงพร้อมกันทุกขนาด
     (เจอเล่มที่ 13pt กลายเป็น 8.1pt ทั้งเล่ม เหลือ 24 หน้าจาก 63) ต้องบังคับความกว้าง */
  table{table-layout:fixed;width:100%;}
  th,td{word-break:break-word;overflow-wrap:anywhere;}
  /* Kosin 03/10/2569 URL ยาวในรายการอ้างอิงไม่มีจุดตัดบรรทัด ล้นเขตพิมพ์แล้ว Chromium ย่อทั้งเล่ม (เล่ม Unity 13.5pt เหลือ 12.2pt หน้าหาย 18 หน้า) */
  li,p,figcaption{overflow-wrap:anywhere;}
  blockquote,.chapimg,.sponsorblock{break-inside:avoid;page-break-inside:avoid;}
  .midimg{break-inside:avoid;page-break-inside:avoid;max-height:150mm;object-fit:cover;}
  /* หัวข้อ h2/h3 ถูกห่อรวมกับย่อหน้าแรกใน .keep (ดู pandocFragment) กันหัวข้อค้างท้ายหน้าเปล่า ๆ (Gotcha 52) */
  .keep{break-inside:avoid;page-break-inside:avoid;}
  /* สารบัญ 18 บทขึ้นไปล้นไปหน้าใหม่แค่บรรทัดเดียว เกิดหน้าเกือบว่าง (Gotcha 53) */
  .toc{padding-top:6mm;}.toc h2{margin-bottom:.3em;}.toc li{padding:4px 0;}
  /* ภาพประกอบชนขอบกระดาษเหมือนหน้าปก: ดันออกไปเท่ากับ margin พอดี
     หน้ากระดาษจะดู "เต็ม" แทนที่จะเป็นภาพลอยอยู่ในกรอบขาว */
  .chapimg{margin-left:-${SIDE_MM}mm;margin-right:-${SIDE_MM}mm;width:calc(100% + ${SIDE_MM * 2}mm);
    max-width:none;border-radius:0;box-shadow:none;
    /* ‼ ภาพแนวตั้งสูงเกินพื้นที่ใต้ชื่อบท Chromium จะดันป้ายบท ชื่อบท และภาพไปคนละหน้า
       เกิดหน้าเกือบว่างสองหน้าต่อบท (เจอในเล่ม AEO เหนือดวง บท 1-2 ภาพ 1122x1402)
       ล็อกความสูงแล้วครอปกลางภาพแทน 225mm = ที่ว่างใต้ชื่อบทบน A4 margin 13mm */
    max-height:225mm;object-fit:cover;object-position:center;}
  /* Kosin 04/10/2569 ภาพเปิดบทสูง 225mm ไม่พอดีกับที่ว่างใต้ชื่อบท + คำโปรย (v4) ทั้งภาพถูกดันไปหน้าถัดไป
     หน้าเปิดบทเหลือแค่ชื่อบท (เต็ม 15%) เจอ 6-8 บทต่อเล่มในเล่มที่ภาพเป็นแนวตั้งหรือจัตุรัส
     ล็อกไว้ 185mm และย่อทั้งภาพ (contain) ไม่ครอป: ครอปกลางภาพเคยตัดหัวตัวละครกับตัวหนังสือบนภาพ
     ภาพจัตุรัสจะกว้างเท่าคอลัมน์เนื้อความพอดี ชื่อบท คำโปรย ภาพ และคำบรรยายอยู่หน้าเดียวกัน */
  .chapimg{max-height:185mm;object-fit:contain;}
  .midimg{max-height:82mm;width:auto;max-width:100%;margin:0 auto;object-fit:contain;}
  tr{break-inside:avoid;page-break-inside:avoid;}
  /* หัวข้อที่ตามด้วยโค้ด ตาราง หรือลิสต์ ไม่ได้ถูกห่อใน .keep (ห่อเฉพาะหัวข้อ+ย่อหน้า) จึงค้างท้ายหน้าเดี่ยว ๆ ได้
     และเคยล้นเขตพิมพ์ 1pt (เล่มประกัน หน้า 72) จองที่ใต้หัวข้อไว้ 28mm ด้วย padding แล้วดึงกลับด้วย margin ลบ
     ถ้าท้ายหน้าเหลือไม่ถึง 28mm หัวข้อจะขึ้นหน้าใหม่ไปพร้อมเนื้อหาที่ตามมา */
  .wrap > h2,.wrap > h3{padding-bottom:28mm;margin-bottom:-28mm;}
  /* ‼ ยกเว้นหัวข้อ "สารบัญ": กติกาข้างบนทำให้สารบัญ 19-20 บทล้นไปหน้าใหม่บรรทัดเดียว (เล่ม ComfyUI กับ Kiro) */
  .toc h2,.toc .wrap > h2{padding-bottom:0;margin-bottom:.3em;}
  /* หน้าพิเศษกินเต็มหน้ากระดาษ ไม่ใช่กล่องลอยกลางหน้า
     ‼ ต้องปลด max-width ของ .wrap ด้วย ไม่งั้นกล่องยังกว้างแค่ 640px กลางหน้าเหมือนเดิม */
  /* ‼ height:100% ใช้ไม่ได้ตอนพิมพ์ (ไม่มี parent ที่มีความสูง) ต้องระบุเป็น mm จริง
     A4 สูง 297mm − ขอบล่างอีกนิดกันล้นไปหน้าถัดไป */
  .sponsorpage{margin:-${SIDE_MM}mm -${SIDE_MM}mm -${SIDE_MM + 1}mm;
    padding:${SIDE_MM + 4}mm ${SIDE_MM}mm;
    width:calc(100% + ${SIDE_MM * 2}mm);min-height:292mm;
    display:flex;flex-direction:column;justify-content:center;}
  .sponsorpage .wrap{max-width:none;width:100%;padding:0;}
  .sponsorblock{padding:10mm 0;margin-bottom:4mm;}
  .sponsorblock:last-child{margin-bottom:0;}
  .sponsorblock h2{font-size:20pt;}
  .sponsorblock p{font-size:12.5pt;}
  hr{break-inside:avoid;page-break-inside:avoid;break-after:avoid;page-break-after:avoid;}
  .bookbar{display:none;}   /* PDF ใช้ header จริงในขอบกระดาษแทน */
  /* ‼ เครดิตปิดเล่มมี margin 3em + padding ถ้าบทสุดท้ายจบชิดท้ายหน้า มันจะล้นไปเป็น
     หน้าเกือบว่างหน้าสุดท้าย (เล่ม legal และ capcut รอบ 15 ก.ย. 2569) ใน PDF มีเครดิตที่
     header/footer ทุกหน้าอยู่แล้ว จึงบีบระยะให้ติดท้ายเนื้อหา */
  .bookfoot{margin-top:.6em;padding:10px 0 0;break-inside:avoid;break-before:avoid;page-break-before:avoid;}
  a{color:var(--ink);}
  /* Kosin 30/09/2569 รีวิว layout: สารบัญให้จบในหน้าเดียว + เว้นที่เลขหน้า, ผู้สนับสนุนไปท้ายเล่ม, ซ่อนป้ายท้ายเล่มที่ค้างหน้าเปล่า */
  .toc{padding-top:0;} .toc h2{margin-bottom:.3em;} .toc li{padding:5px 34px 5px 0;line-height:1.55;}
  .sponsorpage{page-break-before:always;page-break-after:auto;}
  .bookfoot{display:none;}
  pre{-webkit-box-decoration-break:clone;box-decoration-break:clone;}
}
@media (prefers-color-scheme:dark){
  :root{--ink:#e8e8e8;--muted:#b5b5b5;--accent:#e8e8e8;--accent2:#e8e8e8;--bg:#141414;--soft:#141414;--line:#5a5a5a;--code:#141414;}
  body{background:var(--bg);}
}
`;

// Kosin 01/10/2569 กันคำถูกตัดกลางคำ: ผูก ๆ กับคำหน้า และผูกพยัญชนะการันต์กับตัวหน้า (เช่น บุชเชอ|ร์ เอเจน|ต์) ข้ามบล็อก pre
const thaiNoBreak = (h) => h.split(/(<pre[\s\S]*?<\/pre>)/).map((blk) => (blk.startsWith('<pre') ? blk
  : blk.split(/(<[^>]+>)/).map((t) => (t.charAt(0) === '<' ? t
    : t.split(' ๆ').join(String.fromCharCode(160) + 'ๆ')
      .replace(/([ก-ำ][ัิ-ฺ็-๎]*)([ก-ฮ]์)/g, '<span class="nb">$1$2</span>'))).join(''))).join('');

// Kosin 03/10/2569 มาตรฐาน v4: เตรียม markdown ก่อนส่ง pandoc (ใช้ทั้ง HTML/PDF และ EPUB) ข้ามบล็อกโค้ด
//   ตัด emoji และสัญลักษณ์ ❌ ✅ (ป้าย "พลาดบ่อย:" "ทำแบบนี้:" เป็นตัวหนาแทน) · ใส่เลข "ตารางที่ N.k" หน้า caption (บรรทัด Table: ...)
//   เติมหัว "อ่านจบบทนี้ คุณจะ" ในกล่อง ::: outcomes
const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2705}\u{274C}\u{274E}\u{2B50}\u{26A0}\u{2757}\u{2755}\u{2728}\u{2B55}\u{FE0F}]/gu;
const prepMd = (md, n) => {
  let k = 0;
  // ❌ ✅: ป้ายที่มีชื่ออยู่แล้ว (พลาดบ่อย/ทำแบบนี้) ตัดสัญลักษณ์ทิ้ง · ต้นบรรทัดที่ไม่มีป้าย เป็นคำ "ไม่ควร/ควร" · ที่เหลือ (ในตาราง กลางประโยค) เป็น ✗ ✓ ตัวพิมพ์ธรรมดา
  const NO = '\u{274C}', YES = '\u{2705}', LBL = '(?=\\**(?:พลาดบ่อย|ทำแบบนี้))';
  const marks = (t, bold) => t
    .replace(new RegExp('[' + NO + YES + ']\\u{FE0F}?[ \\t]*' + LBL, 'gu'), '')
    .replace(new RegExp('^(\\s*(?:[-*]|\\d+\\.)?[ \\t]*)' + NO + '\\u{FE0F}?[ \\t]*$', 'gmu'), '$1' + bold + 'ไม่ควร' + bold)
    .replace(new RegExp('^(\\s*(?:[-*]|\\d+\\.)?[ \\t]*)' + YES + '\\u{FE0F}?[ \\t]*$', 'gmu'), '$1' + bold + 'ควร' + bold)
    .replace(new RegExp('^(\\s*(?:[-*]|\\d+\\.)?[ \\t]*)' + NO + '\\u{FE0F}?[ \\t]*(?=\\S)', 'gmu'), '$1' + bold + 'ไม่ควร:' + bold + ' ')
    .replace(new RegExp('^(\\s*(?:[-*]|\\d+\\.)?[ \\t]*)' + YES + '\\u{FE0F}?[ \\t]*(?=\\S)', 'gmu'), '$1' + bold + 'ควร:' + bold + ' ')
    .replace(new RegExp(NO + '\\u{FE0F}?', 'gu'), '\u{2717}').replace(new RegExp(YES + '\\u{FE0F}?', 'gu'), '\u{2713}')
    .replace(EMOJI_RE, '');
  return md.split(/(^```[\s\S]*?^```[^\n]*$)/m).map((blk) => (blk.startsWith('```') ? marks(blk, '')
    : marks(blk.replace(/^[\u{2705}\u{274C}]\u{FE0F}?\s*([^:\n]{1,30}):/gmu, '**$1:**')
      .replace(/^(#+ .*)$/gm, (h) => h.replace(/[\u{2705}\u{274C}]\u{FE0F}?[ \t]*/gu, '')), '**')
      .replace(/^Table:\s*(.+)$/gm, (_, c) => 'Table: **ตารางที่ ' + n + '.' + (++k) + '** ' + c)
      .replace(/^::: *outcomes *$/m, '::: outcomes\n**อ่านจบบทนี้ คุณจะ**\n'))).join('');
};
// อักษรตัวแรกของบทขนาดใหญ่: สระหน้า (เ แ โ ใ ไ) ต้องไปพร้อมพยัญชนะตัวถัดไป และห้ามแยกสระบนล่างออกจากพยัญชนะ
const GSEG = new Intl.Segmenter('th', { granularity: 'grapheme' });
const dropCap = (body) => {
  return body;   // Kosin 04/10/2569 ยกเลิกอักษรตัวแรกขนาดใหญ่ทุกเล่ม (ทำให้บรรทัดต้นบทเพี้ยน) คงโค้ดเดิมไว้ข้างล่างเผื่ออ้างอิง
  const from = /^\s*<blockquote/.test(body) ? body.indexOf('</blockquote>') : 0;   // ข้ามคำโปรยเปิดบท
  const at = body.indexOf('<p>', from);
  if (at < 0 || body.charAt(at + 3) === '<') return body;
  const end = body.indexOf('<', at + 3); const txt = body.slice(at + 3, end);
  const g = [...GSEG.segment(txt)].map((x) => x.segment);
  if (!g.length || !/^[ก-ฮเ-ไ]/.test(g[0])) return body;
  let k = /^[เ-ไ]$/.test(g[0]) ? 2 : 1;
  if (/^[ะาำ]$/.test(g[k] || '')) k += 1;   // สระหลัง (ะ า ำ) ไปกับตัวใหญ่ด้วย ไม่งั้นบรรทัดแรกขึ้นต้นด้วยสระ
  const cap = g.slice(0, k).join('');
  return body.slice(0, at) + '<p class="dc"><span class="dropcap">' + cap + '</span>' + txt.slice(cap.length) + body.slice(end);
};
const CAPS = existsSync(path.join(DIR, 'captions.json')) ? JSON.parse(readFileSync(path.join(DIR, 'captions.json'), 'utf-8')) : {};

async function pandocFragment(mdPath, chapNo) {
  // แผนภาพ: แทนบล็อก ```diagram ด้วยย่อหน้า placeholder ก่อนส่ง pandoc แล้วค่อยสลับเป็น HTML/SVG
  // (ส่ง HTML ดิบให้ pandoc ตรง ๆ ไม่ได้ บรรทัดที่เยื้องกลายเป็น code block)
  let src = mdPath; const figs = [];
  {
    let pre = prepMd(await readFile(mdPath, 'utf-8'), chapNo);
    if (DG) pre = DG.replaceDiagramBlocks(pre, (json) => { figs.push(DG.renderDiagram(json)); return '\nDGMPH' + (figs.length - 1) + 'X\n'; });
    src = mdPath.replace(/\.md$/, '.tmp.md');
    await writeFile(src, pre, 'utf-8');
  }
  const { stdout } = await pexec('pandoc', [src, '-f', 'markdown-tex_math_dollars-yaml_metadata_block',
    '-t', 'html5', '--no-highlight', '--wrap=none'], { maxBuffer: 1 << 26 });
  if (src !== mdPath) await rm(src, { force: true });
  // ห่อหัวข้อ h2/h3 กับย่อหน้าแรกที่ตามมา (Gotcha 52) ใช้ page-break-after:avoid กับหัวข้อตรง ๆ ไม่ได้ (ดู @media print)
  // Kosin 01/10/2569 ภาพที่อ้างจาก raw เป็น images/... ฝังเป็น data URI (HTML อยู่ใน dist/ พาธสัมพัทธ์จะหาไฟล์ไม่เจอ)
  const inlineImg = (h) => h.replace(/src="(images\/[^"]+)"/g, (m, rel) => {
    const fp = path.join(DIR, rel); if (!existsSync(fp)) return m;
    return 'src="data:' + (/\.png$/i.test(rel) ? 'image/png' : 'image/jpeg') + ';base64,' + b64(fp) + '"';
  });
  const shortTable = (h) => h.replace(/<table([^>]*)>([\s\S]*?)<\/table>/g, (m, at, inner) => ((inner.match(/<tr/g) || []).length <= 6 && inner.replace(/<[^>]+>/g, '').length < 500 ? '<table class="short"' + at + '>' + inner + '</table>' : m));
  return thaiNoBreak(shortTable(inlineImg(stdout))).replace(/<p>DGMPH(\d+)X<\/p>/g, (_, i) => figs[+i])
    // Kosin 04/10/2569 ห้ามให้ [\s\S]*? ข้ามปิดหัวข้อ ไม่งั้นหัวข้อที่ตามด้วยลิสต์/ตาราง/ภาพ จะถูกจับยาวไปถึงหัวข้อถัดไปที่มี <p> ตาม
    // กลายเป็นก้อนใหญ่ที่แบ่งหน้าไม่ได้ ทิ้งที่ว่างเกือบทั้งหน้า (เจอในคู่มือ POPCONT 12 หน้าจาก 246)
    .replace(/(<h[23][^>]*>(?:(?!<\/h[23]>)[\s\S])*<\/h[23]>)\s*(<p>(?:(?!<\/p>)[\s\S])*<\/p>)/g, '<div class="keep">$1$2</div>');
}

// ตำแหน่งหัวข้อ ## ที่อยู่กลางบท (ไว้แทรกภาพที่สอง chNN-b)
const midH2 = (body) => {
  const idx = [...body.matchAll(/<h2[ >]/g)].map((m) => m.index);
  return idx.length ? idx[Math.floor(idx.length / 2)] : -1;
};

// ใช้ .jpg ที่บีบแล้วก่อน (ไฟล์เล็กกว่า PNG ~10 เท่า) แล้วค่อย fallback เป็น .png
const pickImg = (id) => {
  for (const [ext, mime] of [['jpg', 'image/jpeg'], ['png', 'image/png']]) {
    const p = path.join(IMG, `${id}.${ext}`);
    if (existsSync(p)) return { p, mime };
  }
  return null;
};

const FIT = existsSync(path.join(DIR, 'fit.json')) ? JSON.parse(readFileSync(path.join(DIR, 'fit.json'), 'utf-8')) : {};
const figTag = (id, cls, label) => {
  const f = pickImg(id);
  if (!f) return '';
  const cap = CAPS[id] ? `<figcaption><b>${label}</b> ${thaiNoBreak(CAPS[id])}</figcaption>` : '';
  // Kosin 04/10/2569 fit.json {"ch03": 120} = ความสูงสูงสุดของภาพ (มม.) รายบท เขียนโดย scripts/page-fit-tune.py
  // ย่อภาพเปิดบทลงเมื่อหน้าสุดท้ายของบทเหลือไม่กี่บรรทัด เนื้อหาจะขยับขึ้นมาจบในหน้าก่อนหน้า
  const fit = FIT[id] ? ` style="max-height:${FIT[id]}mm;object-fit:contain;"` : '';
  return `<figure class="numfig"><img class="${cls}"${fit} src="data:${f.mime};base64,${b64(f.p)}" alt="">${cap}</figure>`;
};

// ── หน้าสปอนเซอร์ (บังคับทุกเล่ม อยู่ถัดจากปก) ────────────────────────────
// หนังสือแจกฟรี พื้นที่หน้านี้คือสิ่งที่ทำให้เล่มถัดไปเกิดได้: แก้ข้อความได้ แต่ห้ามตัดหน้านี้ทิ้ง
const SPONSOR_HTML = `
`;

async function main() {
  await mkdir(DIST, { recursive: true });

  const titles = [];
  const frags = [];
  for (const id of CHAPTERS) {
    const f = path.join(RAW, `${id}.md`);
    if (!existsSync(f)) { console.warn('SKIP (missing)', f); titles.push(id); frags.push(''); continue; }
    const md = await readFile(f, 'utf-8');
    const first = md.split('\n').find((l) => l.trim()) || id;
    titles.push(first.replace(/^#+\s*/, '').trim());
    frags.push(await pandocFragment(f, CHAPTERS.indexOf(id) + 1));
  }

  // อภิธานศัพท์ท้ายเล่ม (raw/glossary.md ถ้ามี) + ที่มาภาพ (IMG_CREDIT)
  const glossPath = path.join(RAW, 'glossary.md');
  const glossHtml = existsSync(glossPath) ? await pandocFragment(glossPath, 0) : '';
  // คำนำ (ทางเลือก): raw/preface.md (บรรทัดแรก = # ชื่อคำนำ) หรือ preface.html ที่รากโปรเจกต์ (HTML เขียนมือ) วางหลังสารบัญ ก่อนบทที่ 1
  const prefMd = path.join(RAW, 'preface.md'); const prefHtmlFile = path.join(DIR, 'preface.html');
  let prefaceHtml = '';
  if (existsSync(prefMd)) {
    const pf = await pandocFragment(prefMd, 0);
    const pt = (await readFile(prefMd, 'utf-8')).split(String.fromCharCode(10))[0].replace(/^#+\s*/, '').trim();
    prefaceHtml = `<section class="chapter preface" id="preface"><div class="wrap"><h1>${pt}</h1>${pf.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, '')}</div></section>`;
  } else if (existsSync(prefHtmlFile)) {
    prefaceHtml = thaiNoBreak(await readFile(prefHtmlFile, 'utf-8'));
  }
  // สารบัญแบ่งองก์/ภาค (ทางเลือก): acts.json ที่รากโปรเจกต์ {"1": "องก์หนึ่ง ...", "6": "องก์สอง ..."} คีย์ = เลขบทแรกขององก์
  const ACTS = existsSync(path.join(DIR, 'acts.json')) ? JSON.parse(readFileSync(path.join(DIR, 'acts.json'), 'utf-8')) : {};
  const toc = titles.map((t, i) => (ACTS[i + 1] ? `<li class="act">${ACTS[i + 1]}</li>\n` : '') + `<li><a href="#ch${i + 1}">${t}</a></li>`).join('\n')
    + (glossHtml ? '\n<li class="nonum"><a href="#glossary">อภิธานศัพท์</a></li>' : '');

  const chaptersHtml = frags.map((frag, i) => {
    let body = frag.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, '');
    const take = (cls) => {
      const m = body.match(new RegExp('<div class="' + cls + '">[\\s\\S]*?</div>'));
      if (!m) return '';
      body = body.replace(m[0], ''); return m[0];
    };
    const deck = take('deck'); const outcomes = take('outcomes');
    body = dropCap(body.replace(/^\s*<blockquote>/, '<blockquote class="epigraph">'));
    let mid = midH2(body); const mi = figTag(CHAPTERS[i] + '-b', 'midimg', `ภาพที่ ${i + 1}.2`);
    if (mid >= 18 && body.slice(mid - 18, mid) === '<div class="keep">') mid -= 18;   // วางภาพไว้นอกกล่อง keep ไม่งั้นภาพ+หัวข้อ+ย่อหน้าถูกผูกเป็นก้อนเดียว
    if (mid >= 0 && mi) body = body.slice(0, mid) + mi + body.slice(mid);
    return `<section class="chapter" id="ch${i + 1}"><div class="wrap">
      <span class="num">บทที่ ${i + 1}</span>
      <h1>${titles[i]}</h1>
      ${deck}
      ${figTag(CHAPTERS[i], 'chapimg', `ภาพที่ ${i + 1}.1`)}
      ${outcomes}
      ${body}
    </div></section>`;
  }).join('\n') + (glossHtml ? `
<section class="chapter glossary" id="glossary"><div class="wrap">
  ${glossHtml}
</div></section>` : '');
  // หัวกระดาษรายบท: stamp_headers.py อ่านไฟล์นี้แล้วประทับชื่อบทลงขอบบน (Chromium ใส่หัวกระดาษต่างกันรายบทไม่ได้)
  await writeFile(path.join(DIST, 'headers.json'), JSON.stringify({ title: TITLE,
    items: titles.map((t, i) => ({ dest: 'ch' + (i + 1), label: 'บทที่ ' + (i + 1) + ' ' + t }))
      .concat(glossHtml ? [{ dest: 'glossary', label: 'อภิธานศัพท์' }] : []) }), 'utf-8');

  const cf = pickImg('cover');
  const coverImg = cf ? `<img src="data:${cf.mime};base64,${b64(cf.p)}" alt="ปกหนังสือ">` : '';

  const html = `<!doctype html><html lang="th"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLE} : ${SUB1}</title><style>${CSS}${existsSync(path.join(DIR, 'extra.css')) ? readFileSync(path.join(DIR, 'extra.css'), 'utf-8') : ''}</style></head><body>
<div class="bookbar">${CREDIT}</div>
<section class="cover">${coverImg}</section>
${SPONSOR_HTML}
<section class="titlepage"><div class="wrap">
  <div class="kicker">E-BOOK · ${YEAR}</div>
  <h1>${TITLE}</h1>
  <div class="s1">${SUB1}</div>
  <div class="s2">${SUB2}</div>
  <div class="by">โดย ${AUTHOR}</div>
</div></section>
<nav class="toc"><div class="wrap"><h2>สารบัญ</h2><ol>${toc}</ol></div></nav>
${prefaceHtml}
${chaptersHtml}
<section class="sponsorpage"><div class="wrap">
  <div class="sponsorblock">
    <div class="eyebrow">เปิดรับสปอนเซอร์</div>
    <h2>สนับสนุนหนังสือเล่มนี้</h2>
    <p>หนังสือเล่มนี้แจกฟรีทั้งเล่ม ไม่มีค่าใช้จ่ายกับผู้อ่านแม้แต่บาทเดียว และเราตั้งใจให้เป็นแบบนี้ต่อไป
    หากธุรกิจของคุณอยากให้พื้นที่หน้านี้เป็นของแบรนด์คุณ ในเล่มถัดไปหรือฉบับปรับปรุง
    ทักมาคุยรายละเอียดกันได้เลย</p>
    <div class="contactrow">
      <div class="contactitem"><div class="label">LINE</div><div class="value">@821rtptg</div></div>
      <div class="contactitem"><div class="label">อีเมล</div><div class="value">kosin@growgenius.co.th</div></div>
    </div>
  </div>
  <div class="sponsorblock">
    <div class="eyebrow">ก่อนเริ่มอ่าน</div>
    <h2>แวะไปรู้จัก myweekend.fun</h2>
    <p>ถ้าใครอยากรู้ว่าเราเอาแนวคิดแบบเดียวกับที่เขียนอยู่ในเล่มนี้ไปใช้งานจริงยังไง
    แวะไปดูกันได้ที่ myweekend.fun พื้นที่ที่เราตั้งใจทำขึ้นสำหรับคนที่อยากใช้เวลาว่างให้มีความหมายมากขึ้น</p>
    <div class="site">myweekend.fun</div>
  </div>
</div></section>
<footer class="bookfoot"><div class="wrap">${TITLE}<br><span>${CREDIT}</span></div></footer>
<script data-runt="v2">
/* Kosin 01/10/2569 กันบรรทัดสุดท้ายของย่อหน้าเหลือคำเดียว: ผูกท้ายย่อหน้าไว้ด้วยกัน (ตัดคำไทยด้วย Intl.Segmenter) */
(function(){
  if (!window.Intl || !Intl.Segmenter) return;
  var seg = new Intl.Segmenter('th', {granularity: 'word'});
  var MIN = 18, MAX = 44;
  function bare(t){ return t.split(' ').join('').length; }
  document.querySelectorAll('.chapter p, .chapter li').forEach(function(el){
    if (el.closest('pre,table,.toc,.titlepage,.sponsorpage') || el.querySelector('img,pre,p,ul,ol,br')) return;
    if (bare(el.textContent) < 60) return;
    var host = el;
    while (host.childNodes.length === 1 && host.firstChild.nodeType === 1) host = host.firstChild;
    var kids = host.childNodes, i = kids.length - 1, acc = 0, take = [];
    while (i >= 0 && acc < MIN) {
      var n = kids[i];
      if (n.nodeType === 3) {
        var txt = n.nodeValue, parts = Array.from(seg.segment(txt)), j = parts.length;
        while (j > 0 && acc < MIN) { j--; acc += bare(parts[j].segment); }
        var cut = parts.length ? parts[j].index : 0;
        if (cut > 0) { take.unshift(n.splitText(cut)); break; }
        take.unshift(n);
      } else if (n.nodeType === 1) {
        var L = bare(n.textContent);
        if (L > 30) return;
        acc += L; take.unshift(n);
      }
      i--;
    }
    if (acc < MIN || acc > MAX || !take.length) return;
    var tail = document.createElement('span');
    tail.style.whiteSpace = 'nowrap';
    host.insertBefore(tail, take[0]);
    take.forEach(function(n){ tail.appendChild(n); });
  });
})();
</script>
</body></html>`;

  const htmlOut = path.join(DIST, `${SLUG}.html`);
  await writeFile(htmlOut, html, 'utf-8');
  console.log('WROTE', htmlOut);

  const fileUrl = 'file:///' + htmlOut.replace(/\\/g, '/');
  const pdfOut = path.join(DIST, `${SLUG}.pdf`);
  try {
    await pexec('node', ['D:/Project/chatgpt-bridge/print_pdf.mjs', fileUrl, pdfOut,
      ' ', CREDIT, String(SIDE_MM), 'book'], { maxBuffer: 1 << 26 });
    console.log('WROTE', pdfOut);
  } catch (e) { console.error('PDF failed:', e.message); }

  const meta = `---\ntitle: "${TITLE}"\nsubtitle: "${SUB1}"\nauthor: "${AUTHOR}"\nlang: th\n---\n\n`;
  // ‼ raw/chNN.md ไม่มีภาพ (ตัว build แทรกให้เองใน HTML/PDF) ถ้าส่ง md ดิบให้ pandoc
  //   EPUB จะได้แค่ปก ไม่มีภาพเปิดบทเลย จึงต้องแทรก ![](images/chNN.jpg) ต่อจากบรรทัดชื่อบท
  const parts = [];
  if (existsSync(path.join(RAW, 'preface.md'))) parts.push(await readFile(path.join(RAW, 'preface.md'), 'utf-8'));
  const pngJobs = [];   // แผนภาพที่ต้องเรนเดอร์เป็น PNG ให้ EPUB (แคชใน diagrams/ ตามแฮชของ JSON)
  for (const id of CHAPTERS) {
    const f = path.join(RAW, `${id}.md`);
    if (!existsSync(f)) continue;
    const chapNo = CHAPTERS.indexOf(id) + 1;
    let md = prepMd(await readFile(f, 'utf-8'), chapNo);
    if (DG) md = DG.replaceDiagramBlocks(md, (json, k) => {
      // ‼ แคชตามแฮช JSON: แก้ diagrams.mjs แล้วต้อง rm diagrams/*.png เอง ไม่งั้น EPUB ใช้ภาพรุ่นเก่า (Gotcha 51)
      const h = createHash('sha1').update(json).digest('hex').slice(0, 10);
      const out = path.join(DIR, 'diagrams', `${id}-${k + 1}-${h}.png`);
      if (!existsSync(out)) pngJobs.push({ json, out });
      let d = {}; try { d = JSON.parse(json); } catch {}
      return '\n![' + (d.caption || d.title || '').replace(/[\[\]]/g, '') + '](diagrams/' + path.basename(out) + ')\n';
    });
    const mb = pickImg(id + '-b');
    if (mb) {
      const lines = md.split('\n');
      // ข้าม `## ` ที่อยู่ในรั้วโค้ด (เช่นตัวอย่าง CLAUDE.md ในบทที่ 4) ไม่งั้นภาพกลางบทไปตกในบล็อกโค้ด
      let fence = false;
      const hs = lines.map((l, j) => { if (/^```/.test(l)) fence = !fence; return (!fence && /^## /.test(l)) ? j : -1; }).filter((j) => j >= 0);
      if (hs.length) {
        const at = hs[Math.floor(hs.length / 2)];
        lines.splice(at, 0, '![' + (CAPS[id + '-b'] ? 'ภาพที่ ' + chapNo + '.2 ' + CAPS[id + '-b'] : '') + '](' + path.relative(DIR, mb.p).split(path.sep).join('/') + ')', '');
      }
      md = lines.join('\n');
    }
    const im = pickImg(id);
    if (im) {
      const rel = path.relative(DIR, im.p).split(path.sep).join('/');
      const nl = md.indexOf(String.fromCharCode(10));
      const tag = String.fromCharCode(10) + '![' + (CAPS[id] ? 'ภาพที่ ' + chapNo + '.1 ' + CAPS[id] : '') + '](' + rel + ')' + String.fromCharCode(10) + String.fromCharCode(10);
      const oc = md.indexOf('::: outcomes');   // ภาพเปิดบทอยู่หลังหัวรอง ก่อนกล่องเป้าหมายบท
      md = oc >= 0 ? md.slice(0, oc) + tag.slice(1) + md.slice(oc) : (nl < 0 ? md : md.slice(0, nl + 1) + tag + md.slice(nl + 1));
    }
    parts.push(md);
  }
  if (pngJobs.length) {
    await mkdir(path.join(DIR, 'diagrams'), { recursive: true });
    const jf = path.join(DIR, 'diagram-jobs.json');
    await writeFile(jf, JSON.stringify(pngJobs), 'utf-8');
    await pexec('node', [path.join(DIR, 'render-diagrams.mjs'), jf], { cwd: DIR, maxBuffer: 1 << 26 });
    console.log('RENDERED', pngJobs.length, 'diagram PNG for EPUB');
  }
  if (existsSync(glossPath)) parts.push(await readFile(glossPath, 'utf-8'));
  const bookMdPath = path.join(DIR, process.env.EBOOK_BOOKMD || 'book.md');
  await writeFile(bookMdPath, meta + parts.join('\n\n'), 'utf-8');
  const epubOut = path.join(DIST, `${SLUG}.epub`);
  // --epub-embed-font แค่ใส่ไฟล์ฟอนต์ลงในเล่ม ถ้าไม่มี @font-face เรียก เครื่องอ่านจะใช้ฟอนต์ของตัวเองแทน
  // (ตามคู่มือ pandoc) pandoc วางฟอนต์ที่ EPUB/fonts/ และ CSS ที่ EPUB/styles/ จึงอ้างเป็น ../fonts/
  const epubCss = path.join(DIR, process.env.EBOOK_EPUBCSS || 'epub.css');
  await writeFile(epubCss, [
    `@font-face{font-family:'Sarabun';font-style:normal;font-weight:normal;src:url("../fonts/Sarabun-Regular.ttf");}`,
    `@font-face{font-family:'Sarabun';font-style:normal;font-weight:bold;src:url("../fonts/Sarabun-Bold.ttf");}`,
    `@font-face{font-family:'Kanit';font-style:normal;font-weight:normal;src:url("../fonts/Kanit-Medium.ttf");}`,
    `@font-face{font-family:'Kanit';font-style:normal;font-weight:bold;src:url("../fonts/Kanit-SemiBold.ttf");}`,
    `body{font-family:'Sarabun','Leelawadee UI',Tahoma,sans-serif;line-height:1.8;}`,
    `h1,h2,h3{font-family:'Kanit','Leelawadee UI',Tahoma,sans-serif;line-height:1.35;}`,
    `code,pre{font-family:Consolas,'Sarabun','Leelawadee UI',Tahoma,monospace;}`,
    `.deck{font-family:'Kanit',sans-serif;color:#444;}`,
    `.outcomes{border-top:1px solid #222;border-bottom:1px solid #222;padding:.5em 0;margin:1em 0;}`,
    `caption{text-align:left;font-weight:bold;padding-bottom:.3em;}`,
    `dt{font-weight:bold;margin-top:.6em;}dd{margin-left:1.2em;}`,
    `pre{white-space:pre-wrap;font-size:.85em;}`,
    `blockquote{margin:1em 0;padding:.4em 0;border-top:1px solid #222;border-bottom:1px solid #222;}`,
    `table{border-collapse:collapse;border-top:1px solid #222;border-bottom:1px solid #222;}th,td{border-bottom:1px solid #aaa;padding:4px 8px 4px 0;text-align:left;}`,
    `figure{margin:1em 0;text-align:center;}figure img{max-width:100%;}figcaption{font-size:.85em;color:#666;}`,
    `.shoplogo{width:45%;max-width:260px;}`,
  ].join(String.fromCharCode(10)), 'utf-8');
  const epubArgs = [bookMdPath, '-o', epubOut, '--toc', '--toc-depth=2', '--css', epubCss,
    '--metadata', `title=${TITLE}`, '--metadata', `author=${AUTHOR}`, '--metadata', 'lang=th',
    '--epub-embed-font=fonts/Sarabun-Regular.ttf', '--epub-embed-font=fonts/Sarabun-Bold.ttf',
    '--epub-embed-font=fonts/Kanit-Medium.ttf', '--epub-embed-font=fonts/Kanit-SemiBold.ttf'];
  const epubCover = pickImg('cover');   // .jpg ที่ใส่ชื่อเรื่องแล้วมาก่อน .png ดิบ
  if (epubCover) epubArgs.push(`--epub-cover-image=${epubCover.p}`);
  try {
    await pexec('pandoc', epubArgs, { cwd: DIR, maxBuffer: 1 << 26 });
    console.log('WROTE', epubOut);
  } catch (e) { console.error('EPUB failed:', e.message); }

  console.log('DONE');
}
main().catch((e) => { console.error('FATAL', e); process.exit(1); });
