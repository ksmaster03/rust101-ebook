# รวมข้อเท็จจริงจาก _facts/{A,B,C,D}.md + โค้ดต้นแบบ _brief_code.md เป็น facts/chNN.md รายบท และ _refs.md (รายการแหล่ง)
import io, re, os

P = "D:/Project/rust101-ebook/"
os.makedirs(P + "facts", exist_ok=True)

def rd(p):
    return io.open(p, encoding="utf-8").read()

def sections(text):
    """แยกไฟล์ตามหัวข้อ ## คืน dict ชื่อหัวข้อ -> เนื้อหา"""
    out = {}
    parts = re.split(r"^## (.+)$", text, flags=re.M)
    for i in range(1, len(parts), 2):
        out[parts[i].strip()] = parts[i + 1].strip()
    return out

SRC = {k: sections(rd(P + f"_facts/{k}.md")) for k in "ABCD"}
NAMES = {"A": "ภาษา Rust", "B": "ระบบนิเวศ crate", "C": "Claude กับ Rust", "D": "เคสจริง"}

def pick(sec, pred):
    return [(k, v) for k, v in sec.items() if pred(k)]

# ---- โค้ดต้นแบบ ----
code = rd(P + "_brief_code.md")
code_head, *code_parts = re.split(r"^(### 6\.0\.\d+ .+)$", code, flags=re.M)
code_secs = [(code_parts[i], code_parts[i + 1]) for i in range(0, len(code_parts), 2)]
CODE_MAP = {
    "6.0.1": [3, 13], "6.0.3": [5, 9, 11, 12], "6.0.4": [6], "6.0.5": [13, 14, 17],
    "6.0.6": [15], "6.0.7": [16], "6.0.8": [18], "6.0.9": [19],
}

def code_for(n):
    out = [code_head.strip()]
    for title, body in code_secs:
        num = re.search(r"6\.0\.\d+", title).group(0)
        if num == "6.0.2":
            # error รายตัว: เลือกเฉพาะชิ้นที่ป้ายระบุบทนี้ (หรือบทที่ 7/8 เป็นพื้นฐานที่บท 17 ใช้อ้าง)
            pieces = re.split(r"\n(?=\*\*[a-z0-9_]+\*\* \()", body)
            intro, rest = pieces[0], pieces[1:]
            keep = [x for x in rest if re.search(rf"\(บทที่ {n}\b", x) or (n in (4, 17) and re.search(r"\(บทที่ [78]\b", x))]
            if keep:
                out.append(title + "\n" + intro + "\n" + "\n".join(keep))
            continue
        if n in CODE_MAP.get(num, []):
            out.append(title + "\n" + body)
    return "\n\n".join(out)

common_keys = lambda k: k.startswith("ทั่วไป")
caution_keys = lambda k: k.startswith("ข้อควรระวัง")
ban_keys = lambda k: k.startswith("ห้ามใช้")

for n in range(1, 21):
    tag = f"ch{n:02d}"
    buf = [f"# คลังข้อเท็จจริงของบทที่ {n} ({tag})\n",
           "ใช้ได้เฉพาะข้อในไฟล์นี้และใน BRIEF · ป้ายในวงเล็บเหลี่ยมต้องเคารพ (ดู WRITER-PROMPT) · รหัสไฟล์และหัวข้อในไฟล์นี้ห้ามหลุดเข้าเล่ม\n"]
    buf.append("## ข้อเท็จจริงเฉพาะบทนี้\n")
    found = False
    for k in "ABCD":
        for key, body in pick(SRC[k], lambda x: re.match(rf"{tag}\b", x)):
            buf.append(f"### จากคลัง{NAMES[k]}\n{body}\n")
            found = True
        # ข้อที่ไฟล์อื่นบอกว่า "ใช้ได้ใน chNN ด้วย"
        extra = []
        for key, body in SRC[k].items():
            if re.match(r"ch\d\d", key) and not key.startswith(tag):
                for line in body.split("\n- "):
                    if re.search(rf"ใช้ได้ใน[^)]*{tag}", line):
                        extra.append("- " + line.lstrip("- ").strip())
        if extra:
            buf.append(f"### ข้อที่ใช้ร่วมกับบทอื่น (คลัง{NAMES[k]})\n" + "\n".join(extra) + "\n")
            found = True
    if not found:
        buf.append("(ไม่มีข้อเฉพาะ ใช้ข้อทั่วไปข้างล่าง)\n")
    buf.append("## โค้ดต้นแบบที่ตรวจแล้ว (ข้อ 6.0)\n")
    buf.append(code_for(n) + "\n")
    buf.append("## ข้อทั่วไป (ทุกบทใช้ได้)\n")
    for k in "ABCD":
        for key, body in pick(SRC[k], common_keys):
            buf.append(f"### คลัง{NAMES[k]}\n{body}\n")
    buf.append("## ข้อควรระวังที่ writer ต้องรู้\n")
    for k in "ABCD":
        for key, body in pick(SRC[k], caution_keys):
            buf.append(f"### คลัง{NAMES[k]}\n{body}\n")
    buf.append("## ห้ามใช้ / ยังไม่ยืนยัน (ห้ามเขียนลงเล่ม)\n")
    for k in "ABCD":
        for key, body in pick(SRC[k], ban_keys):
            buf.append(f"### คลัง{NAMES[k]}\n{body}\n")
    text = "\n".join(buf)
    io.open(P + f"facts/{tag}.md", "w", encoding="utf-8").write(text)
    print(tag, len(text.encode("utf-8")))

# ---- รายการแหล่ง ----
refs, seen = [], set()
for k in "ABCD":
    for key, body in pick(SRC[k], lambda x: x.startswith("แหล่งทั้งหมด")):
        for line in body.splitlines():
            m = re.search(r"https?://\S+", line)
            if not m:
                continue
            url = m.group(0).rstrip(").,")
            if url in seen:
                continue
            seen.add(url)
            refs.append(line.strip())
io.open(P + "_refs.md", "w", encoding="utf-8").write("\n".join(refs) + "\n")
print("refs", len(refs))
