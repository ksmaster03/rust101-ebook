# ประกอบ BRIEF ข้อ 6.0 (โค้ดต้นแบบที่คอมไพล์และรันผ่านแล้ว + ข้อความ error จริง) จากไฟล์ใน _verify
import io, re

W = "D:/Project/rust101-ebook/_verify/ws/"
E = "D:/Project/rust101-ebook/_verify/errs/"

def rd(p):
    return io.open(p, encoding="utf-8").read().rstrip("\n")

def block(lang, text):
    return f"```{lang}\n{text}\n```\n"

log2 = rd(E + "_run2.log")
log3 = rd(E + "_run3.log")

def err_section(name):
    m = re.search(r"----- " + name + r"\n(.*?)(?=\n----- |\Z)", log2, re.S)
    return m.group(1).rstrip()

out = []
A = out.append
A("## 6.0 โค้ดต้นแบบที่ตรวจแล้ว (คอมไพล์และรันจริงใน Docker `rust:latest` = rustc 1.100.1, cargo 1.100.1, edition 2024 เมื่อ 8 ธ.ค. 2569)\n")
A("ทดสอบบน Linux (Docker) เท่านั้น ยังไม่ได้ทดสอบบน Windows/macOS จริง\n")
A("รุ่น crate ที่ Cargo เลือกจริง: rand 0.10.4 · clap 4.6.10 · serde 1.0.229 · serde_json 1.0.157 · anyhow 1.0.105 · "
  "tokio 1.54.1 · reqwest 0.13.5 · axum 0.8.9 · rmcp 3.12.1 · schemars 1.2.3\n")
A("โค้ดผ่าน `cargo fmt` และ `cargo clippy` แล้ว · เทสต์ของ tangnote ผ่าน 3 จาก 3\n")

A("\n### 6.0.1 ผลจริงของคำสั่ง cargo พื้นฐาน (บทที่ 3, 13)\n")
seg = log3.split("== clippy tangnote")[0]
A(block("text", seg.replace("== ", "# ")))
A("หมายเหตุ: บรรทัด `Running unittests ...` มีพาธยาวที่ต่างกันในแต่ละเครื่อง ในเล่มให้ย่อเป็น `Running unittests src/main.rs (...)` "
  "· ไฟล์ release ของ hello_rust บน Linux ขนาด 445,032 ไบต์ (ใช้เป็นตัวอย่างได้ แต่ต้องบอกว่าวัดบน Linux และต่างกันตามระบบ)\n")

A("\n### 6.0.2 ข้อความ error ของคอมไพเลอร์ (ของจริงทั้งหมด ใช้ได้ทุกบท)\n")
A("ไฟล์ต้นทางอยู่ใน `_verify/errs/` คอมไพล์ด้วย `rustc --edition 2024` ในเล่มให้เขียนเหมือนรันผ่าน `cargo run` "
  "**ในเล่มให้ยกเฉพาะตั้งแต่บรรทัด `error[Exxxx]` จนจบบล็อก help ตัดบรรทัด `error: aborting ...` และ `For more information ...` ท้ายออก** "
  "(เพราะ cargo พิมพ์บรรทัดท้ายต่างจาก rustc) ส่วน warning ที่ไม่เกี่ยวตัดได้ "
  "(คอมไพล์ในชื่อ src/main.rs และนับบรรทัดคอมเมนต์ \"ตั้งใจ\" แล้ว เลขบรรทัดจึงตรงกับโค้ดที่ยกมา ถ้าตัดหรือเพิ่มบรรทัดต้องแก้เลขในข้อความ error ให้ตรง)\n")
for name, desc in [
    ("e0382", "บทที่ 7: ย้ายค่า String แล้วใช้ตัวเดิม"),
    ("e0382_fn", "บทที่ 7: ส่ง String เข้าฟังก์ชันแล้วใช้ต่อ"),
    ("e0499", "บทที่ 8: ยืมแบบแก้ไขได้สองครั้งพร้อมกัน"),
    ("e0502", "บทที่ 8: ถือ reference ไว้แล้ว push เข้า Vec"),
    ("e0106", "บทที่ 8: คืน reference ของค่าที่ตายไปแล้ว (dangling)"),
    ("e0384", "บทที่ 5: แก้ค่าตัวแปรที่ไม่มี mut"),
    ("e0308", "บทที่ 5: ชนิดไม่ตรง"),
    ("e0004", "บทที่ 9: match ไม่ครบทุกกรณี"),
    ("e0373", "บทที่ 15: thread::spawn โดยไม่มี move"),
    ("panic_unwrap", "บทที่ 10: unwrap กับ Err ทำให้โปรแกรมล้ม (exit code 101)"),
    ("panic_index", "บทที่ 11: index เกินขนาด Vec (exit code 101)"),
]:
    src = rd(E + name + ".rs")
    A(f"\n**{name}** ({desc})\n")
    A(block("rust", src))
    A(block("text", err_section(name)))
