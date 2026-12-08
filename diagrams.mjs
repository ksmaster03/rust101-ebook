/**
 * diagrams.mjs: แปลงบล็อก ```diagram {JSON} ``` ในบท เป็นแผนภาพ HTML/SVG
 * ตัวอักษรทุกตัวเป็นข้อความจริง (UTF-8 + ฟอนต์ Sarabun ที่ฝังในเล่ม) ไม่ใช่ภาพที่ AI วาด
 * → ใน PDF คมแบบเวกเตอร์ สระ/วรรณยุกต์ไทยจัดตำแหน่งโดย Chromium ถูกต้อง
 *
 * ทุกชนิดรับ title (หัวแผนภาพ) และ caption (คำอธิบายใต้ภาพ) ได้
 * ข้อความรองรับ \n เพื่อขึ้นบรรทัดใหม่ และ **ตัวหนา**
 */

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tx = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const C = (i) => (i % 6) + 1;   // ดัชนีสีในพาเลต 1..6

const box = (it, i, cls = '') => {
  const o = typeof it === 'string' ? { h: it } : (it || {});
  return `<div class="dg-box c${C(o.c ?? i)} ${cls}${o.hl ? ' hl' : ''}">` +
    (o.h ? `<div class="dg-h">${tx(o.h)}</div>` : '') +
    (o.t ? `<div class="dg-t">${tx(o.t)}</div>` : '') + '</div>';
};
const norm = (it) => (typeof it === 'string' ? { h: it } : (it || {}));

// ── ชนิดแผนภาพ ────────────────────────────────────────────────────────────
const R = {};

// ตาราง 2x2 : cells = [บนซ้าย, บนขวา, ล่างซ้าย, ล่างขวา]
R.matrix = (d) => {
  const x = d.x || {}, y = d.y || {};
  const cells = (d.cells || []).slice(0, 4);
  return `<div class="dg-matrix">
    <div class="mx-y"><span>${tx(y.high)}</span><span class="mx-lab">${tx(y.label)}</span><span>${tx(y.low)}</span></div>
    <div class="mx-grid">${cells.map((c, i) => box(c, [0, 1, 3, 2][i])).join('')}</div>
    <div></div>
    <div class="mx-x"><span>${tx(x.low)}</span><span class="mx-lab">${tx(x.label)}</span><span>${tx(x.high)}</span></div>
  </div>`;
};

