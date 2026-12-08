# รายการที่ต้องตรวจ/แก้ตอน QC (จากรายงาน writer)

- ch15: โค้ดนอกต้นแบบ ตัวอย่าง mpsc::channel และท่อนทีละเว็บ · ข้อความนอกคลัง: reqwest Client clone, tokio::time::sleep, spawn_blocking, join_all (futures), Rc ใช้กับ thread ไม่ได้, poisoned
- ch16: hello world axum เขียนเอง · ข้อความนอกคลัง: tower, Json ปฏิเสธคำขอผิดรูป, tokio::sync::Mutex, curl -d "@file"
- ch17: เทสต์ grand_total (ตั้งใจให้ล้ม ต้องติดป้ายให้ชัด) · hook JSON (cargo fmt / clippy -D warnings exit 2) ยังไม่ทดสอบ · subagent frontmatter · CLAUDE.md ตัวอย่าง
- ch18: ท่อนอ่าน tangnote.json แล้ว format! prompt · JSON tool_use/tool_result · Grab ราว 70% ตรวจกับคลัง · prompt cache 5 นาที ตรวจกับคลัง
- ch19: writer เขียนว่า CLAUDE_PROJECT_DIR "ยังไม่ได้ตรวจ" แต่คลังมีคำพูดจากเอกสาร Claude Code ยืนยัน ("Claude Code sets CLAUDE_PROJECT_DIR in the spawned server's environment to the project root") ต้องแก้ให้ตรงเอกสาร
  · host/client/server และ tools/resources/prompts เขียนจากความรู้ทั่วไป ต้องตรวจ
- ch20: รายการอ้างอิงแก้รหัส ch01/ch02 แล้ว · เกม = ไม่มีข้อมูล
- ทุกบท: ยาวเกินเป้า (บางบท 55 ถึง 70 KB) ดูจำนวนหน้าจริงตอน build ก่อนตัด
- build: build-book.mjs แทรกภาพที่ `^## ` โดยไม่ดูรั้วโค้ด (writer ch17 แจ้ง) ตรวจว่าไม่มี `## ` ในบล็อกโค้ด
- ch01: ตารางใครใช้ Rust เขียนกว้าง (Microsoft/Check Point, Linux 6.1 แหล่ง "ชุมชน Linux kernel" ต้องเปลี่ยนเป็นแหล่งจริงจากคลัง D) · scatter ความรู้สึกผู้เขียน C/C++ Rust Go Python ต้องดูว่าเหมาะไหม (ไม่มีตัวเลข) · GC ของ Java/Go
- ch02: พฤติกรรม terminal (pwd ใน PowerShell, mkdir บน Windows พิมพ์ตาราง, Notepad เติม .txt) ความรู้ทั่วไป ต้องเช็ก · ตารางเทียบ Python/Node/Java
- ch05: main.rs ของ repair_bill ใช้ const RATE_PER_HOUR (เขียนใหม่) ผลรัน 4 บรรทัดต้องรันจริงเทียบ · 37 KB ยอมได้
- ch06: โค้ดเขียนใหม่ 4 ชิ้น (if 42/57, loop+while+for ผล 30 / 3 2 1 / 1 3 5, match ตู้กดน้ำ, อ่านคีย์บอร์ด+parse) ต้องรันเทียบผล · "-5" parse u32 ได้ Err ต้องรันยืนยัน
- ch11/ch12: writer คอมไพล์+รันทุกบล็อกเองใน Docker แล้วผ่าน · error ที่บรรยายเป็นคำ (E0382 หลัง into_iter, panic ตัดไทยกลางตัว, E0277 largest, E0106 longest) เติมของจริงได้ถ้าต้องการ · กฎเดา lifetime ข้อ 3 เทียบตำรา
- ch13/ch14: writer คอมไพล์+รันเองแล้ว · ch14 มีตัวเลขขนาด binary ที่ writer วัดเองบน Linux (1,318,136 → 581,040 ไบต์) ต้องวัดซ้ำก่อนคงไว้ หรือลบ · Cargo.toml ใน ch14 ใช้ clap "4.6.10" แบบที่ cargo add เขียน
- ch03: บล็อก error ตั้งใจ (println! ไม่มี ;) writer ดัดเอง ข้อความ error ต้องรันจริงแทนที่ · rust-toolchain.toml เทียบคลัง · คำแนะนำติดตั้ง Windows
- ch04: ไม่มีโค้ด rust · ประโยค rand 0.10 ใช้ได้ (ยืนยันแล้ว) · "ลองสามรอบแล้วค่อยขอเฉลย" เป็นคำแนะนำของผู้เขียน ต้องเขียนให้ชัดว่าเป็นคำแนะนำ
- ch08: โค้ดแก้ E0499/E0502/E0106 และตัวอย่าง &/&mut/slice เขียนเอง ยังไม่คอมไพล์
- ch07: writer คอมไพล์ 7 บล็อกเองใน Docker ผ่าน (2 บล็อก error ตั้งใจ E0382) · "ทำการบ้านแทน" บรรทัด ~322 ถ้า checker จับคำว่า "ทำการ" ให้แก้ · เทียบ Python/C++ ความรู้ทั่วไป · เคส Discord/MSRC รายงานเอง
- ch09: writer คอมไพล์ 8 บล็อกผ่าน (E0004 ตั้งใจ) · บล็อก impl/derive ต้องประกอบกับ struct ข้างบน (pullcode แยกบล็อกจะ error เท็จ) · ไม่มีตาราง · เทียบ Java/JS/C/TS + ADT ความรู้ทั่วไป · ใช้เคส Dropbox Nucleus แทน Tony Hoare · 35.9 KB ชิดเพดาน
- ch10: parse::<i64> match, parse_amount guard, parse_input + main -> Result<(), String>, ลูป 4 รายการ ยังไม่คอมไพล์ · ข้ออ้าง "main คืน Err พิมพ์ Error: แบบ Debug ไทยเป็นรหัส" ต้องรันยืนยัน · ข้อความ panic thread 'main' (เลข) ต่างตามเครื่อง ควรเขียน (...) แทนเลข