A("\n**threads_ok** (บทที่ 15: แก้ด้วย move และนับร่วมกันด้วย Arc + Mutex)\n")
A(block("rust", rd(E + "threads_ok.rs")))
A(block("text", err_section("threads_ok")))
A("**สังเกต (ใช้ในมุมนักพัฒนาได้):** `{:?}` พิมพ์ข้อความไทยแล้วสระบนและวรรณยุกต์กลายเป็นรหัส เช่น `ผ\\u{e31}ดไทย` "
  "เพราะ Debug หนีอักขระที่เป็นเครื่องหมายประกอบ จะแสดงข้อความไทยให้คนอ่านต้องใช้ `{}` หรือวนพิมพ์ทีละตัว\n")
A("**สังเกตเรื่องจัดคอลัมน์:** `{:<12}` นับเป็นจำนวนอักขระ ข้อความไทยที่มีสระบนล่างจึงดูไม่ตรงคอลัมน์ โค้ด tangnote จึงไม่จัดคอลัมน์ชื่อรายการ\n")

A("\n### 6.0.3 โค้ดย่อยของบทที่ 5, 9, 11, 12 (โปรเจกต์ basics) และผลรัน\n")
A(block("rust", rd(W + "basics/src/main.rs")))
m = re.search(r"== basics\n(.*?)\n== guess", rd(E + "../ws/run1.out") if False else "", re.S)
A(block("text", "ค่าซ่อมรวม 1050\nx ข้างใน 12\nx ข้างนอก 6\n500 6.4 ก\nกาแฟราคา 65\nไม่มีชาไทย\n[1250, 65] 1407 [100, 84, 2500, 130]\n2\n- กาแฟแก้วเล็ก\n- กาแฟแก้วใหญ่\nSome(9) None\n1250 บาท"))
A("clippy เตือน `useless use of vec!` ที่ `let amounts = vec![...]` (ไม่ได้แก้ค่าทีหลัง ใช้ array ก็พอ) ในบทที่ 11 ใช้ Vec ได้เพราะกำลังสอน Vec\n")

A("\n### 6.0.4 guess_number (บทที่ 6)\n")
A(block("toml", rd(W + "guess_number/Cargo.toml")))
A(block("rust", rd(W + "guess_number/src/main.rs")))
A("ผลรันจริงเมื่อป้อน abc, 50, 25, 75 (เลขลับสุ่มทุกครั้ง):\n")
A(block("text", "ทายเลข 1 ถึง 100\nพิมพ์ตัวเลขที่ทาย:\nต้องเป็นตัวเลขนะ\nพิมพ์ตัวเลขที่ทาย:\nมากไป\nพิมพ์ตัวเลขที่ทาย:\nน้อยไป\nพิมพ์ตัวเลขที่ทาย:\nมากไป"))
A("- rand 0.10: ฟังก์ชัน `rand::random_range(1..=100)` ไม่ต้อง use trait ใด (ง่ายสุดสำหรับมือใหม่) · แบบที่ตำรา Rust ทางการใช้คือ `rand::rng().random_range(1..=100)` ต้องมี `use rand::RngExt;` (หรือ `use rand::prelude::*;`) ทั้งสองแบบคอมไพล์ผ่าน\n"
  "- **ชื่อเก่าที่ AI มักเขียนผิด:** `rand::thread_rng()` และ `gen_range` ใช้ไม่ได้แล้วใน rand 0.9 ขึ้นไป · trait `Rng` เปลี่ยนชื่อเป็น `RngExt` ใน 0.10\n"
  "- ฟังก์ชัน `alt()` ท้ายไฟล์มีไว้ทดสอบเท่านั้น ไม่ต้องใส่ในเล่ม · บรรทัด `if guess.is_empty()` กันลูปไม่จบเมื่อ stdin ปิด ใส่ในเล่มได้หรือตัดได้\n")