// วงเวนน์ 2 หรือ 3 วง
R.venn = (d) => {
  const it = (d.items || []).slice(0, 3).map(norm);
  const three = it.length === 3;
  // พิกัดใน viewBox ที่สัดส่วนเท่ากล่อง (v2 = 155x100, v3 = 110x100) ป้ายวางเป็น % ของกล่องเดียวกัน
  const W = three ? 110 : 155, H = 100;
  const circles = three ? [[40, 36], [70, 36], [55, 64]] : [[58, 50], [97, 50]];
  const rad = three ? 28 : 42;
  const lab = three ? [[27, 26], [83, 26], [55, 83]] : [[35.5, 50], [119.5, 50]];
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="vn-svg">
    ${circles.map(([cx, cy], i) => `<circle cx="${cx}" cy="${cy}" r="${rad}" style="fill:var(--d${C(i)});fill-opacity:.72;stroke:var(--s${C(i)});stroke-width:.6"/>`).join('')}
  </svg>`;
  const labels = it.map((o, i) => `<div class="vn-lab" style="left:${lab[i][0] / W * 100}%;top:${lab[i][1] / H * 100}%">
      <div class="dg-h" style="color:var(--s${C(i)})">${tx(o.h)}</div>${o.t ? `<div class="dg-t">${tx(o.t)}</div>` : ''}</div>`).join('');
  const center = d.center ? `<div class="vn-center" style="left:50%;top:${three ? 47 : 50}%">${tx(d.center)}</div>` : '';
  return `<div class="dg-venn ${three ? 'v3' : 'v2'}">${svg}${labels}${center}</div>`;
};

// พีระมิด: levels จากยอดลงฐาน
R.pyramid = (d) => {
  const lv = (d.levels || []).map(norm); const n = lv.length || 1;
  return `<div class="dg-pyr">${lv.map((o, i) => {
    const t0 = i / n * 100, t1 = (i + 1) / n * 100;
    const poly = `polygon(${50 - t0 / 2}% 0,${50 + t0 / 2}% 0,${50 + t1 / 2}% 100%,${50 - t1 / 2}% 100%)`;
    return `<div class="py-shape"><div class="py-fill c${C(i)}" style="clip-path:${poly}"></div><span class="py-h">${tx(o.h)}</span></div>
      <div class="py-t">${o.t ? tx(o.t) : ''}</div>`;
  }).join('')}</div>`;
};

// กรวย: stages จากปากกรวยลงก้น
R.funnel = (d) => {
  const st = (d.stages || []).map(norm); const n = st.length || 1;
  const w = (k) => 100 - (k / n) * 62;
  return `<div class="dg-pyr dg-funnel">${st.map((o, i) => {
    const a = w(i), b = w(i + 1);
    const poly = `polygon(${50 - a / 2}% 0,${50 + a / 2}% 0,${50 + b / 2}% 100%,${50 - b / 2}% 100%)`;
    return `<div class="py-shape"><div class="py-fill c${C(i)}" style="clip-path:${poly}"></div><span class="py-h">${tx(o.h)}</span></div>
      <div class="py-t">${o.t ? tx(o.t) : ''}</div>`;
  }).join('')}</div>`;
};

// ภูเขาน้ำแข็ง: above = ส่วนที่เห็น, below = ส่วนใต้น้ำ
R.iceberg = (d) => {
  const list = (a) => (a || []).map((s) => `<li>${tx(s)}</li>`).join('');
  return `<div class="dg-ice">
    <div class="ice-top"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><polygon points="50,4 72,60 28,60" style="fill:#fff;stroke:var(--s2);stroke-width:1"/></svg>
      <div class="ice-txt"><div class="dg-h">${tx(d.aboveLabel || 'ส่วนที่คนเห็น')}</div><ul>${list(d.above)}</ul></div></div>
    <div class="ice-bot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="28,0 72,0 94,55 62,98 30,94 6,52" style="fill:#ececec;stroke:var(--s2);stroke-width:1"/></svg>
      <div class="ice-txt"><div class="dg-h">${tx(d.belowLabel || 'ส่วนที่ซ่อนอยู่')}</div><ul>${list(d.below)}</ul></div></div>
  </div>`;
};

// ลำดับขั้น: dir "right" (ดีฟอลต์) หรือ "down"
R.flow = (d) => {
  const st = (d.steps || []).map(norm);
  const down = d.dir === 'down';
  return `<div class="dg-flow ${down ? 'down' : 'right'}">${st.map((o, i) =>
    (i ? `<div class="fl-arrow">${down ? '▼' : '▶'}</div>` : '') + box(o, i, 'fl-box')).join('')}</div>`;
};

// วงจร: steps วนเป็นวง (3 ถึง 6 ขั้น) center = ข้อความกลางวง
R.cycle = (d) => {
  const st = (d.steps || []).map(norm); const n = st.length || 1;
  const W = 170, H = 100, cx = 85, cy = 50, rx = 62, ry = 36;   // แบนลงให้ไม่กินที่ครึ่งหน้า (rust101)
  const pos = st.map((_, i) => { const a = (-90 + i * 360 / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  const arrows = st.map((_, i) => {
    const a = (-90 + (i + 0.5) * 360 / n) * Math.PI / 180;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const dx = -rx * Math.sin(a), dy = ry * Math.cos(a); const L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L, px = -uy, py = ux, s = 2.0;
    return `<polygon points="${x + ux * s},${y + uy * s} ${x - ux * s + px * s},${y - uy * s + py * s} ${x - ux * s - px * s},${y - uy * s - py * s}" style="fill:var(--s1)"/>`;
  }).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="cy-svg"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:none;stroke:var(--s1);stroke-width:.8;stroke-dasharray:2 1.6"/>${arrows}</svg>`;
  const boxes = st.map((o, i) => `<div class="cy-pos" style="left:${pos[i][0] / W * 100}%;top:${pos[i][1] / H * 100}%">${box(o, i, 'cy-box')}</div>`).join('');
  const center = d.center ? `<div class="cy-center">${tx(d.center)}</div>` : '';
  return `<div class="dg-cycle n${n}">${svg}${boxes}${center}</div>`;
};

