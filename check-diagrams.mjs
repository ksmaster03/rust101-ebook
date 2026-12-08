/**
 * check-diagrams.mjs: ตรวจบล็อก ```diagram ในบท
 *   node check-diagrams.mjs            → ทุกบทใน raw/
 *   node check-diagrams.mjs ch03 ch04  → เฉพาะบทที่ระบุ
 * ตรวจ: JSON ถูกไหม · ชนิดรู้จักไหม · มีขีดยาว/ขีดกลางไหม · ข้อความยาวเกินไหม · จำนวนภาพ/ชนิดต่อบท
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { renderDiagram, replaceDiagramBlocks, DIAGRAM_TYPES } from './diagrams.mjs';

const DIR = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1');
const RAW = path.join(DIR, 'raw');
const want = process.argv.slice(2);
const files = (want.length ? want.map((w) => `${w.replace(/\.md$/, '')}.md`) : readdirSync(RAW).filter((f) => /^ch\d\d\.md$/.test(f)))
  .filter((f) => existsSync(path.join(RAW, f))).sort();

const DASH = /[—–]/;
let bad = 0;
for (const f of files) {
  const md = readFileSync(path.join(RAW, f), 'utf-8');
  const probs = []; const types = new Set(); let n = 0;
  replaceDiagramBlocks(md, (json, i) => {
    n++;
    let d;
    try { d = JSON.parse(json); } catch (e) { probs.push(`ภาพ ${i + 1}: JSON ผิด (${e.message})`); return ''; }
    if (!DIAGRAM_TYPES.includes(d.type)) probs.push(`ภาพ ${i + 1}: ไม่รู้จักชนิด "${d.type}"`);
    else types.add(d.type);
    if (DASH.test(json)) probs.push(`ภาพ ${i + 1}: มีขีดยาว/ขีดกลาง`);
    const walk = (v, k) => {
      if (typeof v === 'string') {
        if (k === 'h' && v.length > 34) probs.push(`ภาพ ${i + 1}: หัวกล่องยาว ${v.length} ตัวอักษร "${v.slice(0, 20)}..."`);
        if (k === 't' && v.length > 80) probs.push(`ภาพ ${i + 1}: คำอธิบายยาว ${v.length} ตัวอักษร`);
      } else if (Array.isArray(v)) v.forEach((x) => walk(x, k === 'items' || k === 'above' || k === 'below' ? 't' : k));
      else if (v && typeof v === 'object') for (const [kk, vv] of Object.entries(v)) walk(vv, kk);
    };
    walk(d, '');
    try { renderDiagram(json); } catch (e) { probs.push(`ภาพ ${i + 1}: เรนเดอร์ไม่ได้ ${e.message}`); }
    return '';
  });
  if (n < 4) probs.push(`มีแผนภาพ ${n} รูป (ต้อง 4 ถึง 6)`);
  if (types.size < 3) probs.push(`ใช้ชนิดแผนภาพ ${types.size} ชนิด (ต้อง ≥3)`);
  const open = (md.match(/^```diagram/gm) || []).length;
  if (open !== n) probs.push(`บล็อก diagram เปิด ${open} แต่ปิดถูกต้อง ${n} (ลืมปิด \`\`\` หรือมีช่องว่างผิดที่)`);
  console.log(`${f}: ${n} ภาพ ${types.size} ชนิด [${[...types].join(', ')}] ${probs.length ? 'ตก' : 'ผ่าน'}`);
  for (const p of probs) console.log('   - ' + p);
  if (probs.length) bad++;
}
process.exit(bad ? 1 : 0);
