// ล้างข้อความที่พิมพ์ค้างในช่องคอมเมนต์ (ไม่กด Enter)
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = b.contexts()[0].pages().find(p => p.url().includes('pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl'));
await page.bringToFront();
const out = {};
out.boxes = await page.evaluate(() => [...document.querySelectorAll('[contenteditable=true]')].map(e => ({ label: e.getAttribute('aria-label'), len: e.innerText.trim().length, inDialog: !!e.closest('[role=dialog]') })));
const box = page.locator('[contenteditable=true][aria-label^="แสดงความคิดเห็นในชื่อ"]').first();
if ((await box.innerText()).trim().length > 0) {
  await box.click(); await wait(300);
  await page.keyboard.press('Control+A'); await wait(200); await page.keyboard.press('Delete'); await wait(800);
}
out.after = (await box.innerText()).trim().length;
out.dialogs = await page.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map(d => d.innerText.trim().split('\n')[0]));
await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/e4.png' });
console.log(JSON.stringify(out, null, 1));
await b.close();
