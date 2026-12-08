// grp_comment.mjs - ใส่คอมเมนต์ลิงก์ดาวน์โหลดใต้โพสต์ Rust 101 ในกลุ่มที่โพสต์ขึ้นแล้ว (ในนามเพจ)
//   node grp_comment.mjs <groupId,...>     ถ่าย grp/c-<id>.png หลังส่ง + grid-<id>.png ไว้ดูว่าการ์ดไม่ตกขอบ
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const OUT = 'D:/Project/rust101-ebook/_promo/';
const MARK = 'Rust 101 (Not 67) หนังสือเล่มใหม่ของผม';
const AS = 'โกสินทร์ต้องบินได้';
const TEXT = readFileSync(OUT + 'comment_free.txt', 'utf8').replace(/\r/g, '').trim();
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const res = [];
for (const g of process.argv[2].split(',')) {
  const r = { g };
  const page = await ctx.newPage();
  try {
    await page.goto(`https://www.facebook.com/groups/${g}/my_posted_content`, { waitUntil: 'domcontentloaded' }); await wait(9000);
    await page.screenshot({ path: `${OUT}grp/grid-${g}.png` });
    const links = await page.evaluate(MARK => {
      const s = new Set();
      for (const a of document.querySelectorAll('a[href*="/posts/"], a[href*="/permalink/"]')) {
        let c = a; for (let i = 0; i < 18 && c; i++) { c = c.parentElement; if (c && c.innerText.includes(MARK)) { s.add(a.href.split('?')[0]); break; } }
      }
      return [...s];
    }, MARK);
    r.links = links;
    if (links.length !== 1) throw new Error('permalink count ' + links.length);
    await page.goto(links[0], { waitUntil: 'domcontentloaded' }); await wait(9000);
    const body = await page.evaluate(() => document.body.innerText);
    if (!body.includes(MARK)) throw new Error('permalink lacks post text');
    if (body.includes('myweekend.fun/ebooks/rust101')) { r.skipped = 'link comment already there'; res.push(r); await page.close(); continue; }
    const box = page.locator(`[contenteditable=true][role=textbox][aria-label^="แสดงความคิดเห็นในชื่อ ${AS}"]`).filter({ hasNot: page.locator('[role=dialog] *') });
    r.boxes = await box.count();
    const bx = (await box.count()) ? box.last() : page.locator(`[contenteditable=true][aria-label^="แสดงความคิดเห็นในชื่อ ${AS}"]`).last();
    r.label = await bx.getAttribute('aria-label');
    if (!(r.label || '').includes(AS)) throw new Error('comment box is not as page: ' + r.label);
    if ((await bx.innerText()).trim().length) throw new Error('comment box not empty');
    await bx.click(); await wait(500);
    const lines = TEXT.split('\n');
    for (let i = 0; i < lines.length; i++) { await page.keyboard.insertText(lines[i]); if (i < lines.length - 1) await page.keyboard.press('Shift+Enter'); await wait(60); }
    await wait(1500);
    const typed = (await bx.innerText()).trim().replace(/\s+/g, ' ');
    if (typed !== TEXT.replace(/\s+/g, ' ')) throw new Error('typed text mismatch: ' + typed.slice(0, 80));
    await page.keyboard.press('Enter'); await wait(7000);
    await page.reload({ waitUntil: 'domcontentloaded' }); await wait(9000);
    r.commentVisible = (await page.evaluate(() => document.body.innerText)).includes('ดาวน์โหลดฟรีได้ที่นี่ครับ');
    r.url = links[0];
    await page.screenshot({ path: `${OUT}grp/c-${g}.png` });
  } catch (e) { r.error = String(e.message || e).slice(0, 200); }
  res.push(r);
  await page.close();
}
console.log(JSON.stringify(res, null, 1));
await b.close();