// เส้นเวลา (แนวตั้ง อ่านง่ายบนมือถือ)
R.timeline = (d) => `<div class="dg-time">${(d.points || []).map(norm).map((o, i) =>
  `<div class="tl-row"><div class="tl-dot c${C(i)}"></div><div class="tl-body"><div class="dg-h">${tx(o.h)}</div>${o.t ? `<div class="dg-t">${tx(o.t)}</div>` : ''}</div></div>`).join('')}</div>`;

// ก้างปลา: effect = ปัญหา (หัวปลา), bones = [{h, items[]}] 4 ถึง 6 ก้าง
R.fishbone = (d) => {
  const b = (d.bones || []).slice(0, 6); const k = Math.ceil(b.length / 2);
  const top = b.slice(0, k), bot = b.slice(k);
  const cell = (o, i, up) => `<div class="fb-bone ${up ? 'up' : 'dn'}">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="${up ? 8 : 8}" y1="${up ? 0 : 100}" x2="96" y2="${up ? 100 : 0}" style="stroke:var(--s${C(i)});stroke-width:2.2;vector-effect:non-scaling-stroke"/></svg>
      <div class="fb-in"><div class="fb-cat c${C(i)}">${tx(o.h)}</div><ul>${(o.items || []).map((s) => `<li>${tx(s)}</li>`).join('')}</ul></div></div>`;
  return `<div class="dg-fish" style="grid-template-columns:repeat(${k},1fr) minmax(90px,.8fr)">
    ${top.map((o, i) => cell(o, i, true)).join('')}<div></div>
    ${Array.from({ length: k }, () => '<div class="fb-spine"></div>').join('')}<div class="fb-head">${tx(d.effect)}</div>
    ${bot.map((o, i) => cell(o, i + k, false)).join('')}${bot.length < k ? '<div></div>' : ''}<div></div>
  </div>`;
};

