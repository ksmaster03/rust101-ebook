// เรนเดอร์การ์ด k1 ใหม่จาก cards.html (ป้ายราคาเปลี่ยนเป็น "แจกฟรี") ด้วย Chromium ขนาด 1080x1080
import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
await p.goto('file:///D:/Project/rust101-ebook/_promo/cards.html', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.locator('#k1').screenshot({ path: 'D:/Project/rust101-ebook/_promo/cards/k1.png' });
console.log(await p.locator('#k1 .price').innerText());
await b.close();
