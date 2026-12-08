// fbp.mjs - โพสต์ลง "หน้าเพจ" (ไม่ใช่กลุ่ม) ผ่าน Chrome ของผู้ใช้ทาง CDP :9222 ดัดแปลงจาก fbgroup-article/fbg.mjs
//   node fbp.mjs compose --page Kosinbindai --as "โกสินทร์ต้องบินได้" --text fb_post.txt --images a.png,b.png   (หยุดก่อนโพสต์ เขียน compose.png)
//   node fbp.mjs post    --page Kosinbindai --as "โกสินทร์ต้องบินได้"
//   node fbp.mjs find    --page Kosinbindai --mark "<ข้อความบรรทัดแรก>"                  (หา permalink ของโพสต์)
//   node fbp.mjs comment --url <permalink> --as "โกสินทร์ต้องบินได้" --text comment.txt    (พิมพ์แล้วหยุด เขียน comment.png)
//   node fbp.mjs send    --url <permalink> --mark "<ข้อความในคอมเมนต์>"                  (กด Enter ส่งคอมเมนต์ แล้วตรวจว่าขึ้น)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');

const [cmd, ...rest] = process.argv.slice(2);
const opt = {};
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = rest[i + 1];
const OUT = opt.out || process.cwd();
const shot = (p, name) => p.screenshot({ path: path.join(OUT, name) }).catch(() => {});
const wait = ms => new Promise(r => setTimeout(r, ms));
const pageUrl = p => `https://www.facebook.com/${p}`;

const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const out = { cmd };
const composer = page => page.locator('[role=dialog]').filter({ has: page.locator('[contenteditable=true]') }).first();
async function tab(match, url) {
  let page = ctx.pages().find(p => p.url().startsWith(match));
  if (!page) { page = await ctx.newPage(); await page.goto(url, { waitUntil: 'domcontentloaded' }); await wait(8000); }
  await page.bringToFront();
  return page;
}
async function typeLines(page, text) {
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]) await page.keyboard.insertText(lines[i]);
    if (i < lines.length - 1) await page.keyboard.press('Shift+Enter');
    await wait(40);
  }
}

try {
  if (cmd === 'compose') {
    const page = await tab(pageUrl(opt.page), pageUrl(opt.page));
    if (!(await composer(page).count())) {
      await page.getByRole('button', { name: 'คุณกำลังคิดอะไรอยู่' }).first().click(); await wait(4000);
    }
    const d = composer(page);
    const head = await d.innerText();
    if (!head.includes(opt.as)) throw new Error(`identity check failed: composer is not posting as "${opt.as}"`);
    const text = readFileSync(opt.text, 'utf8').replace(/\r/g, '').trim();
    await d.locator('[contenteditable=true]').first().click(); await wait(500);
    await typeLines(page, text);
    const files = opt.images.split(',').map(s => s.trim()).filter(Boolean);
    const [fc] = await Promise.all([
      page.waitForEvent('filechooser', { timeout: 15000 }),
      d.getByRole('button', { name: /รูปภาพ\/วิดีโอ/ }).first().click()
    ]);
    await fc.setFiles(files); await wait(6000 + 1500 * files.length);
    out.header = (await d.innerText()).split('\n').slice(0, 4);
    out.typedChars = (await d.locator('[contenteditable=true]').first().innerText()).length;
    out.images = await d.locator('img[src^="blob:"]').count();
    out.buttons = await d.evaluate(el => [...el.querySelectorAll('[role=button]')].map(x => (x.getAttribute('aria-label') || x.innerText || '').trim()).filter(s => /^(โพสต์|ถัดไป)$/.test(s)));
    await shot(page, 'compose.png');
  }

  else if (cmd === 'post') {
    const page = await tab(pageUrl(opt.page), pageUrl(opt.page));
    let d = composer(page);
    if (!(await d.innerText()).includes(opt.as)) throw new Error('identity check failed before posting');
    const next = d.getByRole('button', { name: 'ถัดไป', exact: true });
    if (await next.count()) { await next.first().click(); await wait(4000); out.clickedNext = true; }
    const dlg = page.locator('[role=dialog]').filter({ has: page.getByRole('button', { name: 'โพสต์', exact: true }) }).last();
    await dlg.getByRole('button', { name: 'โพสต์', exact: true }).last().click();
    let closed = false;
    for (let i = 0; i < 90 && !closed; i++) { await wait(2000); closed = !(await dlg.isVisible().catch(() => false)); }
    out.composerClosed = closed;
    await wait(5000); await shot(page, 'posted.png');
  }

  else if (cmd === 'find') {
    const page = await ctx.newPage();
    await page.goto(pageUrl(opt.page), { waitUntil: 'domcontentloaded' }); await wait(9000);
    out.links = await page.evaluate(MARK => {
      const res = new Set();
      for (const a of document.querySelectorAll('a[href*="/posts/"], a[href*="/permalink"], a[href*="story_fbid"], a[href*="/photo"]')) {
        let c = a; for (let i = 0; i < 16 && c; i++) { c = c.parentElement; if (c && c.innerText.includes(MARK)) { res.add(a.href.split('&__cft__')[0].split('?__cft__')[0]); break; } }
      }
      return [...res].slice(0, 8);
    }, opt.mark);
    await page.close();
  }

  else if (cmd === 'comment') {
    const page = await tab(opt.url.split('?')[0], opt.url);
    if (!(await page.evaluate(() => document.body.innerText)).includes(opt.check || '')) throw new Error('permalink does not contain --check text');
    const box = page.locator('[contenteditable=true][role=textbox]').filter({ hasNot: page.locator('[role=dialog] *') }).last();
    out.boxLabel = await box.getAttribute('aria-label');
    if (!(out.boxLabel || '').includes(opt.as)) throw new Error(`comment box is not as "${opt.as}": ${out.boxLabel}`);
    await box.click(); await wait(600);
    await typeLines(page, readFileSync(opt.text, 'utf8').replace(/\r/g, '').trim());
    await wait(2500); await shot(page, 'comment.png');
  }

  else if (cmd === 'send') {
    const page = await tab(opt.url.split('?')[0], opt.url);
    await page.keyboard.press('Enter'); await wait(7000);
    await page.reload({ waitUntil: 'domcontentloaded' }); await wait(9000);
    out.commentVisible = (await page.evaluate(() => document.body.innerText)).includes(opt.mark);
    await shot(page, 'sent.png');
  }
  else throw new Error('commands: compose | post | find | comment | send');
} catch (e) { out.error = String(e.message || e).slice(0, 300); }

console.log(JSON.stringify(out, null, 1));
await b.close();
