// fbedit_all.mjs - แก้โพสต์เพจในรอบเดียว (หน้าต่างแก้ไขปิดเองเมื่อสคริปต์หลุดการเชื่อมต่อ)
//   1) เปิดเมนูของโพสต์ (เฉพาะโพสต์ของเพจ โกสินทร์ต้องบินได้) > แก้ไขโพสต์
//   2) ล้างข้อความแล้วพิมพ์ fb_post_free.txt ในช่อง "คุณคิดอะไรอยู่" เท่านั้น
//   3) เพิ่ม cards/k1-k4.png ใหม่ แล้วลบภาพเดิม 4 ภาพ (ภาพเดิมเป็น URL จริง ภาพใหม่เป็น blob:)
//   4) ถ่าย ea.png แล้วรอไฟล์ GO_SAVE (กดบันทึก) หรือ NO_SAVE (ปิดไม่บันทึก) สูงสุด 15 นาที
import { createRequire } from 'node:module';
import { readFileSync, existsSync, unlinkSync, writeFileSync } from 'node:fs';
const require = createRequire('D:/Project/chatgpt-bridge/package.json');
const { chromium } = require('playwright');
const ID = 'pfbid0HbhQbUwPgKLdtrpv6ewSE61e8pf2rDP4BBrmCoL7pPxmDNoU1rUr5f6h17iJz8qZl';
const URL = 'https://www.facebook.com/Kosinbindai/posts/' + ID;
const OUT = 'D:/Project/rust101-ebook/_promo/';
const wait = ms => new Promise(r => setTimeout(r, ms));
const log = o => { console.log(JSON.stringify(o)); writeFileSync(OUT + 'fbedit_state.json', JSON.stringify(o, null, 1)); };
for (const f of ['GO_SAVE', 'NO_SAVE']) if (existsSync(OUT + f)) unlinkSync(OUT + f);

