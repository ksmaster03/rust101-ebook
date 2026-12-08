# รอบ 2: ประกอบท่อนย่อยของบท 5 10 12 13 14 19 เป็นโปรแกรมเต็ม (ต้องรัน EACH=1 pullcode.py กับบทเหล่านี้ก่อน)
import io, os, re, shutil

ROOT = "D:/Project/rust101-ebook/"
CHK = ROOT + "_verify/chk/"
src = io.open(ROOT + "_verify/pullcode.py", encoding="utf-8").read()
exec(src.split("def blocks")[0])  # ได้ DEPS deps_for cargo_toml

def blocks(ch):
    t = io.open(ROOT + f"raw/{ch}.md", encoding="utf-8").read()
    return re.findall(r"^```rust\n(.*?)^```", t, re.S | re.M)

def strip_main(code):
    i = code.index("fn main")
    head = code[:i]
    head = re.sub(r"(#\[tokio::main\]\s*)?(async\s+)?$", "", head)
    return head

def make(name, files):
    d = CHK + name + "/"
    shutil.rmtree(d, ignore_errors=True)
    for path, code in files.items():
        os.makedirs(os.path.dirname(d + path), exist_ok=True)
        io.open(d + path, "w", encoding="utf-8", newline="\n").write(code)
    io.open(d + "Cargo.toml", "w", encoding="utf-8").write(cargo_toml(name, deps_for("\n".join(files.values()))))
    return name

units = []
b5 = blocks("ch05")
units.append(make("ch05_05_c", {"src/main.rs": "const RATE_PER_HOUR: i64 = 300;\n\n" + b5[4] + "\nfn main() {\n    println!(\"{}\", repair_bill(1200, 2));\n}\n"}))

b10 = blocks("ch10")
full = b10[3] + b10[4] + b10[5]
units.append(make("ch10_06_c", {"src/main.rs": full}))
units.append(make("ch10_07_c", {"src/main.rs": strip_main(full) + b10[6]}))

b12 = blocks("ch12")
units.append(make("ch12_06_c", {"src/main.rs": strip_main(b12[0]) + b12[5]}))

b13 = blocks("ch13")
exp = b13[0] + "\n" + b13[3]  # เทสต์ต่อท้าย expense.rs
store = b13[1]
units.append(make("ch13_c", {"src/main.rs": b13[2], "src/expense.rs": exp, "src/store.rs": store}))
units.append(make("ch14_c", {"src/main.rs": blocks("ch14")[0], "src/expense.rs": exp, "src/store.rs": store}))
units.append(make("ch19_c", {"src/main.rs": blocks("ch19")[0], "src/expense.rs": exp, "src/store.rs": store}))

sh = ["cd /c", "export CARGO_TARGET_DIR=/t"]
for u in units:
    sh.append(f'out=$(cd {u} && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  {u}"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD {u}"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi')
sh.append('echo "##### ch05_05_c run"; /t/debug/ch05_05_c')
sh.append('echo "##### ch10_06_c run"; /t/debug/ch10_06_c')
sh.append('echo "##### ch10_07_c run"; /t/debug/ch10_07_c')
sh.append('echo "##### ch12_06_c run"; /t/debug/ch12_06_c')
sh.append('echo "##### ch13 test"; (cd ch13_c && cargo test -q 2>&1 | grep -E "test result|panicked|FAILED|failures" )')
io.open(CHK + "run_c2.sh", "w", encoding="utf-8", newline="\n").write("\n".join(sh) + "\n")
print(units)
