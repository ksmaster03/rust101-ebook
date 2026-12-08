// fbcomment_edit.mjs - แก้คอมเมนต์แรกของเพจ (ที่มีคำว่า "300 เครดิต") เป็นข้อความ comment_free.txt
//   ถ่าย ca.png แล้วรอ GO_SAVE (กด Enter บันทึก) หรือ NO_SAVE (Escape ยกเลิก) · บันทึกแล้ว reload ตรวจ ส่งผล cc.png
import { createRequire } from 'node:module';
import { readFileSync, existsSync, unlinkSync, writeFileSync } from 'node:fs';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const ID = 'pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl';
const OUT = 'D:/Project/rust101-ebook/_promo/';
const OLD = 'ซื้อด้วย 300 เครดิต';
const wait = ms => new Promise(r => setTimeout(r, ms));
const log = o => { console.log(JSON.stringify(o)); writeFileSync(OUT + 'fbcomment_state.json', JSON.stringify(o, null, 1)); };
for (const f of ['GO_SAVE', 'NO_SAVE']) if (existsSync(OUT + f)) unlinkSync(OUT + f);
const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const out = { stage: 'start' };
try {
  for (const p of ctx.pages()) if (p.url().includes(ID) || p.url().includes('/post/edit/')) await p.close({ runBeforeUnload: false });
  const page = await ctx.newPage();
  await page.goto('https://www.facebook.com/Kosinbindai/posts/' + ID, { waitUntil: 'domcontentloaded' }); await wait(10000);
  // ปุ่มเมนูของคอมเมนต์ที่มีข้อความเดิม
  const btns = page.locator('[aria-label="แก้ไข หรือ ลบนี้"]');
  const n = await btns.count(); let idx = -1;
  for (let i = 0; i < n; i++) {
    const has = await btns.nth(i).evaluate((el, OLD) => { const art = el.closest('[role=article]'); return el.getBoundingClientRect().width > 0 && !!art && (art.getAttribute('aria-label') || '').startsWith('ความคิดเห็นจาก โกสินทร์ต้องบินได้') && art.innerText.includes(OLD); }, OLD);
    if (has) { idx = i; break; }
  }
  out.menuButtons = n; out.idx = idx;
  if (idx < 0) throw new Error('comment with old text not found');
  await page.locator('[role=article]').filter({ hasText: OLD }).first().hover(); await wait(800);
  await btns.nth(idx).click({ force: true }); await wait(2000);
  out.menu = await page.evaluate(() => [...document.querySelectorAll('[role=menuitem]')].map(x => x.innerText.trim()));
  out.menu = await page.evaluate(() => [...document.querySelectorAll('[role=menu] span')].map(x => x.innerText.trim()).filter(Boolean).slice(0, 8));
  await page.locator('[role=menu]').getByText(/^แก้ไข/).first().click(); await wait(2500);
  // ช่องแก้ไข = contenteditable ที่มีข้อความเดิมอยู่
  const eds = page.locator('[contenteditable=true]');
  let ei = -1; const m = await eds.count();
  for (let i = 0; i < m; i++) if ((await eds.nth(i).innerText()).includes(OLD)) { ei = i; break; }
  if (ei < 0) throw new Error('edit box with old text not found');
  const box = eds.nth(ei);
  out.boxLabel = await box.getAttribute('aria-label');
  await box.click(); await wait(300);
  await page.keyboard.press('Control+A'); await wait(200); await page.keyboard.press('Delete'); await wait(600);
  out.afterClear = (await box.innerText()).trim().length;
  const lines = readFileSync(OUT + 'comment_free.txt', 'utf8').replace(/\r/g, '').trim().split('\n');
  for (let i = 0; i < lines.length; i++) { if (lines[i]) await page.keyboard.insertText(lines[i]); if (i < lines.length - 1) await page.keyboard.press('Shift+Enter'); await wait(60); }
  await wait(2000);
  out.typed = await box.innerText();
  await box.scrollIntoViewIfNeeded(); await page.screenshot({ path: OUT + 'ca.png' });
  out.stage = 'waiting'; log(out);
  let decision = null;
  for (let i = 0; i < 450 && !decision; i++) { await wait(2000); if (existsSync(OUT + 'GO_SAVE')) decision = 'save'; else if (existsSync(OUT + 'NO_SAVE')) decision = 'discard'; }
  out.decision = decision || 'timeout';
  if (decision === 'save') {
    await box.click(); await page.keyboard.press('End'); await page.keyboard.press('Enter'); await wait(6000);
    await page.reload({ waitUntil: 'domcontentloaded' }); await wait(10000);
    const body = await page.evaluate(() => document.body.innerText);
    out.live = { newText: body.includes('ดาวน์โหลดฟรีได้ที่นี่ครับ'), oldText: body.includes(OLD), link: body.includes('myweekend.fun/ebooks/rust101') };
    await page.screenshot({ path: OUT + 'cc.png' });
  } else { await page.keyboard.press('Escape'); await wait(1500); }
} catch (e) { out.error = String(e.message || e).slice(0, 300); }
log(out);
await b.close();