const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = b.contexts()[0];
const out = { stage: 'start' };
try {
  let page = ctx.pages().find(p => p.url().includes(ID));
  if (!page) { page = await ctx.newPage(); await page.goto(URL, { waitUntil: 'domcontentloaded' }); await wait(9000); }
  await page.bringToFront();

  // 1) เปิดหน้าต่างแก้ไข
  const more = page.locator('[aria-label="การดำเนินการสำหรับโพสต์นี้โดย โกสินทร์ต้องบินได้"]');
  if ((await more.count()) !== 1) throw new Error('post menu count ' + (await more.count()));
  await more.click(); await wait(2500);
  await page.getByRole('menuitem', { name: 'แก้ไขโพสต์' }).first().click(); await wait(5000);
  const box = page.locator('[contenteditable=true][aria-label^="คุณคิดอะไรอยู่"]');
  if ((await box.count()) !== 1) throw new Error('edit box count ' + (await box.count()));
  const dlg = page.locator('[role=dialog]').filter({ has: box });
  out.stage = 'opened';

  // 2) ข้อความ
  await box.click(); await wait(400);
  const focused = await page.evaluate(() => document.activeElement?.closest('[contenteditable=true]')?.getAttribute('aria-label') || '');
  if (!focused.startsWith('คุณคิดอะไรอยู่')) throw new Error('focus is not the edit box: ' + focused);
  await page.keyboard.press('Control+A'); await wait(300); await page.keyboard.press('Delete'); await wait(800);
  out.afterClear = (await box.innerText()).trim().length;
  const lines = readFileSync(OUT + 'fb_post_free.txt', 'utf8').replace(/\r/g, '').trim().split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]) await page.keyboard.insertText(lines[i]);
    if (i < lines.length - 1) await page.keyboard.press('Shift+Enter');
    await wait(40);
  }
  await wait(1500);
  const t = await box.innerText();
  out.text = { chars: t.length, hasFree: t.includes('แจกฟรีทั้งเล่ม'), has300: t.includes('300 เครดิต'), first: t.split('\n')[0], last: t.trim().split('\n').slice(-1)[0] };
  const comment = page.locator('[contenteditable=true][aria-label^="แสดงความคิดเห็นในชื่อ"]');
  out.commentBoxLen = (await comment.count()) ? (await comment.first().innerText()).trim().length : -1;
  if (out.commentBoxLen > 0) throw new Error('text leaked into comment box');
  out.stage = 'text';

  // 3) ภาพ: เพิ่มใหม่ก่อน แล้วลบภาพเดิม
  const srcs = () => dlg.evaluate(d => [...d.querySelectorAll('[aria-label="ลบรูปภาพออก"]')].map(btn => {
    let c = btn; for (let i = 0; i < 8 && c; i++) { c = c.parentElement; const im = c && c.querySelector('img'); if (im) return im.src.startsWith('blob:') ? 'new' : 'old'; }
    return '?';
  }));
  out.before = await srcs();
  // ‼ ใช้ input ไฟล์ที่อยู่ในหน้าต่างแก้ไขเท่านั้น (ช่องคอมเมนต์ก็มี input รูปของมันเอง)
  const inp = dlg.locator('input[type=file][multiple][accept*="image"]');
  out.dlgInputs = await inp.count();
  if (out.dlgInputs < 1) throw new Error('no image input inside edit dialog');
  await inp.first().setInputFiles(['k1', 'k2', 'k3', 'k4'].map(k => OUT + 'cards/' + k + '.png')); await wait(14000);
  out.added = await srcs();
  for (let n = 0; n < 4; n++) {
    const kinds = await srcs();
    const i = kinds.indexOf('old');
    if (i < 0) break;
    await dlg.locator('[aria-label="ลบรูปภาพออก"]').nth(i).click(); await wait(2000);
  }
  out.after = await srcs();
  out.stage = 'images';
  await page.screenshot({ path: OUT + 'ea.png' });
  await dlg.evaluate(d => { const s = d.querySelector('[aria-label="ลบรูปภาพออก"]'); s && s.scrollIntoView({ block: 'center' }); });
  await wait(800); await page.screenshot({ path: OUT + 'eb.png' });
  out.stage = 'waiting';
  log(out);

  // 4) รอคำตัดสิน
  let decision = null;
  for (let i = 0; i < 450 && !decision; i++) { await wait(2000); if (existsSync(OUT + 'GO_SAVE')) decision = 'save'; else if (existsSync(OUT + 'NO_SAVE')) decision = 'discard'; }
  out.decision = decision || 'timeout';
  if (decision === 'save') {
    let saveBtn = dlg.getByRole('button', { name: 'บันทึก', exact: true });
    if (!(await saveBtn.count())) {
      const next = dlg.getByRole('button', { name: 'ถัดไป', exact: true });
      if (await next.count()) { await next.first().click(); await wait(4000); }
      saveBtn = page.locator('[role=dialog]').getByRole('button', { name: 'บันทึก', exact: true });
    }
    await saveBtn.last().click();
    let closed = false;
    for (let i = 0; i < 60 && !closed; i++) { await wait(2000); closed = (await page.locator('[contenteditable=true][aria-label^="คุณคิดอะไรอยู่"]').count()) === 0; }
    out.saved = closed;
    await wait(4000); await page.reload({ waitUntil: 'domcontentloaded' }); await wait(9000);
    const body = await page.evaluate(() => document.body.innerText);
    out.live = { hasFree: body.includes('แจกฟรีทั้งเล่ม'), has300: body.includes('ราคา 300 เครดิต') };
    await page.screenshot({ path: OUT + 'ec.png' });
  } else {
    await page.keyboard.press('Escape'); await wait(2000);
    const discard = page.getByRole('button', { name: /ละทิ้ง|ทิ้ง/ });
    if (await discard.count()) { await discard.first().click(); await wait(2000); }
  }
} catch (e) { out.error = String(e.message || e).slice(0, 300); }
log(out);
await b.close();