A("\n### 6.0.5 tangnote (บทที่ 13 และ 14) ไฟล์เต็ม\n")
A(block("toml", rd(W + "tangnote/Cargo.toml")))
for f in ["expense.rs", "store.rs", "main.rs"]:
    A(block("rust", rd(W + "tangnote/src/" + f)))
A("บทที่ 13 ใช้ expense.rs + store.rs + main.rs แบบที่ยังไม่มี clap (เขียน main ทดลองเพิ่มรายการแล้วบันทึก) · บทที่ 14 ใส่ clap ตามไฟล์ main.rs ข้างบน\n")
A("ผลรันจริง:\n")
A(block("text", """$ tangnote add "ข้าวมันไก่" 50 --category food
บันทึกรายการที่ 1 แล้ว
$ tangnote add "รถไฟฟ้า" 42 --category transport
บันทึกรายการที่ 2 แล้ว
$ tangnote add "ค่าไฟ" 1250 --category bills
บันทึกรายการที่ 3 แล้ว
$ tangnote add "กาแฟ" 65 --category อาหาร
บันทึกรายการที่ 4 แล้ว
$ tangnote list
1. ข้าวมันไก่ 50 บาท (อาหาร)
2. รถไฟฟ้า 42 บาท (เดินทาง)
3. ค่าไฟ 1250 บาท (บิล)
4. กาแฟ 65 บาท (อาหาร)
$ tangnote summary
บิล: 1250
อาหาร: 115
เดินทาง: 42
$ tangnote add "หวย" 80 --category lotto
error: invalid value 'lotto' for '--category <CATEGORY>': ไม่รู้จักหมวด 'lotto'

For more information, try '--help'.
$ tangnote --help
tangnote: จดรายจ่ายประจำวันจากหน้าจอ terminal

Usage: tangnote <COMMAND>

Commands:
  add      เพิ่มรายจ่ายใหม่
  list     แสดงรายการทั้งหมด
  summary  สรุปยอดตามหมวด
  help     Print this message or the help of the given subcommand(s)

Options:
  -h, --help     Print help
  -V, --version  Print version
$ tangnote add --help
เพิ่มรายจ่ายใหม่

Usage: tangnote add [OPTIONS] <TITLE> <AMOUNT>

Arguments:
  <TITLE>   ชื่อรายการ เช่น ข้าวมันไก่
  <AMOUNT>  จำนวนเงิน (บาท)

Options:
      --category <CATEGORY>  หมวด: food, transport, shopping, bills, other [default: other]
  -h, --help                 Print help"""))
A("ไฟล์ tangnote.json ที่ได้ (ต้นไฟล์):\n")
A(block("json", '[\n  {\n    "id": 1,\n    "title": "ข้าวมันไก่",\n    "amount": 50,\n    "category": "Food"\n  },'))
A("- ในเล่มให้รันผ่าน `cargo run -- add ...` ก่อน แล้วค่อยสอน `cargo install --path .` เพื่อเรียกด้วยชื่อ `tangnote` ตรง ๆ (ทั้งสองคำสั่งเป็นของ cargo มาตรฐาน)\n"
  "- ลำดับบรรทัดของ summary เรียงตามยอดมากไปน้อย (`sort_by_key` + `Reverse`) เพราะ HashMap ไม่มีลำดับ\n"
  "- clippy เคยเตือนโค้ดเวอร์ชันแรก `rows.sort_by(|a, b| b.1.cmp(&a.1));` ว่า `consider using sort_by_key` (lint `clippy::unnecessary_sort_by`) และเสนอ `rows.sort_by_key(|a| std::cmp::Reverse(a.1));` ใช้เป็นตัวอย่างในบทที่ 17 ได้ (hook รัน clippy แล้ว Claude แก้ตาม)\n"
  "- `cargo fmt` จะจัด struct literal ยาวให้ขึ้นบรรทัดละฟิลด์ (เห็นในไฟล์ข้างบน)\n")
A("ผลเทสต์จริง:\n")
A(block("text", "running 3 tests\ntest expense::tests::parse_unknown_category ... ok\ntest expense::tests::parse_known_category ... ok\ntest expense::tests::total_food ... ok\n\ntest result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s"))

