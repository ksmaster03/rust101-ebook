// อ่านอย่างเดียว: เปิดหน้าเพจใน Chrome ของผู้ใช้ (CDP) แล้วดูปุ่มสร้างโพสต์ + ชื่อที่ใช้งานอยู่
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const wait = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const page = await ctx.newPage();
await page.goto('https://www.facebook.com/Kosinbindai', { waitUntil: 'domcontentloaded' }); await wait(8000);
const out = {};
out.url = page.url();
out.buttons = await page.evaluate(() => [...document.querySelectorAll('[role=button]')]
  .map(x => (x.getAttribute('aria-label') || x.innerText || '').trim().replace(/\s+/g, ' '))
  .filter(s => /คิดอะไร|สร้างโพสต์|โพสต์|รูปภาพ|สลับ|เปลี่ยน/.test(s)).slice(0, 30));
await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/probe.png' });
console.log(JSON.stringify(out, null, 1));
await page.close();
await b.close();
