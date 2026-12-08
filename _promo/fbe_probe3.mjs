// ปิดแท็บแก้ไขโพสต์ที่ค้าง (ไม่บันทึก) แล้วเปิดหน้าต่างแก้ไขใหม่ในแท็บเดียว สำรวจปุ่มเพิ่มรูป แล้วปิดแท็บโดยไม่บันทึก
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const out = { closed: 0 };
for (const p of ctx.pages()) if (p.url().includes('/post/edit/') || p.url().includes('pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl')) { await p.close({ runBeforeUnload: false }); out.closed++; }
const page = await ctx.newPage();
try {
  await page.goto('https://www.facebook.com/Kosinbindai/posts/pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl', { waitUntil: 'domcontentloaded' }); await wait(9000);
  await page.locator('[aria-label="การดำเนินการสำหรับโพสต์นี้โดย โกสินทร์ต้องบินได้"]').click(); await wait(2500);
  await page.getByRole('menuitem', { name: 'แก้ไขโพสต์' }).first().click(); await wait(6000);
  out.url = page.url().slice(0, 60);
  out.inputs = await page.evaluate(() => [...document.querySelectorAll('input[type=file]')].map(i => ({ accept: i.accept.slice(0, 40), multiple: i.multiple })));
  const add = page.locator('[aria-label="เพิ่มรายการอีก"]');
  out.addCount = await add.count();
  out.addTag = await add.first().evaluate(e => e.outerHTML.slice(0, 250));
  out.photoBtns = await page.evaluate(() => [...document.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label')).filter(s => /รูปภาพ|วิดีโอ|เพิ่ม/.test(s)));
  await add.first().click(); await wait(3000);
  out.afterInputs = await page.evaluate(() => [...document.querySelectorAll('input[type=file]')].map(i => ({ accept: i.accept.slice(0, 40), multiple: i.multiple })));
  out.menus = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem]')].map(x => x.innerText.trim().split('\n')[0]));
  await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/ep.png' });
} catch (e) { out.error = String(e.message || e).slice(0, 300); }
await page.close({ runBeforeUnload: false });
out.tabsLeft = ctx.pages().filter(p => p.url().includes('/post/edit/')).length;
console.log(JSON.stringify(out, null, 1));
await b.close();