A("\n### 6.0.6 fetch_many (บทที่ 15)\n")
A(block("toml", rd(W + "fetch_many/Cargo.toml")))
A(block("rust", rd(W + "fetch_many/src/main.rs")))
A("ผลรันจริง (ลำดับและเวลาเปลี่ยนทุกครั้ง เพราะงานไหนเสร็จก่อนพิมพ์ก่อน):\n")
A(block("text", "https://doc.rust-lang.org/book/ ขนาด 22496 ไบต์\nhttps://www.rust-lang.org ขนาด 18595 ไบต์\nhttps://crates.io ขนาด 667 ไบต์\nใช้เวลารวม 1.046840163s"))
A("- reqwest 0.13 ไม่เปิด feature อะไรเพิ่มก็ใช้ `.text()` ได้ · `.json()` ต้องเปิด feature `json` (ใช้ในบทที่ 18)\n"
  "- reqwest 0.13 ใช้ rustls + aws-lc เป็นค่าเริ่มต้น บน Windows ต้องมี C compiler (MSVC Build Tools ที่ติดตั้งในบทที่ 3 อยู่แล้ว) ส่วน NASM เอกสาร aws-lc-rs บอกว่ามีไฟล์สำเร็จรูปสำรองไว้ ยังไม่ได้ทดสอบบน Windows จริง ห้ามเขียนว่า \"ต้องติดตั้ง NASM\" เป็นข้อบังคับ ให้เขียนเป็นทางแก้ถ้า build ล้ม\n")

A("\n### 6.0.7 tangnote_web (บทที่ 16)\n")
A(block("toml", rd(W + "tangnote_web/Cargo.toml")))
A(block("rust", rd(W + "tangnote_web/src/main.rs")))
A("`src/expense.rs` คัดลอกจาก tangnote (ถ้าไม่ได้ใช้ `parse_category` คอมไพเลอร์จะเตือน `function parse_category is never used` เป็น warning ไม่ใช่ error)\n")
A("ผลทดสอบจริงด้วย curl:\n")
A(block("text", """$ curl -X POST localhost:3000/expenses -H 'content-type: application/json' -d '{"title":"ข้าวมันไก่","amount":50,"category":"Food"}'
{"id":1,"title":"ข้าวมันไก่","amount":50,"category":"Food"}            (สถานะ 201)
$ curl -X POST ... -d '{"title":"x","amount":-1,"category":"Food"}'
(ไม่มีเนื้อหา สถานะ 400)
$ curl localhost:3000/expenses
[{"id":1,"title":"ข้าวมันไก่","amount":50,"category":"Food"},{"id":2,"title":"รถไฟฟ้า","amount":42,"category":"Transport"},{"id":3,"title":"กาแฟ","amount":65,"category":"Food"}]
$ curl localhost:3000/summary
{"เดินทาง":42,"อาหาร":115}"""))
A("- axum 0.8: path parameter เขียน `/{id}` ไม่ใช่ `/:id` (แบบเก่า panic ตอนเริ่มโปรแกรม) · โค้ดต้นแบบยังไม่มี path parameter ถ้าบทจะสอน `GET /expenses/{id}` ให้ใช้ `axum::extract::Path` และวงเล็บปีกกา\n"
  "- `axum::serve(listener, app).await?` ใช้ `?` ได้เพราะ 0.8 คืน `io::Result` · ห้ามคัด README จาก branch main ของ axum (เป็น 0.9 ที่ยังไม่ออก)\n"
  "- บน Windows PowerShell `curl` เป็น alias ของ Invoke-WebRequest ในบางรุ่น ให้แนะนำ `curl.exe` (ข้อนี้เป็นความรู้ทั่วไป ไม่ได้ทดสอบในรอบนี้ ถ้าจะเขียนให้เขียนแบบมีเงื่อนไข)\n")

A("\n### 6.0.8 ask_claude (บทที่ 18)\n")
A(block("toml", rd(W + "ask_claude/Cargo.toml")))
A(block("rust", rd(W + "ask_claude/src/main.rs")))
A("ผลรันจริง (ไม่ได้ใช้คีย์จริง จึงไม่มีคำตอบจากโมเดล ห้ามแต่งคำตอบของ Claude เป็นผลลัพธ์ในเล่ม ให้บอกเป็นคำว่าจะได้คำอธิบายกลับมา):\n")
A(block("text", """$ cargo run
Error: ยังไม่ได้ตั้งตัวแปร ANTHROPIC_API_KEY

Caused by:
    environment variable not found
$ ANTHROPIC_API_KEY=sk-invalid cargo run
Error: API ตอบกลับ 401 Unauthorized: {"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"},"request_id":"req_..."}"""))
A("- ไม่มี temperature / top_p / top_k ใน body เพราะ API version 2026-10-21 ลบออกแล้ว (ส่งไปจะได้ 400)\n"
  "- ตั้งคีย์บน Windows PowerShell: `$env:ANTHROPIC_API_KEY = \"...\"` (มีผลเฉพาะหน้าต่างนั้น) บน macOS/Linux: `export ANTHROPIC_API_KEY=...` ห้ามพิมพ์คีย์จริงในเล่ม ใช้ `sk-ant-...` แทน\n"
  "- `unwrap_or_default()` ใช้ได้ (ไม่ใช่ `.unwrap()`) เพราะไม่ล้มโปรแกรม\n")

