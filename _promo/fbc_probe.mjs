// อ่านอย่างเดียว + เปิดเมนูคอมเมนต์แล้วดูรายการ (กด Escape ปิด ไม่เลือกอะไร)
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
const ID = 'pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl';
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = b.contexts()[0].pages().find(p => p.url().includes(ID));
const out = {};
out.items = await page.evaluate(() => [...document.querySelectorAll('[aria-label="แก้ไข หรือ ลบนี้"]')].map(btn => {
  const art = btn.closest('[role=article]'); return { art: art ? art.getAttribute('aria-label') : null, text: art ? art.innerText.slice(0, 120) : null, visible: btn.getBoundingClientRect().width > 0 };
}));
const i = out.items.findIndex(x => x.visible && x.art && x.art.startsWith('ความคิดเห็นจาก โกสินทร์ต้องบินได้'));
out.idx = i;
if (i >= 0) {
  const btn = page.locator('[aria-label="แก้ไข หรือ ลบนี้"]').nth(i);
  await btn.scrollIntoViewIfNeeded(); await page.locator('[role=article]').filter({ hasText: 'ซื้อด้วย 300' }).first().hover(); await wait(800);
  await btn.click({ force: true }); await wait(2000);
  out.menu = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem],[role=menu] [role=button],[role=menu] span')].map(x => x.innerText.trim()).filter(Boolean).slice(0, 12));
  await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/cp.png' });
  await page.keyboard.press('Escape');
}
console.log(JSON.stringify(out, null, 1));
await b.close();
