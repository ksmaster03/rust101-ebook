// อ่านอย่างเดียว: เปิดหน้าต่างแก้ไขโพสต์ ดู input file และสิ่งที่ "เพิ่มรายการอีก" เปิด แล้วปิดโดยไม่บันทึก
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = b.contexts()[0].pages().find(p => p.url().includes('pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl'));
await page.bringToFront();
const out = {};
try {
  if (!(await page.locator('[contenteditable=true][aria-label^="คุณคิดอะไรอยู่"]').count())) {
    await page.locator('[aria-label="การดำเนินการสำหรับโพสต์นี้โดย โกสินทร์ต้องบินได้"]').click(); await wait(2500);
    await page.getByRole('menuitem', { name: 'แก้ไขโพสต์' }).first().click(); await wait(5000);
  }
  const dlg = page.locator('[role=dialog]').filter({ has: page.locator('[contenteditable=true][aria-label^="คุณคิดอะไรอยู่"]') });
  out.inputs = await page.evaluate(() => [...document.querySelectorAll('input[type=file]')].map(i => ({ accept: i.accept, multiple: i.multiple, inEdit: !!i.closest('[role=dialog]')?.querySelector('[aria-label^="คุณคิดอะไรอยู่"]') })));
  const add = dlg.locator('[aria-label="เพิ่มรายการอีก"]');
  out.addCount = await add.count();
  out.addTag = await add.first().evaluate(e => e.outerHTML.slice(0, 300));
  await add.first().click(); await wait(3000);
  out.afterClickInputs = await page.evaluate(() => [...document.querySelectorAll('input[type=file]')].length);
  out.menus = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem],[role=dialog] h2,[role=dialog] [role=heading]')].map(x => x.innerText.trim().split('\n')[0]).filter(Boolean).slice(0, 20));
  await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/ep.png' });
} catch (e) { out.error = String(e.message || e).slice(0, 300); }
console.log(JSON.stringify(out, null, 1));
await b.close();
