import { createRequire } from 'node:module';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = b.contexts()[0].pages().find(p => p.url().includes('pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl'));
console.log(JSON.stringify(await page.evaluate(() => ({
  boxes: [...document.querySelectorAll('[contenteditable=true]')].map(e => [e.getAttribute('aria-label'), e.innerText.trim().length]),
  dialogs: [...document.querySelectorAll('[role=dialog]')].map(d => d.innerText.trim().split('\n')[0]),
  editImgs: [...document.querySelectorAll('[aria-label="ลบรูปภาพออก"]')].length,
}))));
await page.screenshot({ path: 'D:/Project/rust101-ebook/_promo/e5.png' });
await b.close();
