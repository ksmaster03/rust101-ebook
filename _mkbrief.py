# ประกอบ BRIEF.md = head + outline + tail (ข้อ 6, 8) + ข้อ 7 จาก _refs.md
import io, re
P = "D:/Project/rust101-ebook/"
rd = lambda p: io.open(P + p, encoding="utf-8").read().rstrip() + "\n"
refs = [re.sub(r"\s*\[[^\]]*\]", "", l) for l in rd("_refs.md").splitlines() if l.strip()]
sec7 = "\n---\n\n## 7. รายการอ้างอิง (บทที่ 20 คัดลอกทั้งหมดไปไว้ท้ายเล่ม)\n\n" + "\n".join(refs) + "\n"
brief = rd("_brief_head.md") + "\n" + rd("_brief_outline.md") + rd("_brief_tail.md")
assert "\n---\n\n## 8. " in brief
brief = brief.replace("\n---\n\n## 8. ", sec7 + "\n---\n\n## 8. ", 1)
io.open(P + "BRIEF.md", "w", encoding="utf-8").write(brief)
print(len(brief.encode()), "bytes", brief.count("\n"), "lines", "refs", len(refs))

# บทที่ 19 ไม่มีเคสจากคลังเคสจริง: ชี้ให้ใช้ข้อเท็จจริงของ rmcp เป็นเคส
p19 = P + "facts/ch19.md"
s = io.open(p19, encoding="utf-8").read()
note = ("\n## เคสจริงของบทนี้ (คำสั่งจาก main session)\n"
        "คลังเคสจริงไม่มีเคสบริษัทที่ใช้ MCP ด้วย Rust ให้ใช้ข้อเท็จจริงของ crate rmcp เป็นเคสแทน: "
        "เป็น SDK ภาษา Rust ทางการของ MCP (อยู่ใน organization modelcontextprotocol) ยอดดาวน์โหลดและจังหวะออกรุ่นตามที่คลังระบุ "
        "พร้อมบอกว่าเป็นตัวเลขจาก crates.io ณ 8 ธันวาคม 2569 ห้ามแต่งเคสบริษัท\n")
if "เคสจริงของบทนี้ (คำสั่งจาก main session)" not in s:
    s = s.replace("## โค้ดต้นแบบที่ตรวจแล้ว", note + "\n## โค้ดต้นแบบที่ตรวจแล้ว", 1)
    io.open(p19, "w", encoding="utf-8").write(s)
