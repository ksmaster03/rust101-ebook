# ประกอบท่อนโค้ดย่อยที่ต้องวางต่อจากโค้ดข้างบน (pullcode แยกบล็อกแล้ว error เท็จ) เป็นโปรแกรมเต็ม
# ผลลง _verify/chk/<ชื่อ>_c/ + run_c.sh · ต้องรัน `EACH=1 python _verify/pullcode.py ch09 ch13 ch15 ch16 ch18` ก่อน
import io, os, re, shutil

ROOT = "D:/Project/rust101-ebook/"
CHK = ROOT + "_verify/chk/"

def blocks(ch):
    t = io.open(ROOT + f"raw/{ch}.md", encoding="utf-8").read()
    return re.findall(r"^```rust\n(.*?)^```", t, re.S | re.M)

def strip_main(code):
    """ตัดตั้งแต่ fn main (รวม #[tokio::main] ที่อยู่เหนือ) จนจบไฟล์"""
    i = code.index("fn main")
    j = code.rfind("#[tokio::main]", 0, i)
    if j != -1 and code[j:i].strip() in ("#[tokio::main]", "#[tokio::main]\nasync"):
        i = j
    elif code[:i].endswith("async "):
        i -= len("async ")
    return code[:i]

def make(name, files, toml_from):
    d = CHK + name + "/"
    shutil.rmtree(d, ignore_errors=True)
    for path, code in files.items():
        os.makedirs(os.path.dirname(d + path), exist_ok=True)
        io.open(d + path, "w", encoding="utf-8", newline="\n").write(code)
    shutil.copy(CHK + toml_from + "/Cargo.toml", d + "Cargo.toml")
    t = io.open(d + "Cargo.toml", encoding="utf-8").read().replace(f'name = "{toml_from}"', f'name = "{name}"')
    io.open(d + "Cargo.toml", "w", encoding="utf-8").write(t)
    return name

units = []
b9 = blocks("ch09")
# ch09 ท่อน 2: วาง impl ต่อจาก struct แล้วแทน main เดิม
units.append(make("ch09_02_c", {"src/main.rs": strip_main(b9[0]) + b9[1]}, "ch09_01"))
# ch09 ท่อน 3: ติด #[derive(Debug)] เหนือ enum Category และ struct Expense + impl เดิม + main ใหม่
base = strip_main(b9[0]).replace("enum Category", "#[derive(Debug)]\nenum Category").replace("struct Expense", "#[derive(Debug)]\nstruct Expense")
units.append(make("ch09_03_c", {"src/main.rs": base + strip_main(b9[1]) + b9[2]}, "ch09_01"))

# ch15 ท่อน 5: แทนตั้งแต่ let mut tasks ถึงก่อน println!("ใช้เวลารวม
b15 = blocks("ch15")
m = b15[3]
i = m.index("    let mut tasks")
j = m.index('    println!("ใช้เวลารวม')
units.append(make("ch15_05_c", {"src/main.rs": m[:i] + b15[4] + m[j:]}, "ch15_04"))

# ch16 ท่อน 2: ต้องมี src/expense.rs จากบท 13
b13 = blocks("ch13")
exp = [b for b in b13 if b.startswith("// src/expense.rs")][-1]
b16 = blocks("ch16")
units.append(make("ch16_02_c", {"src/main.rs": b16[1], "src/expense.rs": exp}, "ch16_02"))

# ch18 ท่อน 2: แทนบรรทัดคำถามเดิมใน main
b18 = blocks("ch18")
m = b18[0]
old = '    let answer = ask(&client, &api_key, "อธิบาย ownership ของ Rust ใน 3 ประโยค").await?;\n'
assert old in m
frag = "".join("    " + l + "\n" for l in b18[1].splitlines() if l.strip() and not l.startswith("//"))
new = frag + "    let answer = ask(&client, &api_key, &prompt).await?;\n"
units.append(make("ch18_02_c", {"src/main.rs": m.replace(old, new)}, "ch18_01"))

sh = ["cd /c", "export CARGO_TARGET_DIR=/t"]
for u in units:
    sh.append(f'out=$(cd {u} && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  {u}"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD {u}"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi')
io.open(CHK + "run_c.sh", "w", encoding="utf-8", newline="\n").write("\n".join(sh) + "\n")
print(units)
