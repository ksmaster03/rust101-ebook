// fbedit.mjs - แก้โพสต์เพจที่โพสต์ไปแล้ว ทีละขั้น ผ่าน Chrome ของผู้ใช้ (CDP :9222) ถ่ายภาพทุกขั้นก่อนบันทึก
//   node fbedit.mjs open                       เปิดโพสต์ กด "..." ของโพสต์ แล้วกด "แก้ไขโพสต์" (หยุดดูหน้าต่าง)  -> e1.png
//   node fbedit.mjs text  fb_post_free.txt     ล้างข้อความในหน้าต่างแก้ไขแล้วพิมพ์ใหม่                       -> e2.png
//   node fbedit.mjs dump                       พิมพ์ปุ่ม/ป้ายในหน้าต่างแก้ไข                                    -> e3.png
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const URL = 'https://www.facebook.com/Kosinbindai/posts/pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl';
const OUT = 'D:/Project/rust101-ebook/_promo/';
const wait = ms => new Promise(r => setTimeout(r, ms));
const [cmd, arg] = process.argv.slice(2);
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const out = { cmd };
const labels = el => [...el.querySelectorAll('[role=button],[role=menuitem],[aria-label]')]
  .map(x => (x.getAttribute('aria-label') || x.innerText || '').trim().replace(/\s+/g, ' ')).filter(s => s && s.length < 60);
try {
  let page = ctx.pages().find(p => p.url().includes('pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl'));
  if (!page) { page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(9000); }
  await page.bringToFront();
  if (cmd === 'open') {
    // ปุ่ม "..." ของโพสต์ (ไม่ใช่ของคอมเมนต์) อยู่ก่อนข้อความโพสต์
    const more = page.locator('[aria-label="การดำเนินการสำหรับโพสต์นี้โดย โกสินทร์ต้องบินได้"]').first();
    out.moreCount = await page.locator('[aria-label="การดำเนินการสำหรับโพสต์นี้โดย โกสินทร์ต้องบินได้"]').count();
    await more.click(); await wait(2500);
    out.menu = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem]')].map(x => x.innerText.trim().split('\n')[0]));
    const edit = page.getByRole('menuitem', { name: /แก้ไขโพสต์|Edit post/ }).first();
    if (await edit.count()) { await edit.click(); await wait(5000); out.clickedEdit = true; }
    const d = page.locator('[role=dialog]').filter({ has: page.locator('[contenteditable=true]') }).last();
    out.dialog = await d.count();
    if (out.dialog) { out.head = (await d.innerText()).split('\n').slice(0, 6); out.labels = await d.evaluate(labels); out.imgs = await d.locator('img').count(); }
    await page.screenshot({ path: OUT + 'e1.png' });
  } else if (cmd === 'text') {
    // ‼ ช่องข้อความของหน้าต่างแก้ไขโพสต์เท่านั้น ห้ามไปโดนช่องคอมเมนต์ (เคยพิมพ์ลงช่องคอมเมนต์ 8 ธ.ค.)
    const box = page.locator('[contenteditable=true][aria-label^="คุณคิดอะไรอยู่"]');
    if ((await box.count()) !== 1) throw new Error('edit box not found: ' + (await box.count()));
    await box.click(); await wait(400);
    const focused = await page.evaluate(() => document.activeElement?.closest('[contenteditable=true]')?.getAttribute('aria-label') || '');
    if (!focused.startsWith('คุณคิดอะไรอยู่')) throw new Error('focus is not the edit box: ' + focused);
    await page.keyboard.press('Control+A'); await wait(300); await page.keyboard.press('Delete'); await wait(800);
    out.afterClear = (await box.innerText()).trim().length;
    const lines = readFileSync(OUT + arg, 'utf8').replace(/\r/g, '').trim().split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i]) await page.keyboard.insertText(lines[i]);
      if (i < lines.length - 1) await page.keyboard.press('Shift+Enter');
      await wait(40);
    }
    await wait(1500);
    const t = await box.innerText();
    out.typedChars = t.length; out.hasFree = t.includes('แจกฟรีทั้งเล่ม'); out.has300 = t.includes('300');
    out.firstLine = t.split('\n')[0]; out.lastLine = t.trim().split('\n').slice(-1)[0];
    await page.screenshot({ path: OUT + 'e2.png' });
  } else if (cmd === 'dump') {
    const d = page.locator('[role=dialog]').last();
    out.labels = await d.evaluate(labels); out.imgs = await d.locator('img').count();
    await page.screenshot({ path: OUT + 'e3.png' });
  }
} catch (e) { out.error = String(e.message || e).slice(0, 300); }
console.log(JSON.stringify(out, null, 1));
await b.close();