## ผลรอบ QC 8 ธ.ค. (main session)
- เสร็จ: ch19 CLAUDE_PROJECT_DIR แก้ตามเอกสาร + host/client/server, tools/resources/prompts ยืนยันกับ modelcontextprotocol.io/docs/learn/architecture (เพิ่มลงอ้างอิง)
- เสร็จ: ch17 157 = 50+42+65 ตรง sample() · เทสต์แดงมีคำอธิบายชัดแล้ว · hook ตรงรูปแบบทางการ คงป้าย "ยังไม่ได้ทดสอบ"
- เสร็จ: ch14 วัดซ้ำใน Docker ได้ 1,318,136 / 581,040 ตรงทุกหลัก คงไว้
- เสร็จ: ch10 ใส่หมายเหตุเลข thread · main คืน Err รันจริง exit 1 + Debug ใส่ผลจริง (เฉพาะสระบน/ล่าง/วรรณยุกต์เป็นรหัส)
- เสร็จ: ch04 "สามรอบ" เป็นคำแนะนำผู้เขียน · ch01 แหล่ง Linux = LKML Miguel Ojeda, scatter เป็นความเห็นผู้เขียน
- เสร็จ: ch02 pwd/ls/mkdir ใน PowerShell ทดสอบจริงบนเครื่อง
- เสร็จ: ch03 error ลืม ; ใส่ของจริง · ลืมปิดคำพูดทดสอบจริง (ชี้บรรทัด 3 แทน 2) แก้เหตุผล
- เสร็จ: ch05 ผล 4 บรรทัดตรง · ch06 "-5" เป็น u32 ได้ Err(InvalidDigit) ยืนยัน
- เสร็จ (ผู้ใช้อนุญาต pullcode.py 8 ธ.ค.): โค้ด Rust 75 บล็อกใน 17 บท ตรวจกับ rust 1.100.1 ครบ · `EACH=1 python _verify/pullcode.py` แยกทุกบล็อก src/main.rs
  ท่อนที่ต้องวางต่อโค้ดข้างบนประกอบด้วย `_verify/compose.py` (บท 9 15 16 18) และ `compose2.py` (บท 5 10 12 13 14 19) · บล็อกตั้งใจ error ได้ error ตรงเล่มทุกบรรทัด
  ผลรันเทียบกล่องผลลัพธ์บท 5 6 8 9 10 12 15 16 (curl ครบ) 18 (คีย์ปลอมได้ 401) ตรงหมด · เทสต์บท 13 ผ่าน 3 ข้อ · บท 13 14 19 คอมไพล์ด้วย Cargo.toml ตามเล่ม · MCP server ตอบ initialize + tools/list
  แก้ข้อความ: บท 9 อธิบาย warning ครั้งแรก · บท 15 รันหลายรอบก่อนเทียบเวลา + unused import JoinSet · บท 18 ท่อน tangnote.json คอมไพล์และรันแล้ว
- build ใหม่ 8 ธ.ค.: 259 หน้า ตรวจผ่านทุกตัว (gap 2 หน้า 67-69%) · ดูหน้าปก ชื่อเรื่อง สารบัญ หน้าเปิดบทด้วยตาแล้ว · ราคา 300 บาท (1 เครดิต = 1 บาท)
- สคริปต์อัปร้านพร้อมที่ `_upload/upload.py` (backup → s3 → sql → verify) + preview 4 ภาพใน dist/previews · **ยังไม่อัป รอผู้ใช้สั่ง**
- 🟢 อัปขึ้นร้านแล้ว 8 ธ.ค. 2569 (ผู้ใช้สั่ง): https://myweekend.fun/ebooks/rust101 ราคา 300 เครดิต · backup ตาราง Ebook 71 แถวบน EC2 /var/tmp/ebook-backup-*.sql · md5 ตรงทุกไฟล์

## 8 ธ.ค. 2569 เปลี่ยนเป็นแจกฟรี
- หน้าสปอนเซอร์กลับเป็นข้อความแจกฟรี · build ใหม่ 259 หน้า · ตัดบรรทัด 0 · runt 0 · gap 2 (หน้า 32, 153 เหมือนเดิม) · PDF แจกฟรี 1 จุด หน้า 259 ไม่เหลือข้อความแบบขาย (nongdoc ตรวจ)
- md5 PDF 49b02de4a230ae20ab65f18fc646c6a2 · EPUB d1bdc7bdff9f23adef3d8ee4805f918b ตรงกับ S3 ทั้ง 3 คีย์
