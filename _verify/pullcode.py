# ดึงบล็อก ```rust ทุกชิ้นจาก raw/chNN.md ไปสร้างโปรเจกต์ทดสอบใน _verify/chk/<chNN>_<k>/
# - บล็อกที่ขึ้นต้น "// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)" = ต้องคอมไพล์ไม่ผ่าน (kind=fail)
# - บล็อกที่ขึ้นต้น "// src/xxx.rs" = ไฟล์ของโปรเจกต์บท (รวมเป็นโปรเจกต์เดียวต่อบท ใช้ชิ้นสุดท้ายของแต่ละ path)
# - ที่เหลือ = ท่อนย่อย พยายามห่อให้คอมไพล์ได้ (kind=snip) ผลไม่ผ่านต้องดูด้วยคนก่อนสรุปว่าผิด
# ใช้: python extract.py ch05 ch06 ...  (ไม่ใส่ = ทุกบทที่มีไฟล์)
import io, os, re, sys, json, shutil, glob

ROOT = "D:/Project/rust101-ebook/"
OUT = ROOT + "_verify/chk/"
FAIL_MARK = "// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)"

DEPS = {
    "rand": 'rand = "0.10"',
    "clap": 'clap = { version = "4", features = ["derive"] }',
    "serde": 'serde = { version = "1", features = ["derive"] }',
    "serde_json": 'serde_json = "1"',
    "anyhow": 'anyhow = "1"',
    "thiserror": 'thiserror = "2"',
    "tokio": 'tokio = { version = "1", features = ["full"] }',
    "reqwest": 'reqwest = { version = "0.13", features = ["json"] }',
    "axum": 'axum = "0.8"',
    "rmcp": 'rmcp = { version = "3.12", features = ["server", "macros", "transport-io"] }',
    "schemars": 'schemars = "1"',
}

def deps_for(code):
    used = set()
    for name in DEPS:
        if re.search(rf"\b{name}::|use {name}\b|#\[{name}::|\b{name}\s*\{{", code):
            used.add(name)
    if "#[derive(" in code and ("Serialize" in code or "Deserialize" in code):
        used.add("serde")
    if "#[tokio::main]" in code:
        used.add("tokio")
    if "rmcp" in used:
        used |= {"schemars", "serde", "tokio", "anyhow"}
    if "Parser" in code and "clap" in code:
        used.add("clap")
    return used

def cargo_toml(name, used):
    lines = [f'[package]\nname = "{name}"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]']
    lines += [DEPS[d] for d in sorted(used)]
    return "\n".join(lines) + "\n"

def wrap_snippet(code):
    """ห่อท่อนย่อยให้เป็นไฟล์ main.rs"""
    has_main = re.search(r"\bfn main\s*\(", code)
    has_items = re.search(r"^(pub )?(fn|struct|enum|impl|trait|use|mod|type|const|static|#\[)", code, re.M)
    if has_main:
        return code
    if has_items:
        return "#![allow(dead_code, unused)]\n" + code + "\n\nfn main() {}\n"
    return "#![allow(dead_code, unused)]\nfn main() {\n" + code + "\n}\n"

def blocks(text):
    return re.findall(r"^```rust\n(.*?)^```", text, re.S | re.M)

chs = sys.argv[1:] or sorted(os.path.basename(p)[:-3] for p in glob.glob(ROOT + "raw/ch*.md"))
manifest = []
for ch in chs:
    p = ROOT + f"raw/{ch}.md"
    if not os.path.exists(p):
        continue
    text = io.open(p, encoding="utf-8").read()
    proj_files = {}
    for k, code in enumerate(blocks(text), 1):
        first = code.strip().splitlines()[0] if code.strip() else ""
        m = re.match(r"//\s*(src/[\w/]+\.rs)\s*$", first)
        # EACH=1: ตรวจทุกบล็อก src/main.rs แยกเป็นโปรแกรมของตัวเอง (บทที่แต่ละบล็อกเป็นโปรแกรมเต็ม)
        if m and not code.strip().startswith(FAIL_MARK) and not (os.environ.get("EACH") and m.group(1) == "src/main.rs"):
            proj_files[m.group(1)] = code
            continue
        kind = "fail" if code.strip().startswith(FAIL_MARK) else "snip"
        d = OUT + f"{ch}_{k:02d}/"
        shutil.rmtree(d, ignore_errors=True)
        os.makedirs(d + "src")
        src = code if kind == "fail" else wrap_snippet(code)
        io.open(d + "src/main.rs", "w", encoding="utf-8").write(src)
        io.open(d + "Cargo.toml", "w", encoding="utf-8").write(cargo_toml(f"{ch}_{k:02d}", deps_for(code)))
        manifest.append({"dir": f"{ch}_{k:02d}", "kind": kind, "ch": ch, "block": k})
    if proj_files:
        d = OUT + f"{ch}_proj/"
        shutil.rmtree(d, ignore_errors=True)
        allcode = "\n".join(proj_files.values())
        for path, code in proj_files.items():
            os.makedirs(os.path.dirname(d + path), exist_ok=True)
            io.open(d + path, "w", encoding="utf-8").write(code)
        if "src/main.rs" not in proj_files and "src/lib.rs" not in proj_files:
            io.open(d + "src/main.rs", "w", encoding="utf-8").write("fn main() {}\n")
        io.open(d + "Cargo.toml", "w", encoding="utf-8").write(cargo_toml(f"{ch}_proj", deps_for(allcode)))
        manifest.append({"dir": f"{ch}_proj", "kind": "proj", "ch": ch, "files": list(proj_files)})

json.dump(manifest, io.open(OUT + "manifest.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
# สคริปต์ที่รันใน Docker: proj/snip ต้อง cargo build ผ่าน · fail ต้องไม่ผ่าน
sh = ["cd /c", "export CARGO_TARGET_DIR=/t"]
for m in manifest:
    if m["kind"] == "fail":
        sh.append(f'out=$(cd {m["dir"]} && cargo build -q 2>&1); if [ $? -eq 0 ]; then echo "BAD {m["dir"]} (ควร error แต่ผ่าน)"; else echo "OK  {m["dir"]} fail $(echo "$out" | grep -o "error\\[E[0-9]*\\]" | head -1)"; fi')
    else:
        sh.append(f'out=$(cd {m["dir"]} && cargo build -q 2>&1); if [ $? -eq 0 ]; then echo "OK  {m["dir"]} {m["kind"]}"; else echo "BAD {m["dir"]} {m["kind"]}"; echo "$out" | grep -E "^(error|warning: unused)" -A6 | head -30 | sed "s/^/    /"; fi')
io.open(OUT + "run.sh", "w", encoding="utf-8", newline="\n").write("\n".join(sh) + "\n")
print(len(manifest), "units", {k: sum(1 for m in manifest if m["kind"] == k) for k in ("proj", "snip", "fail")})
