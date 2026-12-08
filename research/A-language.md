# A. ตัวภาษา Rust, ประวัติ, การติดตั้ง, แนวคิดหลัก

วันที่ทำวิจัย: 2026-12-08 · เครื่องมือ: WebFetch (ทุกข้อเปิดอ่านจริง), WebSearch 7 ครั้ง (ใช้หาลิงก์เท่านั้น ไม่ใช้เป็นแหล่งอ้างอิง)

หมายเหตุวิธีคัดคำพูด: WebFetch ส่งหน้าเว็บผ่านโมเดลขนาดเล็กก่อนส่งกลับ ประโยคใน `>` คือข้อความที่ได้รับกลับมา
โมเดลนั้นตัดเครื่องหมาย Markdown (ตัวเอียง/ลิงก์) ออกบางส่วน ถ้าจะอ้างตัวต่อตัวในเล่มจริง ควรเปิดหน้าต้นฉบับเทียบอีกครั้ง
ข้อที่มี [ผ่าน r.jina.ai] คือดึงผ่านตัวแปลง r.jina.ai ตามที่ _AGENT.md อนุญาต

---

## 1. ประวัติ Rust

- Graydon Hoare เริ่ม Rust เป็นโปรเจกต์ส่วนตัวเมื่อปี 2006 ขณะทำงานที่ Mozilla
  > "In 2006, Hoare was a 29-year-old computer programmer working for Mozilla, the open-source browser company."
  > "Rust was just a side project at first."
  แหล่ง: MIT Technology Review, "How Rust went from a side project to the world's most-loved programming language" · https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/ · 14 ก.พ. 2023
  ตรงกับ Wikipedia: "In 2006, Rust began as a personal project by Mozilla employee Graydon Hoare." (https://en.wikipedia.org/wiki/Rust_(programming_language) — แหล่งรอง)

- Mozilla ตัดสินใจสนับสนุน Rust อย่างเป็นทางการปี 2009
  > "In 2009, Mozilla decided to officially sponsor Rust."
  แหล่ง: MIT Technology Review (ลิงก์เดียวกับข้างบน) · 14 ก.พ. 2023
  Wikipedia ยืนยันตรงกัน: "In 2009, Mozilla officially sponsored the project."

- ที่มาของชื่อ: ตั้งตามกลุ่มเชื้อรา (rust fungi) ที่ทนทานมาก
  > "He named it Rust, after a group of remarkably hardy fungi that are, he says, "over-engineered for survival.""
  แหล่ง: MIT Technology Review · https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/ · 14 ก.พ. 2023 · [แหล่งเดียว: เป็นสื่อ ไม่ใช่เอกสารทางการของโปรเจกต์]
  (Wikipedia สรุปตรงกันว่าตั้งชื่อตามเชื้อรา แต่เป็นแหล่งรองที่อ้างอิง MIT Tech Review เดียวกัน)

- เรื่องเล่าลิฟต์ในอพาร์ตเมนต์ของ Hoare (เป็นแรงบันดาลใจให้เริ่มโปรเจกต์)
  > "Returning home to his apartment in Vancouver, he found that the elevator was out of order; its software had crashed."
  แหล่ง: MIT Technology Review · ลิงก์เดียวกัน · 14 ก.พ. 2023 · [แหล่งเดียว]

- Rust 1.0 ออกวันที่ 15 พฤษภาคม 2015 และเริ่มรอบออกรุ่นทุก 6 สัปดาห์
  > "Today we are very proud to announce the 1.0 release of Rust"
  > "This release is the official beginning of our commitment to stability"
  > "This means that we'll be issuing regular releases every six weeks, just like the Firefox and Chrome web browsers."
  แหล่ง: Rust Blog, "Announcing Rust 1.0" · https://blog.rust-lang.org/2015/05/15/Rust-1.0/ · 15 พ.ค. 2015

- Rust Foundation ประกาศก่อตั้ง 8 กุมภาพันธ์ 2021 โดยบริษัทผู้ก่อตั้ง 5 ราย (AWS, Huawei, Google, Microsoft, Mozilla)
  > "The Rust Core Team today announced the formation of the Rust Foundation"
  > "AWS, Huawei, Google, Microsoft, and Mozilla will serve as the foundation's founding member companies."
  แหล่ง: InfoQ, "Rust Foundation Announced" · https://www.infoq.com/news/2021/02/rust-foundation-announced · 8 ก.พ. 2021 (หน้าแสดงวันที่ "Feb 08, 2021")
  Wikipedia ตรงกัน: "On February 8, 2021, the Rust Foundation was formed by founding companies." (แหล่งรอง)
  หมายเหตุ: ลิงก์ blog.rust-lang.org/2021/02/08/Rust-foundation/ ให้ 404 และ foundation.rust-lang.org/news/... redirect ไปหน้า 404 จึงใช้ InfoQ แทน

- โครงสร้างบอร์ดแรกเริ่มของ Foundation: ที่นั่งละหนึ่งที่ต่อบริษัทผู้ก่อตั้ง บวกที่นั่งตัวแทนโปรเจกต์ 5 ที่ (Core Team 2, และพื้นที่ Reliability, Quality, Collaboration อย่างละ 1)
  แหล่ง: InfoQ ลิงก์เดียวกัน · 8 ก.พ. 2021 · [สรุปความจากหน้า ไม่ได้คัดประโยคตรง]

- สมาชิกปัจจุบันของ Rust Foundation ระดับ Platinum (ณ ธ.ค. 2026): Arm, AWS, Google, Huawei, Meta, Microsoft, NVIDIA, OpenAI, Solana Foundation
  > "Membership tiers include Platinum, Gold, Silver, and Associate in descending order of investment."
  แหล่ง: Rust Foundation, Members · http://rustfoundation.org/members/ (หน้าไม่มีวันที่เผยแพร่ ท้ายหน้าระบุ "Copyright © 2026 the Rust Foundation") · [ไม่ระบุวันที่หน้า; หน้าไม่ระบุจำนวนสมาชิกรวม]
  สังเกต: Mozilla ไม่อยู่ใน Platinum ที่หน้านี้ แต่ผมไม่ได้เปิดดูระดับอื่น (Gold/Silver) จึงไม่รู้ว่า Mozilla อยู่ระดับไหน

- Mozilla เลิกจ้างพนักงาน 250 จาก 1,000 คนเมื่อ ส.ค. 2020 และยุบทีม Servo
  > "In August 2020, Mozilla laid off 250 of its 1,000 employees."
  แหล่ง: Wikipedia, Rust (programming language) · https://en.wikipedia.org/wiki/Rust_(programming_language) · [แหล่งรอง; ใช้เป็นบริบทที่มาของ Foundation เท่านั้น]

---

## 2. เวอร์ชันและรอบออกรุ่น (ณ 8 ธ.ค. 2026)

- stable ล่าสุดคือ Rust 1.100.1 (ออก 27 พ.ย. 2026) ส่วน 1.100.0 ออก 12 พ.ย. 2026
  รายการประกาศปี 2026 ในหน้าแรก blog.rust-lang.org: "Nov. 27: Announcing Rust 1.100.1", "Nov. 12: Announcing Rust 1.100.0"
  แหล่ง: Rust Blog หน้าแรก · https://blog.rust-lang.org/ · เปิดอ่าน 8 ธ.ค. 2026

- 1.100.1 เป็น point release แก้ regression เรื่อง Iterator
  > "The Rust team has published a new point release of Rust, 1.100.1."
  (สรุปจากหน้า: แก้ regression ที่บาง type ที่มี impl Iterator ถูกต้องไม่ถูกรับรู้ว่าเป็น Iterator สาเหตุจากการเปลี่ยน const version ของ Iterator ที่ยัง unstable ใน 1.100.0)
  แหล่ง: Announcing Rust 1.100.1 · https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/ · 27 พ.ย. 2026

- Rust 1.100.0: ประกาศ 12 พ.ย. 2026 อัปเดตด้วย `rustup update stable`
  > "The Rust team is happy to announce a new version of Rust, 1.100.0."
  จุดเด่นที่หน้าระบุ: never type `!` เป็น stable, Allocator trait ส่วนหลัก stable, `DropGuard`, Cargo เตือน unused dependency ผ่าน `[lints.cargo]`, Cargo min-publish-age (dependency cooldown)
  แหล่ง: Announcing Rust 1.100.0 · https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/ · 12 พ.ย. 2026

- รุ่นถัดไป 1.101.0 กำหนดออก 24 ธ.ค. 2026 (ตอนนี้อยู่ช่อง Beta) และ 1.102.0 (Nightly) กำหนด 4 ก.พ. 2027
  > "1.101.0 (Beta): "24 December, 2026, 17 days left""  (ข้อความจากหน้า ณ วันที่เปิด)
  แหล่ง: releases.rs · https://releases.rs/ · เปิดอ่าน 8 ธ.ค. 2026 · [เป็นเว็บชุมชน ไม่ใช่เว็บทางการของ Rust Project; ใช้ยืนยันกำหนดการเท่านั้น]

- ลำดับรุ่น 2026 ตามรายการประกาศบน blog (ใช้พิสูจน์รอบ 6 สัปดาห์): 1.93.0 (22 ม.ค.), 1.94.0 (5 มี.ค.), 1.95.0 (16 เม.ย.), 1.96.0 (28 พ.ค.), 1.97.0 (9 ก.ค.), 1.98.0 (20 ส.ค.), 1.99.0 (1 ต.ค.), 1.100.0 (12 พ.ย.)
  แหล่ง: Rust Blog หน้าแรก · https://blog.rust-lang.org/ · เปิดอ่าน 8 ธ.ค. 2026
  (ห้ามคำนวณเองว่าห่างกันกี่วัน; ประโยคทางการเรื่องรอบ 6 สัปดาห์อยู่ในข้อ Rust 1.0 ด้านบน)

- The Rust Programming Language (ฉบับออนไลน์ปัจจุบัน) สมมติว่าใช้ Rust 1.98.0 ขึ้นไปและ edition 2024
  > "This version of the text assumes you're using Rust 1.98.0 (released 2026-08-20) or later with `edition = "2024"` in the Cargo.toml file of all projects to configure them to use Rust 2024 Edition idioms."
  แหล่ง: The Rust Programming Language, Title page · https://doc.rust-lang.org/book/title-page.html · เปิดอ่าน 8 ธ.ค. 2026

- Rust 2024 edition ออกพร้อม Rust 1.85.0 วันที่ 20 ก.พ. 2025
  > "The Rust team is happy to announce a new version of Rust, 1.85.0. This stabilizes the 2024 edition as well."
  > "We are excited to announce that the Rust 2024 Edition is now stable!"
  แหล่ง: Announcing Rust 1.85.0 and Rust 2024 · https://blog.rust-lang.org/2025/02/20/Rust-1.85.0/ · 20 ก.พ. 2025 (หน้าระบุ "Feb. 20, 2025")
  ยืนยัน: Edition Guide ตาราง Rust 2024 ระบุ "Release version | 1.85.0" · https://doc.rust-lang.org/edition-guide/rust-2024/index.html

- Edition คืออะไร: กลไกให้แก้สิ่งที่ไม่เข้ากันย้อนหลังได้แบบ opt-in
  > "Editions are a mechanism for opt-in changes that may otherwise pose a backwards compatibility risk."
  > "Rust uses editions to solve this problem. When there are backwards-incompatible changes, they are pushed into the next edition. Since editions are opt-in, existing crates won't use the changes unless they explicitly migrate into the new edition."
  แหล่ง: Rust Blog 1.85.0 (ลิงก์ข้างบน) · Edition Guide, What are editions · https://doc.rust-lang.org/edition-guide/editions/index.html

- Edition ออกประมาณทุก 3 ปี ออกไปพร้อมรอบ 6 สัปดาห์ปกติ
  > "Every three years or so, the Rust team produces a new Rust edition. Each edition brings together the features that have landed into a clear package with fully updated documentation and tooling. New editions ship as part of the usual six-week release process."
  แหล่ง: The Rust Programming Language, Appendix E: Editions · https://doc.rust-lang.org/book/appendix-05-editions.html · เปิดอ่าน 8 ธ.ค. 2026

- crate คนละ edition ใช้ร่วมกันได้ และเลือก edition ใน Cargo.toml (ถ้าไม่มี key นี้ ค่าเริ่มต้น 2015)
  > "crates in one edition must seamlessly interoperate with those compiled with other editions."
  > "All Rust compiler versions support any edition that existed prior to that compiler's release, and they can link crates of any supported editions together."
  แหล่ง: Edition Guide · https://doc.rust-lang.org/edition-guide/editions/index.html · Book Appendix E (ลิงก์ข้างบน)

---

## 3. การติดตั้งและเครื่องมือ

- ติดตั้ง Linux/macOS ด้วย rustup (คำสั่งจากหน้าทางการ)
  > curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
  แหล่ง: Install Rust · https://www.rust-lang.org/tools/install · เปิดอ่าน 8 ธ.ค. 2026
  (หนังสือ The Book ch01-01 ให้คำสั่งเรียงอาร์กิวเมนต์ต่างกันเล็กน้อย: `curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh` — ความหมายเท่ากัน)

- ติดตั้ง Windows: ดาวน์โหลดและรัน rustup-init.exe
  > "If you are running Windows, download and run rustup-init.exe then follow the on-screen instructions."
  แหล่ง: Install Rust · https://www.rust-lang.org/tools/install · เปิดอ่าน 8 ธ.ค. 2026

- Windows ต้องมี MSVC build tools (Visual Studio C++ Build Tools) หรือไม่: ใช่ หน้าทางการระบุว่าต้องใช้
  > "On Windows, Rust additionally requires the MSVC build tools for Visual Studio 2013 or later."
  > "You may need to install the Visual Studio C++ Build tools when prompted to do so."
  แหล่ง: Install Rust · https://www.rust-lang.org/tools/install · เปิดอ่าน 8 ธ.ค. 2026

- รายละเอียดฝั่ง Windows: ต้องเลือก workload "Desktop Development with C++" และ component ขั้นต่ำ (ตามหน้า rustup book) พร้อมกำชับเรื่อง English language pack
  > "To compile programs into an exe file, Rust requires a linker, libraries and Windows API import libraries."
  > "make sure the English language pack is installed in addition to your preferred language."
  component ขั้นต่ำที่หน้าระบุ: "MSVC v143 - VS 2022 C++ x64/x86 build tools (Latest)" และ "Windows 11 SDK (10.0.22621.0)"
  แหล่ง: rustup book, Windows (MSVC) · https://rust-lang.github.io/rustup/installation/windows-msvc.html · เปิดอ่าน 8 ธ.ค. 2026 · [เลขรุ่น component อาจเปลี่ยนตามเวลา ให้ตรวจก่อนเขียนลงเล่ม]
  The Book ch01-01 พูดเสริม: "At some point in the installation, you'll be prompted to install Visual Studio. This provides a linker and the native libraries needed to compile programs."

- macOS/Linux ต้องมี linker (C compiler) ด้วย
  > "On macOS, you can get a C compiler by running: $ xcode-select --install"
  > "Linux users should generally install GCC or Clang, according to their distribution's documentation. For example, if you use Ubuntu, you can install the `build-essential` package."
  แหล่ง: The Rust Programming Language, ch01-01 Installation · https://doc.rust-lang.org/book/ch01-01-installation.html · เปิดอ่าน 8 ธ.ค. 2026

- ตรวจติดตั้ง / อัปเดต / ถอนการติดตั้ง
  > $ rustc --version   (ผลลัพธ์รูปแบบ `rustc x.y.z (abcabcabc yyyy-mm-dd)`)
  > $ rustup update
  > $ rustup self uninstall
  > "Run `rustup doc` to open the local documentation in your browser."
  แหล่ง: The Rust Programming Language, ch01-01 · https://doc.rust-lang.org/book/ch01-01-installation.html · เปิดอ่าน 8 ธ.ค. 2026

- Hello World: โปรแกรมขั้นต่ำและ `rustc`; `println!` ที่มี `!` คือ macro; Rust เป็นภาษา ahead-of-time compiled
  > fn main() { println!("Hello, world!"); }
  > "Rust is an ahead-of-time compiled language, meaning you can compile a program and give the executable to someone else, and they can run it even without having Rust installed."
  > "using a `!` means that you're calling a macro instead of a normal function and that macros don't always follow the same rules as functions."
  แหล่ง: The Rust Programming Language, ch01-02 Hello, World! · https://doc.rust-lang.org/book/ch01-02-hello-world.html · เปิดอ่าน 8 ธ.ค. 2026

- `cargo new` สร้างโฟลเดอร์โปรเจกต์ + Cargo.toml + src/main.rs + git repo/.gitignore; Cargo.toml ที่สร้างใช้ edition "2024"
  > "It has also initialized a new Git repository along with a .gitignore file."
  Cargo.toml ที่ Book แสดง (Listing 1-2):
  ```toml
  [package]
  name = "hello_cargo"
  version = "0.1.0"
  edition = "2024"

  [dependencies]
  ```
  แหล่ง: The Rust Programming Language, ch01-03 Hello, Cargo! · https://doc.rust-lang.org/book/ch01-03-hello-cargo.html · เปิดอ่าน 8 ธ.ค. 2026

- `cargo build` / `cargo run` / `cargo check` / `cargo build --release`
  > "This command creates an executable file in target/debug/hello_cargo (or target\debug\hello_cargo.exe on Windows)"   (cargo build)
  > "We can also use `cargo run` to compile the code and then run the resultant executable all in one command"
  > "This command quickly checks your code to make sure it compiles but doesn't produce an executable"   (cargo check)
  > "Often, `cargo check` is much faster than `cargo build` because it skips the step of producing an executable."
  > "When your project is finally ready for release, you can use `cargo build --release` to compile it with optimizations. This command will create an executable in target/release instead of target/debug. The optimizations make your Rust code run faster, but turning them on lengthens the time it takes for your program to compile."
  แหล่ง: ch01-03 ลิงก์ข้างบน

- rustfmt (`cargo fmt`), Clippy (`cargo clippy`), rustfix (`cargo fix`)
  > "The rustfmt tool reformats your code according to the community code style."
  > "The Clippy tool is a collection of lints to analyze your code so that you can catch common mistakes and improve your Rust code. Clippy is included with standard Rust installations."
  > "The rustfix tool is included with Rust installations and can automatically fix compiler warnings that have a clear way to correct the problem that's likely what you want."
  แหล่ง: The Rust Programming Language, Appendix D: Useful Development Tools · https://doc.rust-lang.org/book/appendix-04-useful-development-tools.html · เปิดอ่าน 8 ธ.ค. 2026

- rust-analyzer
  > "rust-analyzer is an implementation of Language Server Protocol for the Rust programming language."
  > "It provides features like completion and goto definition for many code editors, including VS Code, Emacs and Vim."
  แหล่ง: rust-analyzer · https://rust-analyzer.github.io/ · เปิดอ่าน 8 ธ.ค. 2026
  Book Appendix D: "Your IDE will gain capabilities such as autocompletion, jump to definition, and inline errors." (ลิงก์ Appendix D ข้างบน)

- Rust Playground
  > "The playground allows you to experiment with Rust before you install it locally"
  > "compile in debug or release mode against the current stable, beta, or nightly version of Rust"
  > "rustfmt and Clippy can be run against the source code."
  แหล่ง: rust-lang/rust-playground README (GitHub) · https://github.com/rust-lang/rust-playground · เปิดอ่าน 8 ธ.ค. 2026 · URL ใช้งาน: https://play.rust-lang.org/ (หน้า SPA ดึงข้อความไม่ได้ ใช้ README แทน)

---

## 4. แนวคิดหลักจาก The Rust Programming Language

ทุกข้อในหมวดนี้อ่านจากเวอร์ชันออนไลน์ปัจจุบันที่ doc.rust-lang.org/book (เปิดอ่าน 8 ธ.ค. 2026, เขียนสำหรับ Rust 1.98.0+ / edition 2024)

### 4.1 Ownership (กฎ 3 ข้อ)

- กฎ ownership 3 ข้อ
  > Each value in Rust has an owner.
  > There can only be one owner at a time.
  > When the owner goes out of scope, the value will be dropped.
  แหล่ง: ch04-01 What Is Ownership? · https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html

- Stack vs Heap
  > "The stack stores values in the order it gets them and removes the values in the opposite order. This is referred to as last in, first out (LIFO)."
  > "All data stored on the stack must have a known, fixed size. Data with an unknown size at compile time or a size that might change must be stored on the heap instead."
  แหล่ง: ch04-01 ลิงก์ข้างบน

- Move และ Drop
  > "Rust also invalidates the first variable, instead of being called a shallow copy, it's known as a move. In this example, we would say that `s1` was moved into `s2`."
  > "This function is called `drop`, and it's where the author of `String` can put the code to return the memory. Rust calls `drop` automatically at the closing curly bracket."
  แหล่ง: ch04-01 ลิงก์ข้างบน

### 4.2 Borrowing / References

- นิยาม reference
  > "A reference is like a pointer in that it's an address we can follow to access the data stored at that address; that data is owned by some other variable. Unlike a pointer, a reference is guaranteed to point to a valid value of a particular type for the life of that reference."
  แหล่ง: ch04-02 References and Borrowing · https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html

- กฎของ references (2 ข้อ)
  > At any given time, you can have either one mutable reference or any number of immutable references.
  > References must always be valid.
  แหล่ง: ch04-02 ลิงก์ข้างบน

- ข้อจำกัดของ mutable reference
  > "Mutable references have one big restriction: If you have a mutable reference to a value, you can have no other references to that value."
  > "We also cannot have a mutable reference while we have an immutable one to the same value."
  แหล่ง: ch04-02 ลิงก์ข้างบน

- Data race คืออะไร และ Rust ป้องกันอย่างไร
  > "A data race is similar to a race condition and happens when these three behaviors occur: Two or more pointers access the same data at the same time. At least one of the pointers is being used to write to the data. There's no mechanism being used to synchronize access to the data."
  > "Rust prevents this problem by refusing to compile code with data races!"
  แหล่ง: ch04-02 ลิงก์ข้างบน

### 4.3 Lifetimes เบื้องต้น

- จุดประสงค์ของ lifetimes
  > "The main aim of lifetimes is to prevent dangling references, which, if they were allowed to exist, would cause a program to reference data other than the data it's intended to reference."
  > "every reference in Rust has a lifetime, which is the scope for which that reference is valid."
  แหล่ง: ch10-03 Validating References with Lifetimes · https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html

- lifetime annotation ไม่ได้เปลี่ยนอายุของ reference
  > "Lifetime annotations don't change how long any of the references live. Rather, they describe the relationships of the lifetimes of multiple references to each other without affecting the lifetimes."
  แหล่ง: ch10-03 ลิงก์ข้างบน

- กฎ lifetime elision 3 ข้อ
  > "The first rule is that the compiler assigns a lifetime parameter to each parameter that's a reference."
  > "The second rule is that, if there is exactly one input lifetime parameter, that lifetime is assigned to all output lifetime parameters"
  > "The third rule is that, if there are multiple input lifetime parameters, but one of them is `&self` or `&mut self` because this is a method, the lifetime of `self` is assigned to all output lifetime parameters."
  แหล่ง: ch10-03 ลิงก์ข้างบน

### 4.4 Struct / Enum / Option / match

- Struct
  > "To define a struct, we enter the keyword `struct` and name the entire struct. A struct's name should describe the significance of the pieces of data being grouped together. Then, inside curly brackets, we define the names and types of the pieces of data, which we call fields."
  ตัวอย่าง (Listing 5-1): `struct User { active: bool, username: String, email: String, sign_in_count: u64, }`
  แหล่ง: ch05-01 Defining and Instantiating Structs · https://doc.rust-lang.org/book/ch05-01-defining-structs.html

- Enum
  > "Where structs give you a way of grouping together related fields and data, like a `Rectangle` with its `width` and `height`, enums give you a way of saying a value is one of a possible set of values."
  แหล่ง: ch06-01 Defining an Enum · https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html

- Option และการไม่มี null
  > enum Option<T> { None, Some(T), }
  > "because `Option<T>` and `T` (where `T` can be any type) are different types, the compiler won't let us use an `Option<T>` value as if it were definitely a valid value."
  > "you have to convert an `Option<T>` to a `T` before you can perform `T` operations with it."
  อ้างถึงคำพูดของ Tony Hoare ที่หน้าอ้าง: "I call it my billion-dollar mistake."
  แหล่ง: ch06-01 ลิงก์ข้างบน

- match
  > "Rust has an extremely powerful control flow construct called `match` that allows you to compare a value against a series of patterns and then execute code based on which pattern matches."
  > "Matches in Rust are exhaustive: We must exhaust every last possibility in order for the code to be valid."
  > "`_` is a special pattern that matches any value and does not bind to that value."
  แหล่ง: ch06-02 The match Control Flow Construct · https://doc.rust-lang.org/book/ch06-02-match.html

### 4.5 Traits / Generics / Closures / Iterators

- Trait
  > "A trait defines the functionality a particular type has and can share with other types. We can use traits to define shared behavior in an abstract way."
  > "Traits are similar to a feature often called interfaces in other languages, although with some differences."
  > "One restriction to note is that we can implement a trait on a type only if either the trait or the type, or both, are local to our crate."  (orphan rule)
  แหล่ง: ch10-02 Defining Shared Behavior with Traits · https://doc.rust-lang.org/book/ch10-02-traits.html

- Generics และ monomorphization (ไม่มี runtime cost)
  > "We use generics to create definitions for items like function signatures or structs, which we can then use with many different concrete data types."
  > "Monomorphization is the process of turning generic code into specific code by filling in the concrete types that are used when compiled."
  > "Because Rust compiles generic code into code that specifies the type in each instance, we pay no runtime cost for using generics."
  แหล่ง: ch10-01 Generic Data Types · https://doc.rust-lang.org/book/ch10-01-syntax.html

- Closure
  > "Rust's closures are anonymous functions you can save in a variable or pass as arguments to other functions. ... Unlike functions, closures can capture values from the scope in which they're defined."
  Fn traits: `FnOnce` ("applies to closures that can be called once"), `FnMut` ("don't move captured values out of their body but might mutate the captured values"), `Fn` ("don't move captured values out of their body and don't mutate captured values")
  แหล่ง: ch13-01 Closures · https://doc.rust-lang.org/book/ch13-01-closures.html

- Iterator (lazy) และ zero-cost abstraction
  > "In Rust, iterators are lazy, meaning they have no effect until you call methods that consume the iterator to use it up."
  > "Iterators are one of Rust's zero-cost abstractions, by which we mean that using the abstraction imposes no additional runtime overhead."
  > "Iterators, although a high-level abstraction, get compiled down to roughly the same code as if you'd written the lower-level code yourself."
  แหล่ง: ch13-02 Processing a Series of Items with Iterators · https://doc.rust-lang.org/book/ch13-02-iterators.html · ch13-04 Comparing Performance · https://doc.rust-lang.org/book/ch13-04-performance.html

### 4.6 Error handling

- Rust แบ่ง error เป็น recoverable / unrecoverable และไม่มี exceptions
  > "Rust groups errors into two major categories: recoverable and unrecoverable errors."
  > "Rust doesn't have exceptions. Instead, it has the type `Result<T, E>` for recoverable errors and the `panic!` macro that stops execution when the program encounters an unrecoverable error."
  แหล่ง: ch09-00 Error Handling · https://doc.rust-lang.org/book/ch09-00-error-handling.html

- panic! ทำอะไร
  > "By default, these panics will print a failure message, unwind, clean up the stack, and quit."
  แหล่ง: ch09-01 Unrecoverable Errors with panic! · https://doc.rust-lang.org/book/ch09-01-unrecoverable-errors-with-panic.html

- Result และตัวดำเนินการ `?`
  > enum Result<T, E> { Ok(T), Err(E), }
  > "If the value of the `Result` is an `Ok`, the value inside the `Ok` will get returned from this expression, and the program will continue. If the value is an `Err`, the `Err` will be returned from the whole function as if we had used the `return` keyword so that the error value gets propagated to the calling code."
  > "The `?` operator can only be used in functions whose return type is compatible with the value the `?` is used on."
  แหล่ง: ch09-02 Recoverable Errors with Result · https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html

### 4.7 Modules / Crates / Packages

- นิยามหน่วยในระบบ module
  > Packages: A Cargo feature that lets you build, test, and share crates
  > Crates: A tree of modules that produces a library or executable
  > Modules and use: Let you control the organization, scope, and privacy of paths
  > Paths: A way of naming an item, such as a struct, function, or module
  แหล่ง: ch07-00 Managing Growing Projects · https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html

- crate / package
  > "A crate is the smallest amount of code that the Rust compiler considers at a time."
  > "A package is a bundle of one or more crates that provides a set of functionality. A package contains a Cargo.toml file that describes how to build those crates."
  > "Binary crates are programs you can compile to an executable ... Each must have a function called `main`" / "Library crates don't have a `main` function, and they don't compile to an executable."
  แหล่ง: ch07-01 Packages and Crates · https://doc.rust-lang.org/book/ch07-01-packages-and-crates.html

### 4.8 Testing

- เขียนเทสต์ด้วย `#[test]` และรัน `cargo test`
  > "At its simplest, a test in Rust is a function that's annotated with the `test` attribute."
  > "Tests fail when something in the test function panics."
  ตัวอย่างจาก Book (Listing 11-1):
  ```rust
  pub fn add(left: u64, right: u64) -> u64 { left + right }

  #[cfg(test)]
  mod tests {
      use super::*;
      #[test]
      fn it_works() {
          let result = add(2, 2);
          assert_eq!(result, 4);
      }
  }
  ```
  ผลลัพธ์ที่หน้าแสดง: `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`
  แหล่ง: ch11-01 How to Write Tests · https://doc.rust-lang.org/book/ch11-01-writing-tests.html

### 4.9 Concurrency

- Fearless concurrency
  > "By leveraging ownership and type checking, many concurrency errors are compile-time errors in Rust rather than runtime errors."
  > "We've nicknamed this aspect of Rust fearless concurrency."
  แหล่ง: ch16-00 Fearless Concurrency · https://doc.rust-lang.org/book/ch16-00-concurrency.html

- thread::spawn / JoinHandle / move closure / โมเดล 1:1
  > "To create a new thread, we call the `thread::spawn` function and pass it a closure"
  > "A `JoinHandle<T>` is an owned value that, when we call the `join` method on it, will wait for its thread to finish."
  > "The Rust standard library uses a 1:1 model of thread implementation, whereby a program uses one operating system thread per one language thread."
  แหล่ง: ch16-01 Using Threads · https://doc.rust-lang.org/book/ch16-01-threads.html

### 4.10 unsafe

- เหตุผลที่มี unsafe และสิ่งที่ปลดล็อก 5 อย่าง
  > "Unsafe Rust exists because, by nature, static analysis is conservative. When the compiler tries to determine whether or not code upholds the guarantees, it's better for it to reject some valid programs than to accept some invalid programs."
  > 1. Dereference a raw pointer. 2. Call an unsafe function or method. 3. Access or modify a mutable static variable. 4. Implement an unsafe trait. 5. Access fields of `union`s.
  > "`unsafe` doesn't turn off the borrow checker or disable any of Rust's other safety checks: If you use a reference in unsafe code, it will still be checked."
  แหล่ง: ch20-01 Unsafe Rust · https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html

### 4.11 ภาพรวมจากหน้าแรก Rust

- ประโยคโฆษณาและจุดขาย 3 ข้อ
  > "A language empowering everyone to build reliable and efficient software."
  > Performance: "Rust is blazingly fast and memory-efficient: with no runtime or garbage collector"
  > Reliability: "Rust's rich type system and ownership model guarantee memory-safety and thread-safety"
  > Productivity: "Rust has great documentation, a friendly compiler with useful error messages, and top-notch tooling"
  แหล่ง: rust-lang.org · https://www.rust-lang.org/ · เปิดอ่าน 8 ธ.ค. 2026 · [ข้อความการตลาดของโปรเจกต์เอง]

- Book Introduction: Rust ผสานการควบคุมระดับต่ำกับความสะดวก
  > "Rust gives you the option to control low-level details (such as memory usage) without all the hassle traditionally associated with such control."
  แหล่ง: ch00-00 Introduction · https://doc.rust-lang.org/book/ch00-00-introduction.html

---

## 5. ข้อความ error ที่มือใหม่เจอบ่อย (Rust error codes index)

- E0382: ใช้ตัวแปรหลังค่าถูก move ไปแล้ว
  > "A variable was used after its contents have been moved elsewhere."
  > "This is fundamental to Rust's ownership system: outside of workarounds like `Rc`, a value cannot be owned by more than one variable."
  ทางแก้ที่หน้าระบุ: ยืม (`&`), `.clone()` ("Sometimes we don't want a reference, but a duplicate. All types marked `Clone` can be duplicated by calling `.clone()`."), ทำให้ type เป็น `Copy`, หรือใช้ `Rc`/`RefCell`
  แหล่ง: Error code E0382 · https://doc.rust-lang.org/error_codes/E0382.html · เปิดอ่าน 8 ธ.ค. 2026
  ข้อความ compiler จริงที่ Book แสดง (ch04-01):
  ```
  error[E0382]: borrow of moved value: `s1`
   --> src/main.rs:5:16
    |
  2 |     let s1 = String::from("hello");
    |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait
  3 |     let s2 = s1;
    |              -- value moved here
  ...
  5 |     println!("{s1}, world!");
    |                ^^ value borrowed here after move
    |
  help: consider cloning the value if the performance cost is acceptable
    |
  3 |     let s2 = s1.clone();
    |                ++++++++
  ```
  แหล่ง: ch04-01 · https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html

- E0499: ยืม mutable มากกว่าหนึ่งครั้งพร้อมกัน
  > "A variable was borrowed as mutable more than once."
  > "Please note that in Rust, you can either have many immutable references, or one mutable reference."
  แหล่ง: Error code E0499 · https://doc.rust-lang.org/error_codes/E0499.html · เปิดอ่าน 8 ธ.ค. 2026
  ข้อความ compiler จริงที่ Book แสดง (ch04-02): `error[E0499]: cannot borrow `s` as mutable more than once at a time` พร้อมชี้ "first mutable borrow occurs here" / "second mutable borrow occurs here" / "first borrow later used here"
  แหล่ง: ch04-02 · https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html

- E0502: ยืมซ้ำด้วยความเปลี่ยนแปลงได้ต่างกัน (มี immutable อยู่แล้วมายืม mutable)
  > "A variable already borrowed with a certain mutability (either mutable or immutable) was borrowed again with a different mutability."
  แหล่ง: Error code E0502 · https://doc.rust-lang.org/error_codes/E0502.html · เปิดอ่าน 8 ธ.ค. 2026
  ข้อความ compiler จริงที่ Book แสดง (ch04-02): `error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable` พร้อมชี้ "immutable borrow occurs here" / "mutable borrow occurs here" / "immutable borrow later used here"
  แหล่ง: ch04-02 ลิงก์ข้างบน

- E0106: ขาด lifetime specifier
  > "This error indicates that a lifetime is missing from a type. If it is an error inside a function signature, the problem may be with failing to adhere to the lifetime elision rules (see below)."
  > "The lifetime elision rules require that any function signature with an elided output lifetime must either have: exactly one input lifetime, or, multiple input lifetimes, but the function must also be a method with a `&self` or `&mut self` receiver"
  แหล่ง: Error code E0106 · https://doc.rust-lang.org/error_codes/E0106.html · เปิดอ่าน 8 ธ.ค. 2026
  ข้อความ compiler จริงที่ Book แสดง (ch10-03): `error[E0106]: missing lifetime specifier` กับฟังก์ชัน `fn longest(x: &str, y: &str) -> &str` ชี้ "expected named lifetime parameter" และ help: "this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `x` or `y`" วิธีแก้ที่ compiler เสนอ: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`
  แหล่ง: ch10-03 · https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html

- ทุก error มีรหัสให้ดูคำอธิบายเพิ่มด้วย `rustc --explain`
  > "For more information about this error, try `rustc --explain E0382`."
  แหล่ง: ข้อความ compiler ใน ch04-01 (ลิงก์ข้างบน)

---

## 6. Ferris และ Rustacean

- Ferris เป็นมาสคอตไม่เป็นทางการของ Rust สร้างโดย Karen Rustad Tölva ซึ่งสละลิขสิทธิ์ทั้งหมดด้วย CC0
  > "unofficial mascot for Rust"  (ข้อความเกี่ยวกับ Ferris บนหน้า)
  > Karen Rustad Tölva "has waived all copyright and related or neighboring rights to Ferris the Rustacean."
  หน้าแสดงป้าย CC0 (ลิงก์ publicdomain/zero/1.0) และข้อความ "To the extent possible under law," นำหน้าการสละสิทธิ์
  แหล่ง: rustacean.net · https://www.rustacean.net/ · เปิดอ่าน 8 ธ.ค. 2026 · [หน้าเดียว; ผ่านตัวสรุปของ WebFetch ควรเปิดดูป้าย CC0 ด้วยตาก่อนใช้ภาพในเล่มจริง]

- Rustacean = คำที่ผู้ใช้ Rust เรียกตัวเอง และ Ferris เป็นปูสีส้ม
  > "Some Rust users refer to themselves as Rustaceans"
  > "have adopted an orange crab, Ferris (shown above), as their mascot."
  แหล่ง: Wikipedia, Rust (programming language) · https://en.wikipedia.org/wiki/Rust_(programming_language) · [แหล่งรอง; rustacean.net ไม่ได้นิยามคำว่า Rustacean]
  ใช้ในเอกสารทางการ: The Book Foreword เขียนว่า "an experienced Rustacean looking to refine your skills" (https://doc.rust-lang.org/book/foreword.html) แต่ไม่ได้นิยามคำ

---

## 7. แหล่งเรียนฟรีทางการและชุมชน

- รายการแหล่งเรียนที่หน้า Learn ของ rust-lang.org
  > The Rust Programming Language: gives "an overview of the language from first principles"
  > Rust By Example: "shows off a bunch of code" (สรุปจากหน้า)
  > Rustlings: command-line course ที่ "guides you through downloading and setting up the Rust toolchain"
  > Cargo Book: "A book on Rust's package manager and build system."
  แหล่ง: Learn Rust · https://www.rust-lang.org/learn · เปิดอ่าน 8 ธ.ค. 2026 · (หน้านี้ไม่ได้ลิสต์ Comprehensive Rust)

- The Rust Programming Language: ผู้เขียน Steve Klabnik, Carol Nichols, Chris Krycho; ฉบับพิมพ์โดย No Starch Press (3rd edition); เปิดออฟไลน์ได้ด้วย `rustup doc --book`
  > "by Steve Klabnik, Carol Nichols, and Chris Krycho, with contributions from the Rust Community"
  แหล่ง: Title page · https://doc.rust-lang.org/book/title-page.html · เปิดอ่าน 8 ธ.ค. 2026

- The Rust Programming Language ฉบับ Interactive (ควิซ + ภาพ visualization) จาก Brown University
  > "This book is an experimental fork of The Rust Programming Language, created by researchers at the Cognitive Engineering Lab at Brown University."
  แหล่ง: https://rust-book.cs.brown.edu/ · เปิดอ่าน 8 ธ.ค. 2026

- Rust by Example
  > "Rust by Example (RBE) is a collection of runnable examples that illustrate various Rust concepts and standard libraries."
  แหล่ง: https://doc.rust-lang.org/rust-by-example/ · เปิดอ่าน 8 ธ.ค. 2026

- Rustlings
  > "Small exercises to get you used to reading and writing Rust code - Recommended in parallel to reading the official Rust book"
  คำสั่งจากเว็บ rustlings.rust-lang.org: `cargo install rustlings` แล้ว `rustlings init` → `cd rustlings` → `rustlings`
  แหล่ง: https://github.com/rust-lang/rustlings (README) · https://rustlings.rust-lang.org/ · เปิดอ่าน 8 ธ.ค. 2026

- Exercism Rust track
  > "99 coding exercises for Rust on Exercism."
  หน้าระบุว่า "100% free" และมี personal mentoring จากอาสาสมัคร
  แหล่ง: https://exercism.org/tracks/rust · เปิดอ่าน 8 ธ.ค. 2026

- Comprehensive Rust (Google)
  > "This is a free Rust course developed by the Android team at Google."
  > "We call the first four course days Rust Fundamentals."
  สมมติฐานผู้เรียน: "assumes that you already know how to program" (ไม่เหมาะกับคนไม่เคยเขียนโปรแกรมเลย) · หน้าลิสต์คำแปล: อังกฤษ, โปรตุเกส-บราซิล, จีน (ตัวย่อ/ตัวเต็ม), ญี่ปุ่น, เกาหลี, Farsi, สเปน, ยูเครน; **ไม่มีภาษาไทย**
  แหล่ง: https://google.github.io/comprehensive-rust/ · เปิดอ่าน 8 ธ.ค. 2026

- ฉบับแปลภาษาไทยของ The Book: มีใน Appendix F ของ Book ชี้ไป github.com/rust-lang-th/book-th
  > "For resources in languages other than English. Most are still in progress"  (หน้า Appendix F; รายการภาษาไทยคือ "ไทย" ลิงก์ https://github.com/rust-lang-th/book-th)
  แหล่ง: Appendix F Translations · https://doc.rust-lang.org/book/appendix-06-translation.html · เปิดอ่าน 8 ธ.ค. 2026

- สถานะ repo ฉบับแปลไทย: ดูไม่เคลื่อนไหวมานาน ไม่ระบุว่าแปลจากฉบับไหน
  หน้า org: repo เดียวคือ book-th "The Rust Programming Language ฉบับแปลภาษาไทย", 41 stars, 11 forks, "last updated Jul 8, 2021"; หน้า repo: 28 commits, ไม่ระบุว่าแปลบทไหน/ฉบับไหน, ไม่มี URL เว็บที่เผยแพร่, มีโฟลเดอร์ `2018-edition`, `first-edition`, `second-edition`
  แหล่ง: https://github.com/rust-lang-th/book-th · https://github.com/rust-lang-th · เปิดอ่าน 8 ธ.ค. 2026 · [อาจล้าสมัย: อัปเดตล่าสุด ก.ค. 2021 จึงไม่ตรงกับ Rust 2024]

- ชุมชน Rust ภาษาไทย: ยังไม่พบกลุ่มทางการชื่อ "Rust Thailand" ที่เปิดดูหลักฐานได้ พบแต่ Solana Developer Thailand ซึ่งเป็นกลุ่มบล็อกเชนที่รวม Rust developer
  > "bring together Rust developers and blockchain enthusiasts in Thailand."
  หน้าระบุสมาชิก 1,241 คนใน Facebook group (ณ 2026) และ 812 คนใน Discord
  แหล่ง: Solana Developer Thailand · https://solana-thailand.github.io/genesis/journey · เปิดอ่าน 8 ธ.ค. 2026 · [แหล่งเดียว; เน้นบล็อกเชน ไม่ใช่ชุมชนทั่วไป]

- ช่องทางชุมชนสากลทางการ
  > "There are over 90 local Rust User Group meetups and several conferences in more than 35 countries." (สรุปจากหน้า) · ช่องทาง: Users Forum, Internals Forum, Rust Zulip, This Week in Rust, Code of Conduct
  แหล่ง: Rust Community · https://www.rust-lang.org/community · เปิดอ่าน 8 ธ.ค. 2026 · [ประโยคนี้ผ่านตัวสรุปของ WebFetch ไม่ใช่การคัดตรง]

---

## 8. Survey: Stack Overflow และ State of Rust

### Stack Overflow Developer Survey

- 2025: Rust เป็น most admired language ที่ 72% (Gleam 70%, Elixir 66%, Zig 64%)
  > "Rust is yet again the most admired programming language (72%), followed by Gleam (70%), Elixir (66%) and Zig (64%)."
  แหล่ง: Stack Overflow Developer Survey 2025, Technology · https://survey.stackoverflow.co/2025/technology/ · [ผ่าน r.jina.ai] · เปิดอ่าน 8 ธ.ค. 2026 · (หน้าไม่ระบุวันเผยแพร่ในส่วนที่ได้อ่าน)

- 2025: Cargo เป็นเครื่องมือ cloud development and infrastructure ที่ admired สูงสุด
  > "Cargo, which is the most admired (71%) cloud development and infrastructure tool this year."
  แหล่ง: ลิงก์เดียวกับข้างบน · [ผ่าน r.jina.ai; ข้อความถูกตัดโดยตัวสรุป ("excerpt")]

- 2025: สัดส่วนผู้ใช้ Rust (ตารางภาษา) ผู้ตอบทั้งหมด 14.8% และนักพัฒนาอาชีพ 14.5%
  แหล่ง: https://survey.stackoverflow.co/2025/technology/ · เปิดอ่าน 8 ธ.ค. 2026 · [ตัวเลขจากตาราง ผ่านตัวสรุป; base คำถามนี้ 31,771 คน (64.8%)]

- 2024: > "Rust continues to be the most-admired programming language with an 83% score this year."
  แหล่ง: Stack Overflow Developer Survey 2024, Technology · https://survey.stackoverflow.co/2024/technology · [ผ่าน r.jina.ai] · เปิดอ่าน 8 ธ.ค. 2026

- 2023: > "Rust is the most admired language, more than 80% of developers that use it want to use it again next year."
  แหล่ง: Stack Overflow Developer Survey 2023 · https://survey.stackoverflow.co/2023/ · [ผ่าน r.jina.ai] · เปิดอ่าน 8 ธ.ค. 2026

- 2022: ปีที่ 7 ที่ Rust เป็นภาษาที่ "most loved" (87%)
  > "Rust is on its seventh year as the most loved language with 87% of developers saying they want to continue using it."
  แหล่ง: Stack Overflow Developer Survey 2022 · https://survey.stackoverflow.co/2022/ · [ผ่าน r.jina.ai] · เปิดอ่าน 8 ธ.ค. 2026
  หมายเหตุสำหรับการเขียนเล่ม: หน้า 2023, 2024, 2025 รายงานว่า Rust ยังเป็นอันดับหนึ่งทั้งสามปี แต่ผมไม่ได้พบประโยคทางการที่นับ "ปีที่ N ติดต่อกัน" ของปี 2025 ห้ามนับเลขเอง ให้เขียนว่า "อันดับหนึ่งตั้งแต่ ... " โดยอ้างเฉพาะ "seventh year" ของปี 2022 และ "yet again" ของปี 2025

- 2026 (ล่าสุด): admired 67.4%, desired 26.3%, used 18.0% (ฐาน n = 14,099 สำหรับคำถามภาษา)
  > "67% of Rust users want to continue using Rust."  (หัวข้อบนหน้า)
  > "Desired = 'Want to use' / Admired = 'Have used' & 'Want to use'."
  แหล่ง: Stack Overflow Developer Survey 2026, Technology data · https://survey.stackoverflow.co/2026/technology/data · เปิดอ่าน 8 ธ.ค. 2026 (หน้าไม่ระบุวันเผยแพร่) · [ตัวเลขผ่านตัวสรุปของ WebFetch; ควรเปิดหน้าดูตารางเองก่อนอ้างตัวเลข]
  [ขัดกัน/ระวัง: จำนวนผู้ตอบหน้าข้อมูลภาษา (14,099) น้อยกว่า 2025 (31,771) มาก ตัวเลขข้ามปีจึงเทียบกันตรง ๆ ไม่ได้ ควรตรวจวิธีเก็บข้อมูลปี 2026 ก่อนเขียนว่า "ลดลง" หน้า 2026 แจ้งว่าอันดับ admired สูงสุดคือ Elm 94.1% แต่ฐานเพียง 17 คน]
  หน้า 2026 /technology/ แสดงรายการภาษาที่ใช้มากสุด 10 อันดับ โดย Rust ไม่ติด (C++ อันดับ 10 ที่ 24.3%, JavaScript อันดับ 1 ที่ 62.0%) แหล่ง: https://survey.stackoverflow.co/2026/technology/

- ผู้ตอบทั้งหมดของ SO Survey 2026: > "More than 30K technologists from 169 countries have shared their thoughts with us." (30,903 responses ตามแผงสถิติ)
  แหล่ง: https://survey.stackoverflow.co/2026/ · เปิดอ่าน 8 ธ.ค. 2026 · [ขัดกันเล็กน้อยกับ n=14,099 ของคำถามภาษา เพราะเป็นฐานคำถามต่างกัน]

### State of Rust Survey (ทางการ blog.rust-lang.org)

- 2025 State of Rust Survey (ออก 2 มี.ค. 2026): ผู้ตอบ 7,156 คน เก็บข้อมูล 17 พ.ย. - 17 ธ.ค. 2025 เป็นการสำรวจครั้งที่ 10
  > "collected 7156 responses"
  > "The survey ran for 30 days (from November 17th to December, 17th 2025)"
  > "we cannot extrapolate too much from a mere 7 000 answers"
  แหล่ง: 2025 State of Rust Survey Results · https://blog.rust-lang.org/2026/03/02/2025-State-Of-Rust-Survey-results · 2 มี.ค. 2026

- 2025 survey: ปัญหาเรื่องทรัพยากร (compile time) ยังติดอันดับต้น และคนกังวลว่าภาษาจะซับซ้อนขึ้น (หน้าไม่ให้เปอร์เซ็นต์ในข้อความ ตัวเลขน่าจะอยู่ในกราฟรูปภาพ)
  > "resource usage (slow compile times and storage usage) is still up there."
  > "But at the same time concerns persist about the language becoming more and more complex."
  แหล่ง: ลิงก์เดียวกับข้างบน · 2 มี.ค. 2026

- 2024 State of Rust Survey (ออก 13 ก.พ. 2025): ผู้ตอบ 7,310 คน; ใช้ Rust ทำงานเป็นส่วนใหญ่ของโค้ด 38% (ปีก่อน 34%); ในกลุ่มผู้ใช้ 53% ใช้ทุกวันหรือเกือบทุกวัน
  > "more and more people use Rust at work for the majority of their coding, 38% vs 34% from last year"
  > "Of those who used Rust in 2024, 53% did so on a daily (or nearly daily) basis"
  แหล่ง: 2024 State of Rust Survey Results · https://blog.rust-lang.org/2025/02/13/2024-State-Of-Rust-Survey-results/ · 13 ก.พ. 2025

- 2024 survey: compile ช้าเป็นปัญหาอันดับต้น
  > "Perhaps unsurprisingly, slow compilation was at the top of the list, as it seems to be a perennial concern of Rust users."
  แหล่ง: ลิงก์ 2024 ข้างบน · 13 ก.พ. 2025

- 2024 survey: ความยากเป็นเหตุผลหลักที่คนไม่ใช้ Rust (31% ของผู้ที่ไม่ได้เป็นผู้ใช้ Rust) และเหตุผลที่พบบ่อยที่สุดคือยังไม่มีโอกาสลอง
  > "around 31% of those who did not identify as Rust users cited the perception of difficulty"
  > "The most common reason for not using Rust was that the respondents simply haven't had the chance to try it yet."
  แหล่ง: ลิงก์ 2024 ข้างบน · 13 ก.พ. 2025

- 2024 survey: ความกังวลเรื่องภาษาซับซ้อนเกินไปยังเป็นคำตอบอันดับต้น
  > "one of the top answers remained the worry that Rust will become too complex."
  แหล่ง: ลิงก์ 2024 ข้างบน · 13 ก.พ. 2025

### JetBrains (ผู้ขายเครื่องมือ Rust)

- JetBrains Rust Developer Ecosystem Survey 2025 (บทความ 11 ก.พ. 2026 จาก URL): 26% ใช้ Rust ในโปรเจกต์ระดับมืออาชีพ, 65% ใช้กับงานอดิเรก/ข้างเคียง, 52% กำลังเรียนอยู่, 30% เริ่มใช้เมื่อไม่ถึงเดือนก่อน
  > "At the same time, 26% of developers already use Rust in professional projects."
  > "52% report that they are currently learning the language."
  > "In 2025, 30% of respondents reported that they started using Rust less than a month ago."
  แหล่ง: JetBrains Blog, State of Rust 2025 · https://blog.jetbrains.com/rust/2026/02/11/state-of-rust-2025/ · 11 ก.พ. 2026 (วันที่อนุมานจาก URL; ดึงผ่าน r.jina.ai เพราะ 403 ตรง) · [ผู้ขายรายงานเอง: JetBrains ขาย RustRover; ผู้ตอบมาจากฐานผู้ใช้ JetBrains อาจเอนเอียง]

---

## 9. Compile time ช้า และ learning curve (สรุปตามแหล่งทางการ/สำรวจ)

- compile ช้าเป็นเรื่องที่ผู้ใช้รายงานซ้ำทุกปี (ดูข้อ State of Rust 2024 และ 2025 ด้านบน)
- ผลของ `--release`: เปิด optimization ทำให้โปรแกรมเร็วขึ้น แต่ใช้เวลา compile นานขึ้น
  > "The optimizations make your Rust code run faster, but turning them on lengthens the time it takes for your program to compile."
  แหล่ง: ch01-03 · https://doc.rust-lang.org/book/ch01-03-hello-cargo.html
- `cargo check` เร็วกว่า `cargo build` เพราะข้ามการสร้าง executable (ดูหมวด 3) ใช้ตรวจโค้ดระหว่างเขียน
- ความยากในการเรียน: แหล่งทางการให้ตัวเลขเดียวคือ 31% ของผู้ไม่ใช้ Rust ในปี 2024 อ้าง "perception of difficulty" (ดูหมวด 8) ส่วน JetBrains รายงานว่า 52% กำลังเรียนอยู่ [ผู้ขายรายงานเอง] ไม่มีแหล่งที่เปิดอ่านแล้วระบุ "ใช้เวลากี่เดือนถึงจะคล่อง"

---

## ข้อควรระวัง/ความเข้าใจผิดที่พบบ่อย

- ห้ามเขียนว่า Rust ออกครั้งแรกปี 2015 โดยไม่แยก: โปรเจกต์เริ่มปี 2006 (Hoare), Mozilla สนับสนุนปี 2009, 1.0 stable วันที่ 15 พ.ค. 2015
- "Rust Foundation ก่อตั้ง 2021" แหล่งที่เปิดได้ระบุวันประกาศ 8 ก.พ. 2021 ผ่าน InfoQ และ Wikipedia (หน้า blog.rust-lang.org/2021/02/08 เปิดไม่ได้ 404) ชื่อสมาชิก 5 รายเป็นรายชื่อ "founding member companies" ไม่ใช่สมาชิกปัจจุบัน (ปัจจุบันมี Platinum 9 ราย รวม OpenAI, Meta, NVIDIA)
- Mozilla ไม่ได้ "สร้าง" Rust: Hoare เริ่มเอง (ตามแหล่ง) แล้ว Mozilla สนับสนุนปี 2009
- ที่มาของชื่อ Rust: มีแหล่งเดียวที่เปิดอ่านได้ (MIT Tech Review) ว่าตั้งตามเชื้อรา ส่วนเรื่อง "robust" ที่เคยเห็นใน Wikipedia ผมไม่ได้ยืนยัน จึงไม่ควรใส่ในเล่ม
- เวอร์ชัน: Rust ไม่ได้อยู่ที่ 1.8x/1.9x แล้ว ณ ธ.ค. 2026 stable คือ 1.100.1 และ The Book ปัจจุบันเขียนสำหรับ 1.98.0+ ถ้าตัวอย่างในเล่มรันบน 1.85+ ได้ก็ใช้ edition 2024 ได้ แต่ให้รันทดสอบจริงก่อนอ้าง
- "Rust 2024" คือ edition ไม่ใช่เวอร์ชันของ compiler (ออกพร้อม 1.85.0) ส่วน `edition` ใน Cargo.toml คือสิ่งที่ `cargo new` ตั้งเป็น "2024" ในรุ่นปัจจุบัน
- ข้อความ error ใน Book เป็นของเวอร์ชัน compiler ตอนที่ Book ถูก build เลขบรรทัดและถ้อยคำ help อาจต่างจากเครื่องผู้อ่านเล็กน้อย
- Comprehensive Rust ไม่มีฉบับภาษาไทย และสมมติว่าผู้เรียนเขียนโปรแกรมเป็นแล้ว ไม่เหมาะกับกลุ่มที่ไม่เคยเขียนโค้ด
- ฉบับแปล Book ภาษาไทย (rust-lang-th/book-th) ไม่ได้อัปเดตตั้งแต่ ก.ค. 2021 ห้ามแนะนำว่าตรงกับ Rust ปัจจุบัน
- Stack Overflow 2026: ฐานผู้ตอบคำถามภาษา (14,099) ไม่เท่ากับปีก่อน และ Elm ขึ้นอันดับ 1 admired ด้วยฐาน 17 คน อย่าสรุปว่า Rust "ตกอันดับ" โดยไม่ตรวจตารางเอง
- "admired" ไม่ใช่ "used": 72% (2025) คือสัดส่วนผู้ที่ใช้แล้วอยากใช้ต่อ ส่วนคนที่ใช้ Rust จริง 14.8% ของผู้ตอบ
- JetBrains survey เป็นข้อมูลของผู้ขายเครื่องมือ (RustRover) ใช้ตัวเลขนั้นได้เฉพาะติดป้าย [ผู้ขายรายงานเอง]

## ยังหาไม่ได้

- เอกสารทางการ/ข้อความ blog.rust-lang.org ของประกาศ Rust Foundation วันที่ 8 ก.พ. 2021 (URL ที่ลองให้ 404; มี InfoQ และ Wikipedia แทน)
- ที่มาของชื่อ Rust จากปากของ Graydon Hoare โดยตรง (interview ของ InfoQ 2012 / The New Stack ไม่ได้เปิดอ่าน); คำอธิบาย "robust subsequence" ยังไม่ยืนยัน
- ตัวเลขเปอร์เซ็นต์ของ State of Rust 2025 (ใช้ในที่ทำงาน, กังวลอะไรมากสุด, compile time) ข้อความในโพสต์ที่อ่านได้ไม่มีตัวเลขเหล่านี้ (น่าอยู่ในกราฟ); ตัวเลขที่ WebSearch สรุปมา (48.8% enterprise, 42.1% "not enough industry usage") มาจากแหล่งรอง ไม่ได้เปิดยืนยัน จึงไม่นำมาใช้
- จำนวนปีที่ Rust ได้ most admired ติดต่อกันถึงปี 2025 ตามประโยคทางการ (มีเฉพาะ "seventh year" ปี 2022)
- ชุมชน Rust ไทยโดยตรง (เช่น กลุ่ม Facebook "Rust Thailand") ยังไม่พบหลักฐานที่เปิดอ่านได้; Solana Developer Thailand เป็นชุมชนบล็อกเชน
- เอกสารทางการที่บอกระยะเวลาเรียนรู้ Rust ให้คล่อง
- สถานะ Mozilla ใน Rust Foundation ปัจจุบัน (ระดับสมาชิก) ไม่ได้เปิดหน้า Gold/Silver
- ตาราง SO Survey 2026 ฉบับเต็มเพื่อตรวจ 67.4% ด้วยตา (ได้ตัวเลขผ่านตัวสรุปของ WebFetch)
