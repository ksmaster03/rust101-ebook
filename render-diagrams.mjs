/**
 * render-diagrams.mjs: เรนเดอร์แผนภาพเป็น PNG (ใช้ใน EPUB) และหน้าทดสอบ
 *   node render-diagrams.mjs jobs.json          → jobs = [{json, out}] เขียน PNG ที่ out (สเกล 2x)
 *   node render-diagrams.mjs --test out.png      → เรนเดอร์ตัวอย่างทุกชนิดเป็นภาพเดียว
 * ใช้ Chromium จึงจัดสระ/วรรณยุกต์ไทยถูกต้อง (ห้ามวาดไทยด้วย PIL/ffmpeg)
 */
import { chromium } from 'file:///D:/Project/chatgpt-bridge/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderDiagram, DIAGRAM_CSS } from './diagrams.mjs';

const DIR = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1');
const b64 = (p) => readFileSync(p).toString('base64');
const font = (w, n) => `@font-face{font-family:'Sarabun';font-weight:${n};src:url(data:font/ttf;base64,${b64(path.join(DIR, 'fonts', `Sarabun-${w}.ttf`))}) format('truetype');}`;
const BASE = `${font('Regular', 400)}${font('Bold', 700)}${font('ExtraBold', 800)}
:root{--ink:#1d2433;--muted:#5b6474;--bg:#ffffff;--soft:#f4f6f9;--line:#dfe3ea;}
*{box-sizing:border-box;}body{margin:0;background:#fff;font-family:'Sarabun',Tahoma,sans-serif;color:var(--ink);font-size:17px;}
.wrap{width:700px;padding:6px;}figure.dgm{margin:0 0 14px;}
${DIAGRAM_CSS}`;
// PNG สำหรับ EPUB ใช้ธีมสว่างเสมอ: ตัด @media dark ออก
const LIGHT = BASE.replace(/@media \(prefers-color-scheme:dark\)\{[\s\S]*$/, '');

export const SAMPLES = [
  { type: 'matrix', title: 'ด่วน กับ สำคัญ', x: { low: 'ไม่ด่วน', high: 'ด่วน', label: 'ความด่วน' }, y: { low: 'ไม่สำคัญ', high: 'สำคัญ', label: 'ความสำคัญ' },
    cells: [{ h: 'วางแผนไว้ทำ', t: 'ออกกำลังกาย อ่านหนังสือ' }, { h: 'ทำเดี๋ยวนี้', t: 'ลูกค้าโทรตามงาน' }, { h: 'ตัดทิ้ง', t: 'ไถฟีดตอนตีหนึ่ง' }, { h: 'ส่งต่อ', t: 'ประชุมที่ไม่ต้องเข้าเอง' }], caption: 'ช่องบนซ้ายคือที่ชีวิตเปลี่ยน' },
  { type: 'venn', title: 'จุดที่ควรเริ่ม', items: [{ h: 'ชอบทำ', t: 'ทำแล้วลืมเวลา' }, { h: 'ทำได้ดี', t: 'คนอื่นมาขอให้ช่วย' }], center: 'ตรงนี้' },
  { type: 'venn', items: [{ h: 'ลูกค้าอยากได้' }, { h: 'เราทำได้' }, { h: 'คู่แข่งไม่ทำ' }], center: 'จุดขาย' },
  { type: 'pyramid', levels: [{ h: 'ข้อสรุป', t: 'บอกคำตอบก่อนเลย' }, { h: 'เหตุผล 3 ข้อ', t: 'ทำไมถึงคิดแบบนั้น' }, { h: 'ข้อมูลรองรับ', t: 'ตัวเลข ตัวอย่าง หลักฐาน' }] },
  { type: 'funnel', levels: [], stages: [{ h: 'รู้จัก', t: 'เห็นโพสต์ผ่านตา' }, { h: 'สนใจ', t: 'กดเข้ามาอ่าน' }, { h: 'อยากได้', t: 'ถามราคา' }, { h: 'ซื้อ', t: 'โอนเงิน' }] },
  { type: 'iceberg', above: ['ยอดขายตก'], below: ['ลูกค้าไม่เข้าใจสินค้า', 'ทีมขายไม่มีเวลาตามลูกค้า', 'ราคาไม่ชัด'] },
  { type: 'flow', steps: [{ h: 'เห็น', t: 'สังเกตให้ครบ' }, { h: 'คิด', t: 'จัดกลุ่ม' }, { h: 'วาด', t: 'ขีดออกมา' }, { h: 'เล่า', t: 'อธิบายคนอื่น' }] },
  { type: 'cycle', steps: [{ h: 'สัญญาณ', t: 'สิ่งที่สะกิด' }, { h: 'อยาก', t: 'ความรู้สึก' }, { h: 'ทำ', t: 'พฤติกรรม' }, { h: 'รางวัล', t: 'ได้อะไรกลับมา' }], center: 'วงจรนิสัย' },
  { type: 'timeline', points: [{ h: 'สัปดาห์ 1', t: 'ร่างโครง' }, { h: 'สัปดาห์ 2', t: 'ทำตัวอย่าง' }, { h: 'สัปดาห์ 3', t: 'ส่งงาน' }] },
  { type: 'fishbone', effect: 'ส่งงานไม่ทัน', bones: [{ h: 'คน', items: ['ไม่มีคนตัดสินใจ'] }, { h: 'วิธีทำ', items: ['ไม่มีแผน', 'แก้ไปทำไป'] }, { h: 'เครื่องมือ', items: ['ไฟล์กระจาย'] }, { h: 'ข้อมูล', items: ['บรีฟไม่ชัด'] }] },
  { type: 'tree', root: { h: 'ยอดขายเพิ่ม' }, children: [{ h: 'ลูกค้าใหม่', items: ['โฆษณา', 'บอกต่อ'] }, { h: 'ซื้อซ้ำ', items: ['สมาชิก'] }, { h: 'ซื้อต่อบิลมากขึ้น', items: ['ขายพ่วง'] }] },
  { type: 'compare', left: { h: 'พูดอย่างเดียว', items: ['คนฟังนึกภาพเอง', 'จำได้น้อย'] }, right: { h: 'พูด + วาด', items: ['เห็นภาพเดียวกัน', 'จำได้นาน'] } },
  { type: 'spectrum', from: 'ชัดเจน', to: 'วุ่นวาย', marks: [{ at: 10, h: 'ทำตามคู่มือ' }, { at: 45, h: 'ถามผู้เชี่ยวชาญ' }, { at: 90, h: 'ลงมือก่อน' }] },
  { type: 'layers', layers: [{ h: 'สิ่งที่ควบคุมไม่ได้', t: 'เศรษฐกิจ' }, { h: 'สิ่งที่มีผล', t: 'หัวหน้า' }, { h: 'สิ่งที่ควบคุมได้', t: 'ตัวเรา' }] },
  { type: 'grid', cols: 3, cells: [{ h: 'ใคร', t: 'ลูกค้า' }, { h: 'อะไร', t: 'ปัญหา' }, { h: 'ที่ไหน', t: 'ช่องทาง' }, { h: 'เท่าไหร่', span: 2, t: 'ต้นทุนกับรายได้' }, { h: 'เมื่อไหร่' }] },
  { type: 'bars', unit: 'คน', bars: [{ label: 'ตัวอย่าง ก', value: 12 }, { label: 'ตัวอย่าง ข', value: 30 }, { label: 'ตัวอย่าง ค', value: 21 }], caption: 'ตัวเลขสมมติ' },
  { type: 'wheel', spokes: [{ h: 'งาน', v: 8 }, { h: 'เงิน', v: 6 }, { h: 'สุขภาพ', v: 4 }, { h: 'ครอบครัว', v: 7 }, { h: 'เพื่อน', v: 5 }, { h: 'พักผ่อน', v: 3 }, { h: 'เรียนรู้', v: 6 }, { h: 'ใจ', v: 5 }] },
  { type: 'steps', steps: [{ h: 'จิ๋ว', t: 'ใส่รองเท้า' }, { h: 'เล็ก', t: 'เดิน 5 นาที' }, { h: 'กลาง', t: 'วิ่ง 10 นาที' }, { h: 'ใหญ่', t: 'วิ่ง 5 กิโล' }] },
  { type: 'scatter', x: { low: 'แรงน้อย', high: 'แรงมาก', label: 'แรงที่ต้องใช้' }, y: { low: 'ผลน้อย', high: 'ผลมาก', label: 'ผลที่ได้' }, quadrants: ['ทำก่อน', 'โปรเจกต์ใหญ่', 'ทำเล่น ๆ', 'หลุมพราง'],
    points: [{ h: 'แก้หน้าเว็บ', x: 20, y: 80 }, { h: 'ทำแอปใหม่', x: 85, y: 70 }, { h: 'ประชุมเพิ่ม', x: 75, y: 20 }] },
  { type: 'equation', result: { h: 'พฤติกรรม' }, parts: [{ h: 'อยากทำ' }, { h: 'ทำได้ง่าย' }, { h: 'มีตัวสะกิด' }], ops: ['×', '×'] },
];

async function main() {
  const [, , a1, a2] = process.argv;
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 712, height: 800 } });
  if (a1 === '--test') {
    const html = `<!doctype html><meta charset="utf-8"><style>${BASE}</style><div class="wrap">${SAMPLES.map((s) => renderDiagram(JSON.stringify(s))).join('')}</div>`;
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.wrap').screenshot({ path: a2 || 'diagram-test.png' });
    console.log('WROTE', a2);
  } else {
    const jobs = JSON.parse(readFileSync(a1, 'utf-8'));
    for (const j of jobs) {
      const html = `<!doctype html><meta charset="utf-8"><style>${LIGHT}</style><div class="wrap">${renderDiagram(j.json)}</div>`;
      await page.setContent(html, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.locator('figure.dgm').screenshot({ path: j.out });
    }
    console.log('RENDERED', jobs.length);
  }
  await browser.close();
}
if (process.argv[1] && process.argv[1].endsWith('render-diagrams.mjs')) main().catch((e) => { console.error(e); process.exit(1); });