// ต้นไม้: root + children [{h, t?, items?[]}]
R.tree = (d) => {
  const ch = (d.children || []).map(norm);
  return `<div class="dg-tree"><div class="tr-root">${box(d.root, 0, 'tr-rootbox')}</div>
    <div class="tr-kids" style="grid-template-columns:repeat(${ch.length},1fr)">${ch.map((o, i) =>
    `<div class="tr-kid">${box({ ...o, t: o.t }, i + 1)}${o.items ? `<ul class="tr-items">${o.items.map((s) => `<li>${tx(s)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div></div>`;
};

// เทียบสองฝั่ง: left / right = {h, items[]}
R.compare = (d) => {
  const side = (o, cls) => `<div class="cp-side ${cls}"><div class="cp-h">${tx(o?.h)}</div><ul>${(o?.items || []).map((s) => `<li>${tx(s)}</li>`).join('')}</ul></div>`;
  return `<div class="dg-compare">${side(d.left, 'l')}<div class="cp-vs">${tx(d.vs || 'VS')}</div>${side(d.right, 'r')}</div>`;
};

// สเกลต่อเนื่อง: from / to และ marks [{at:0..100, h, t}]
R.spectrum = (d) => {
  const m = (d.marks || []).map(norm);
  return `<div class="dg-spec"><div class="sp-ends"><span>${tx(d.from)}</span><span>${tx(d.to)}</span></div>
    <div class="sp-bar"></div>
    <div class="sp-marks" style="--sph:${m.some((o) => o.t) ? 118 : 64}px">${m.map((o, i) => {
      // หมุดอยู่ตรงตำแหน่งจริง แต่ป้าย (กว้าง 24%) ถูกบีบให้อยู่ในกรอบเสมอ ไม่ล้นซ้ายขวา
      const at = Math.max(2, Math.min(98, o.at ?? 50));
      const left = Math.max(0, Math.min(76, at - 12));
      const align = at < 14 ? 'left' : at > 86 ? 'right' : 'center';
      return `<div class="sp-pin c${C(i)}" style="left:${at}%"></div>
      <div class="sp-lab" style="left:${left}%;text-align:${align}"><div class="dg-h">${tx(o.h)}</div>${o.t ? `<div class="dg-t">${tx(o.t)}</div>` : ''}</div>`;
    }).join('')}</div></div>`;
};

// วงซ้อน: layers จากวงนอกเข้าวงใน
R.layers = (d) => {
  const L = (d.layers || []).map(norm); const n = L.length || 1;
  const rings = L.map((o, i) => {
    const s = 100 - i * (70 / n);
    return `<div class="ly-ring c${C(i)}" style="width:${s}%;height:${s}%"><span class="ly-h" style="top:${i === n - 1 ? 42 : 3}%">${tx(o.h)}</span></div>`;
  }).join('');
  const notes = L.map((o, i) => `<li><b style="color:var(--s${C(i)})">${tx(o.h)}</b>${o.t ? ` : ${tx(o.t)}` : ''}</li>`).join('');
  return `<div class="dg-layers"><div class="ly-wrap">${rings}</div><ul class="ly-notes">${notes}</ul></div>`;
};

// ตารางช่อง (แบบ canvas): cols + cells [{h, t, span?, rows?}]
R.grid = (d) => `<div class="dg-grid" style="grid-template-columns:repeat(${d.cols || 3},1fr)">${(d.cells || []).map(norm).map((o, i) =>
  `<div class="gd-cell c${C(o.c ?? i)}" style="${o.span ? `grid-column:span ${o.span};` : ''}${o.rows ? `grid-row:span ${o.rows};` : ''}">
    <div class="dg-h">${tx(o.h)}</div>${o.t ? `<div class="dg-t">${tx(o.t)}</div>` : ''}</div>`).join('')}</div>`;

// แท่งแนวนอน: bars [{label, value, note?}] + unit
R.bars = (d) => {
  const b = d.bars || []; const max = Math.max(...b.map((x) => +x.value || 0), 1);
  return `<div class="dg-bars">${b.map((x, i) => `<div class="br-row"><div class="br-lab">${tx(x.label)}</div>
    <div class="br-track"><div class="br-fill c${C(i)}" style="width:${(+x.value || 0) / max * 100}%"></div><span class="br-val">${tx(x.value)}${d.unit ? ' ' + tx(d.unit) : ''}${x.note ? ` · ${tx(x.note)}` : ''}</span></div></div>`).join('')}</div>`;
};

// วงล้อ/เรดาร์: spokes [{h, v:1..10}] (Wheel of Life)
R.wheel = (d) => {
  const sp = (d.spokes || []).map(norm); const n = sp.length || 1; const max = d.max || 10;
  const pt = (i, r) => { const a = (-90 + i * 360 / n) * Math.PI / 180; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; };
  const rings = [0.25, 0.5, 0.75, 1].map((f) => `<polygon points="${sp.map((_, i) => pt(i, 38 * f).join(',')).join(' ')}" style="fill:none;stroke:var(--line);stroke-width:.4"/>`).join('');
  const axes = sp.map((_, i) => { const [x, y] = pt(i, 38); return `<line x1="50" y1="50" x2="${x}" y2="${y}" style="stroke:var(--line);stroke-width:.4"/>`; }).join('');
  const poly = `<polygon points="${sp.map((o, i) => pt(i, 38 * Math.max(0, Math.min(max, o.v ?? 0)) / max).join(',')).join(' ')}" style="fill:var(--d1);fill-opacity:.85;stroke:var(--s1);stroke-width:.9"/>`;
  const dots = sp.map((o, i) => { const [x, y] = pt(i, 38 * (o.v ?? 0) / max); return `<circle cx="${x}" cy="${y}" r="1.3" style="fill:var(--s1)"/>`; }).join('');
  const labs = sp.map((o, i) => { const [x, y] = pt(i, 46.5); return `<div class="wh-lab" style="left:${x}%;top:${y}%"><b>${tx(o.h)}</b>${o.v != null ? `<span>${o.v}</span>` : ''}</div>`; }).join('');
  return `<div class="dg-wheel"><svg viewBox="0 0 100 100">${rings}${axes}${poly}${dots}</svg>${labs}</div>`;
};

// บันได: steps จากขั้นล่างขึ้นขั้นบน
R.steps = (d) => {
  const st = (d.steps || []).map(norm); const n = st.length || 1;
  return `<div class="dg-steps" style="grid-template-columns:repeat(${n},1fr)">${st.map((o, i) =>
    `<div class="stp"><div class="stp-blk c${C(i)}" style="min-height:${96 + i * 38}px"><div class="stp-n">${i + 1}</div><div class="dg-h">${tx(o.h)}</div>${o.t ? `<div class="dg-t">${tx(o.t)}</div>` : ''}</div></div>`).join('')}</div>`;
};

// จุดบนกราฟสองแกน: x/y = {low, high, label}, points [{h, x:0..100, y:0..100}]
R.scatter = (d) => {
  const x = d.x || {}, y = d.y || {};
  const q = (d.quadrants || []).slice(0, 4);
  return `<div class="dg-scatter">
    <div class="sc-y"><span>${tx(y.high)}</span><span class="mx-lab">${tx(y.label)}</span><span>${tx(y.low)}</span></div>
    <div class="sc-plot">${q.map((s, i) => `<div class="sc-q q${i}">${tx(s)}</div>`).join('')}
      ${(d.points || []).map((p, i) => `<div class="sc-pt" style="left:${p.x}%;bottom:${p.y}%"><i class="c${C(p.c ?? i)}"></i><span>${tx(p.h)}</span></div>`).join('')}</div>
    <div></div><div class="sc-x"><span>${tx(x.low)}</span><span class="mx-lab">${tx(x.label)}</span><span>${tx(x.high)}</span></div>
  </div>`;
};

// สมการ: parts [{h,t}], ops ["+","×"], result {h,t}
R.equation = (d) => {
  const p = (d.parts || []).map(norm); const ops = d.ops || [];
  return `<div class="dg-eq">${d.result ? box(d.result, 5, 'eq-res') + `<div class="eq-op">=</div>` : ''}${p.map((o, i) =>
    (i ? `<div class="eq-op">${esc(ops[i - 1] || '+')}</div>` : '') + box(o, i, 'eq-part')).join('')}</div>`;
};

// ── ทางเข้า ──────────────────────────────────────────────────────────────
export function renderDiagram(json) {
  let d;
  try { d = JSON.parse(json); } catch (e) {
    throw new Error('diagram JSON ผิดรูปแบบ: ' + e.message + '\n' + json.slice(0, 300));
  }
  const fn = R[d.type];
  if (!fn) throw new Error('ไม่รู้จักชนิดแผนภาพ: ' + d.type);
  return `<figure class="dgm dgm-${d.type}">` +
    (d.title ? `<div class="dg-title">${tx(d.title)}</div>` : '') +
    fn(d) +
    (d.caption ? `<figcaption>${tx(d.caption)}</figcaption>` : '') + '</figure>';
}

export const DIAGRAM_TYPES = Object.keys(R);

// แทนทุกบล็อก ```diagram ... ``` ใน markdown ด้วยผลของ fn(json, index)
export function replaceDiagramBlocks(md, fn) {
  let i = 0;
  return md.replace(/^```diagram[^\n]*\n([\s\S]*?)\n```[ \t]*$/gm, (_, body) => fn(body, i++));
}

export const DIAGRAM_CSS = `
:root{--d1:#ffffff;--d2:#f1f1f1;--d3:#e4e4e4;--d4:#f7f7f7;--d5:#ebebeb;--d6:#dcdcdc;
  --s1:#1a1a1a;--s2:#1a1a1a;--s3:#1a1a1a;--s4:#1a1a1a;--s5:#1a1a1a;--s6:#1a1a1a;}
.c1{--f:var(--d1);--k:var(--s1);}.c2{--f:var(--d2);--k:var(--s2);}.c3{--f:var(--d3);--k:var(--s3);}
.c4{--f:var(--d4);--k:var(--s4);}.c5{--f:var(--d5);--k:var(--s5);}.c6{--f:var(--d6);--k:var(--s6);}
figure.dgm{margin:1.5em 0;padding:18px 18px 14px;background:var(--bg);border:1.5px solid var(--line);border-radius:16px;
  font-size:.86em;line-height:1.5;color:var(--ink);}
.dg-title{font-weight:800;font-size:1.08em;margin:0 0 12px;text-align:center;}
figure.dgm figcaption{margin-top:12px;font-size:.9em;color:var(--muted);text-align:center;}
.dg-box{background:var(--f);border:1.5px solid var(--k);border-radius:12px;padding:9px 11px;}
.dg-box.hl{box-shadow:0 0 0 3px var(--k);}
.dg-h{font-weight:800;color:var(--ink);}
.dg-box .dg-h{color:var(--k);}
.dg-t{color:var(--ink);font-size:.93em;margin-top:2px;}
.dgm ul{margin:.2em 0;padding-left:1.1em;}.dgm li{margin:.1em 0;}
.mx-lab{font-weight:800;color:var(--muted);}
/* matrix */
.dg-matrix{display:grid;grid-template-columns:74px 1fr;gap:6px;}
.mx-y,.sc-y{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;text-align:right;
  font-size:.86em;line-height:1.3;color:var(--muted);border-right:2px solid var(--muted);padding:0 6px 0 0;}
.mx-y .mx-lab,.sc-y .mx-lab{font-size:.95em;}
.mx-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.mx-grid .dg-box{min-height:88px;}
.mx-x{display:flex;justify-content:space-between;font-size:.9em;color:var(--muted);border-top:2px solid var(--muted);padding-top:4px;}
/* venn */
.dg-venn{position:relative;max-width:560px;margin:0 auto;}
.dg-venn.v2{aspect-ratio:1.55/1;}.dg-venn.v3{aspect-ratio:1.1/1;max-width:500px;}
.vn-svg{position:absolute;inset:0;width:100%;height:100%;}
.dg-venn.v2 .vn-svg{inset:0 0 0 0;}
.vn-lab{position:absolute;transform:translate(-50%,-50%);text-align:center;max-width:30%;}
.vn-lab .dg-t{font-size:.86em;}
.vn-center{position:absolute;transform:translate(-50%,-50%);font-weight:800;background:var(--bg);border:1.5px solid var(--ink);
  border-radius:999px;padding:3px 10px;font-size:.9em;text-align:center;max-width:26%;}
/* pyramid / funnel */
.dg-pyr{display:grid;grid-template-columns:52% 1fr;gap:4px 14px;align-items:stretch;}
.py-shape{position:relative;min-height:54px;display:flex;align-items:center;justify-content:center;}
.py-fill{position:absolute;inset:0;background:var(--f);border-top:0;}
.py-shape .py-h{position:relative;font-weight:800;text-align:center;padding:0 16%;font-size:.95em;}
.py-t{display:flex;align-items:center;border-left:3px solid var(--line);padding-left:10px;font-size:.93em;}
/* iceberg */
.dg-ice{border-radius:12px;overflow:hidden;}
.ice-top,.ice-bot{display:grid;grid-template-columns:40% 1fr;gap:14px;align-items:center;padding:10px 12px;}
.ice-top{background:#ffffff;min-height:110px;}
.ice-bot{background:#e4e4e4;min-height:190px;border-top:3px solid var(--s2);}
.ice-top svg,.ice-bot svg{width:100%;height:100%;min-height:90px;display:block;}
.ice-bot svg{min-height:170px;}
.ice-bot .dg-h,.ice-bot li{color:#1a1a1a;}
/* flow */
.dg-flow{display:flex;align-items:stretch;gap:6px;flex-wrap:wrap;justify-content:center;}
.dg-flow.right .fl-box{flex:1 1 0;min-width:110px;}
.dg-flow.down{flex-direction:column;align-items:stretch;}
.fl-arrow{display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:.9em;}
/* cycle */
.dg-cycle{position:relative;aspect-ratio:1.7/1;max-width:700px;margin:0 auto;}
.cy-svg{position:absolute;inset:0;width:100%;height:100%;}
.cy-pos{position:absolute;transform:translate(-50%,-50%);width:25%;}
.dg-cycle.n5 .cy-pos,.dg-cycle.n6 .cy-pos{width:22%;}
.cy-box{text-align:center;padding:7px 8px;}
.cy-box .dg-t{font-size:.84em;}
.cy-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);max-width:26%;text-align:center;font-weight:800;color:var(--s1);}
/* timeline */
.dg-time{position:relative;padding-left:6px;}
.tl-row{display:grid;grid-template-columns:22px 1fr;gap:10px;position:relative;padding-bottom:10px;}
.tl-row:not(:last-child)::before{content:'';position:absolute;left:8px;top:18px;bottom:-4px;width:2px;background:var(--line);}
.tl-dot{width:18px;height:18px;border-radius:50%;background:var(--f);border:3px solid var(--k);margin-top:3px;}
/* fishbone */
.dg-fish{display:grid;gap:0 4px;align-items:stretch;}
.fb-bone{position:relative;min-height:112px;}
.fb-bone svg{position:absolute;inset:0;width:100%;height:100%;}
.fb-in{position:relative;padding:4px 18px 4px 0;font-size:.9em;}
.fb-bone.dn .fb-in{padding-top:14px;}
.fb-cat{display:inline-block;background:var(--f);border:1.5px solid var(--k);color:var(--k);font-weight:800;border-radius:8px;padding:1px 8px;}
.fb-in ul li{background:var(--bg);display:table;padding:0 3px;border-radius:4px;}
.fb-spine{height:4px;background:var(--ink);align-self:center;}
.fb-head{background:var(--ink);color:var(--bg);font-weight:800;border-radius:0 40px 40px 0;padding:10px 14px;display:flex;align-items:center;}
/* tree */
.dg-tree{text-align:center;}
.tr-root{display:flex;justify-content:center;}
.tr-rootbox{min-width:40%;}
.tr-kids{display:grid;gap:0;margin-top:22px;position:relative;}
.tr-kid{position:relative;padding:16px 5px 0;}
.tr-kid::before{content:'';position:absolute;left:50%;top:0;height:16px;border-left:2px solid var(--muted);}
.tr-kid::after{content:'';position:absolute;top:0;left:0;right:0;border-top:2px solid var(--muted);}
.tr-kid:first-child::after{left:50%;}.tr-kid:last-child::after{right:50%;}
.tr-kid:only-child::after{display:none;}
.tr-root{position:relative;}
.tr-root::after{content:'';position:absolute;left:50%;bottom:-22px;height:22px;border-left:2px solid var(--muted);}
.tr-items{text-align:left;font-size:.9em;margin-top:6px!important;}
/* compare */
.dg-compare{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:stretch;}
.cp-side{border-radius:12px;padding:10px 12px;}
.cp-side.l{background:var(--d6);border:1.5px solid var(--s6);}
.cp-side.r{background:var(--d5);border:1.5px solid var(--s5);}
.cp-side.l .cp-h{color:var(--s6);}.cp-side.r .cp-h{color:var(--s5);}
.cp-h{font-weight:800;margin-bottom:4px;}
.cp-vs{align-self:center;font-weight:800;background:var(--ink);color:var(--bg);border-radius:999px;padding:6px 10px;}
/* spectrum */
.dg-spec{padding:4px 4px 0;}
.sp-ends{display:flex;justify-content:space-between;font-weight:800;font-size:.95em;}
.sp-bar{height:14px;border-radius:999px;background:linear-gradient(90deg,var(--d2),var(--d4),var(--d1));border:1.5px solid var(--muted);margin:6px 0 0;}
.sp-marks{position:relative;height:var(--sph,70px);}
.sp-pin{position:absolute;top:-18px;transform:translateX(-50%);width:14px;height:14px;border-radius:50%;background:var(--k);border:2px solid var(--bg);}
.sp-lab{position:absolute;top:2px;width:24%;}
.sp-lab .dg-t{font-size:.85em;}
/* layers */
.dg-layers{display:grid;grid-template-columns:48% 1fr;gap:16px;align-items:center;}
.ly-wrap{position:relative;aspect-ratio:1/1;}
.ly-ring{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;background:var(--f);border:1.5px solid var(--k);}
.ly-h{position:absolute;left:50%;transform:translateX(-50%);font-weight:800;font-size:.82em;color:var(--k);white-space:nowrap;}
.ly-notes{list-style:none;padding:0!important;}.ly-notes li{margin:.35em 0;}
/* grid */
.dg-grid{display:grid;gap:8px;}
.gd-cell{background:var(--f);border:1.5px solid var(--k);border-radius:10px;padding:8px 10px;}
.gd-cell .dg-h{color:var(--k);}
/* bars */
.br-row{display:grid;grid-template-columns:30% 1fr;gap:10px;align-items:center;margin:6px 0;}
.br-lab{font-weight:700;text-align:right;}
.br-track{position:relative;height:26px;background:var(--soft);border-radius:6px;}
.br-fill{height:100%;background:var(--k);border-radius:6px;opacity:.85;}
.br-val{position:absolute;left:8px;top:50%;transform:translateY(-50%);font-weight:800;font-size:.88em;color:var(--ink);
  background:var(--bg);border-radius:4px;padding:0 5px;}
/* wheel */
.dg-wheel{position:relative;aspect-ratio:1/1;max-width:470px;margin:0 auto;}
.dg-wheel svg{position:absolute;inset:0;width:100%;height:100%;}
.wh-lab{position:absolute;transform:translate(-50%,-50%);text-align:center;font-size:.86em;line-height:1.3;width:22%;}
.wh-lab b{display:block;}.wh-lab span{color:var(--s1);font-weight:800;}
/* steps */
.dg-steps{display:grid;gap:6px;align-items:end;border-bottom:3px solid var(--muted);}
.stp-blk{background:var(--f);border:1.5px solid var(--k);border-bottom:0;border-radius:10px 10px 0 0;padding:8px 9px;}
.stp-blk .dg-h{color:var(--k);}
.stp-n{font-weight:800;font-size:1.4em;color:var(--k);line-height:1;}
/* scatter */
.dg-scatter{display:grid;grid-template-columns:74px 1fr;gap:6px;}
.sc-plot{position:relative;aspect-ratio:1.7/1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;
  border:1.5px solid var(--line);border-radius:10px;overflow:hidden;}
.sc-q{padding:6px 9px;font-weight:800;color:var(--muted);font-size:.86em;}
.sc-q.q0{background:var(--d4);}.sc-q.q1{background:var(--d5);}.sc-q.q2{background:var(--d6);}.sc-q.q3{background:var(--d2);}
.sc-q.q1{text-align:right;}.sc-q.q2,.sc-q.q3{display:flex;align-items:flex-end;}.sc-q.q3{justify-content:flex-end;}
.sc-pt{position:absolute;transform:translate(-50%,50%);display:flex;flex-direction:column;align-items:center;max-width:30%;}
.sc-pt i{width:14px;height:14px;border-radius:50%;background:var(--k);border:2px solid var(--bg);display:block;}
.sc-pt span{font-weight:700;font-size:.84em;background:var(--bg);border-radius:4px;padding:0 4px;text-align:center;line-height:1.35;}
.sc-x{display:flex;justify-content:space-between;font-size:.9em;color:var(--muted);border-top:2px solid var(--muted);padding-top:4px;}
/* equation */
.dg-eq{display:flex;flex-wrap:wrap;align-items:stretch;justify-content:center;gap:8px;}
.eq-part,.eq-res{flex:1 1 0;min-width:100px;text-align:center;}
.eq-op{display:flex;align-items:center;font-weight:800;font-size:1.6em;color:var(--muted);}
@media (max-width:560px){
  .dg-pyr{grid-template-columns:46% 1fr;}
  .dg-compare{grid-template-columns:1fr;}.cp-vs{justify-self:center;}
  .dg-layers{grid-template-columns:1fr;}
  .dg-flow.right{flex-direction:column;}.dg-flow.right .fl-arrow{transform:rotate(90deg);}
  figure.dgm{padding:12px 10px;font-size:.8em;}
}
@media print{
  figure.dgm{break-inside:avoid;page-break-inside:avoid;font-size:10.5pt;padding:4mm 4mm 3mm;}
  .dg-cycle{max-width:125mm;}   /* rust101: ไม่ให้วงจรกินครึ่งหน้า */
  .sc-plot{aspect-ratio:2.2/1;}
}
@media (prefers-color-scheme:dark){
  :root{--d1:#2a2a2a;--d2:#333333;--d3:#3c3c3c;--d4:#2e2e2e;--d5:#383838;--d6:#444444;
    --s1:#e6e6e6;--s2:#e6e6e6;--s3:#e6e6e6;--s4:#e6e6e6;--s5:#e6e6e6;--s6:#e6e6e6;}
  .ice-bot .dg-h,.ice-bot li{color:#eeeeee;}
  .ice-top{background:#222222;}.ice-bot{background:#333333;}
}
`;