A("\n### 6.0.9 tangnote_mcp (บทที่ 19)\n")
A(block("toml", rd(W + "tangnote_mcp/Cargo.toml")))
A(block("rust", rd(W + "tangnote_mcp/src/main.rs")))
A("`src/expense.rs` และ `src/store.rs` คัดลอกจาก tangnote ทั้งไฟล์\n")
A("ผลทดสอบจริง (ส่ง JSON-RPC ทาง stdin เหมือนที่ Claude Code ทำ):\n")
A(block("text", """(stderr) tangnote_mcp ใช้ไฟล์ /tmp/mcp/tangnote.json
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"rmcp","version":"3.12.1"}}}
{"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"add_expense","description":"เพิ่มรายจ่ายใหม่ลงไฟล์ tangnote.json","inputSchema":{...,"properties":{"amount":{"description":"จำนวนเงินเป็นบาท ต้องมากกว่า 0","format":"int64","type":"integer"},"category":{...},"title":{...}},"required":["title","amount","category"],"type":"object"}},{"name":"summary","description":"สรุปยอดรายจ่ายแยกตามหมวด","inputSchema":{"properties":{},"type":"object"}}]}}
{"jsonrpc":"2.0","id":5,"result":{"content":[{"type":"text","text":"จำนวนเงินต้องมากกว่า 0"}],"isError":true}}
{"jsonrpc":"2.0","id":4,"result":{"content":[{"type":"text","text":"ยังไม่มีรายการ"}],"isError":false}}
{"jsonrpc":"2.0","id":3,"result":{"content":[{"type":"text","text":"บันทึกรายการที่ 1 แล้ว"}],"isError":false}}"""))
A("- คอมเมนต์ `///` บนฟิลด์ของ `AddExpenseParams` กลายเป็น `description` ใน inputSchema ที่ Claude เห็น (ยืนยันจากผลข้างบน) จึงควรเขียนให้ชัด\n"
  "- เครื่องมือที่คืน `Err(...)` จะส่ง `isError: true` กลับไปให้ Claude อ่านเหตุผลได้ ไม่ทำให้ server ล้ม\n"
  "- **คำขอถูกประมวลผลพร้อมกัน:** ในการทดสอบส่ง add (id 3) แล้วตามด้วย summary (id 4) ทันที คำตอบของ summary กลับมาก่อนและยังไม่เห็นรายการใหม่ "
  "ใช้ในมุมนักพัฒนาได้: ถ้าให้ Claude เรียกหลายเครื่องมือติดกัน ข้อมูลในไฟล์อาจยังไม่อัปเดต งานจริงควรใช้ Mutex หรือฐานข้อมูล\n"
  "- การทดสอบนี้ส่ง `initialize` แบบ protocolVersion 2025-06-18 ซึ่ง rmcp 3.12.1 ยังรองรับ (spec ใหม่ 2026-07-28 เลิก handshake นี้แล้ว) ในเล่มจึงไม่ควรสอน JSON-RPC ทีละบรรทัด ให้ยกแค่ผล tools/list และ tools/call เพื่อให้เห็นภาพ\n"
  "- server ใช้ `eprintln!` เท่านั้น ห้าม `println!` (stdout เป็นช่องคุย MCP)\n"
  "- serverInfo name เป็น \"rmcp\" ค่าเริ่มต้นของ crate (ไม่ต้องอธิบายในเล่มก็ได้)\n"
  "- เพิ่มเข้า Claude Code (รูปแบบคำสั่งจากเอกสารทางการ ปรับเป็นของเรา ยังไม่ได้รันกับ Claude Code จริง): "
  "`cargo build --release` แล้ว `claude mcp add --transport stdio tangnote -- /พาธเต็ม/target/release/tangnote_mcp` (Windows ไฟล์ลงท้าย .exe)\n")

io.open("D:/Project/rust101-ebook/_brief_code.md", "w", encoding="utf-8").write("\n".join(out))
print(len("\n".join(out).encode("utf-8")), "bytes")
