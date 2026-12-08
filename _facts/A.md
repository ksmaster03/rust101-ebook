# ข้อเท็จจริงจาก A-language.md

หมายเหตุ: ประโยคใน `>` คือข้อความที่ research ได้จาก WebFetch (ผ่านตัวสรุป อาจตัดเครื่องหมาย Markdown) ก่อนอ้างตัวต่อตัวควรเปิดต้นฉบับเทียบ · "เปิด 2026-12-08" = วันที่เปิดอ่านแหล่งที่ไม่มีวันเผยแพร่ · BOOK = https://doc.rust-lang.org/book/ (ต่อท้ายด้วยชื่อหน้าที่ระบุ)

## ทั่วไป
- **ณ 8 ธ.ค. 2026 stable ล่าสุดคือ Rust 1.100.1 (27 พ.ย.) และ 1.100.0 (12 พ.ย.)** > "Nov. 27: Announcing Rust 1.100.1" / "Nov. 12: Announcing Rust 1.100.0" แหล่ง: Rust Blog · https://blog.rust-lang.org/ · เปิด 2026-12-08
- **1.100.1 เป็น point release แก้ regression เรื่อง Iterator** แหล่ง: https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/ · 2026-11-27 [สรุปความจากหน้า]
- **main ทดสอบ `rust:latest` ใน Docker: rustc 1.100.1 (20ddd0171 2026-11-25), cargo 1.100.1 (3acc79c0c 2026-11-05) โปรเจกต์ edition 2024 + serde/serde_json คอมไพล์รันผ่าน พิมพ์ไทยถูกต้อง** > "rustc 1.100.1 (20ddd0171 2026-11-25)" แหล่ง: `_verified-main.md` · 2026-12-08 [ตรวจโดย main]
- **The Book ฉบับปัจจุบันสมมติว่าใช้ Rust 1.98.0 ขึ้นไปและ edition 2024** > "This version of the text assumes you're using Rust 1.98.0 (released 2026-08-20) or later with `edition = "2024"` in the Cargo.toml file of all projects" แหล่ง: BOOK title-page.html · เปิด 2026-12-08

## ch01
- **Hoare เริ่ม Rust เป็นโปรเจกต์ส่วนตัวปี 2006 ขณะทำงานที่ Mozilla** > "Rust was just a side project at first." แหล่ง: MIT Technology Review · https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/ · 2023-02-14 
- **Mozilla สนับสนุน Rust อย่างเป็นทางการปี 2009** > "In 2009, Mozilla decided to officially sponsor Rust." แหล่ง: MIT Technology Review (ลิงก์ข้างบน) · 2023-02-14
- **ชื่อ Rust มาจากกลุ่มเชื้อราที่ทนทาน** > "He named it Rust, after a group of remarkably hardy fungi that are, he says, "over-engineered for survival."" แหล่ง: MIT Technology Review (ลิงก์ข้างบน) · 2023-02-14 [แหล่งเดียว ต้องเขียนว่า "ตามที่สื่อรายงาน"]
- **Rust 1.0 ออก 15 พ.ค. 2015 เริ่มรอบออกรุ่นทุก 6 สัปดาห์** > "This means that we'll be issuing regular releases every six weeks, just like the Firefox and Chrome web browsers." แหล่ง: Rust Blog · https://blog.rust-lang.org/2015/05/15/Rust-1.0/ · 2015-05-15
- **Rust Foundation ประกาศ 8 ก.พ. 2021 โดย 5 บริษัทผู้ก่อตั้ง (AWS, Huawei, Google, Microsoft, Mozilla)** > "AWS, Huawei, Google, Microsoft, and Mozilla will serve as the foundation's founding member companies." แหล่ง: InfoQ · https://www.infoq.com/news/2021/02/rust-foundation-announced · 2021-02-08 [ลิงก์ blog.rust-lang.org ของประกาศนี้ 404]
- **Platinum ปัจจุบัน: Arm, AWS, Google, Huawei, Meta, Microsoft, NVIDIA, OpenAI, Solana Foundation** > "Membership tiers include Platinum, Gold, Silver, and Associate in descending order of investment." แหล่ง: Rust Foundation · http://rustfoundation.org/members/ · เปิด 2026-12-08 [หน้าไม่ระบุวันที่; ห้ามอ้างสถานะ Mozilla]
- **Ferris เป็นมาสคอตไม่เป็นทางการ ผู้สร้าง Karen Rustad Tölva สละลิขสิทธิ์ทั้งหมด (CC0)** > "unofficial mascot for Rust" / Karen Rustad Tölva "has waived all copyright and related or neighboring rights to Ferris the Rustacean." แหล่ง: https://www.rustacean.net/ · เปิด 2026-12-08 [หน้าเดียว ผ่านตัวสรุป เปิดดูป้าย CC0 ด้วยตาก่อนใช้ภาพ]
- **Rustacean คือคำที่ผู้ใช้เรียกตัวเอง Ferris คือปูสีส้ม** > "Some Rust users refer to themselves as Rustaceans" แหล่ง: Wikipedia · https://en.wikipedia.org/wiki/Rust_(programming_language) · เปิด 2026-12-08 [แหล่งรอง]
- **SO Survey 2026 (ตารางจริง): Rust Desired 26.3% Admired 67.4% ฐาน n = 14,099; มีผู้ใช้ Rust 2,542 คน = 18.0%** > "26% want to use Rust, 67% of Rust users want to continue using Rust" แหล่ง: https://survey.stackoverflow.co/2026/technology/data · 2026-12-08 [ตรวจโดย main; แก้: research เดิมได้ตัวเลขผ่านตัวสรุป ใช้ค่าของ main] ภาษาที่ admired สูงกว่า Rust: Odin 82.4%, Elm 94.1% ผู้ใช้น้อยมาก (Elixir 62.1%) **คำที่ main กำหนด:** "ผลสำรวจ Stack Overflow ปี 2026 (ข้อมูลที่เผยแพร่ ณ ธ.ค. 2569) คนที่ใช้ Rust อยู่ 67.4% อยากใช้ต่อ ลดจาก 72% ของปี 2025 แต่ผู้ตอบปี 2026 น้อยกว่าปีก่อนมาก จึงเทียบข้ามปีตรง ๆ ไม่ได้" ห้ามเขียนว่า Rust ยังเป็นอันดับหนึ่งปี 2026
- **SO 2025: Rust most admired 72% (Gleam 70%, Elixir 66%, Zig 64%)** > "Rust is yet again the most admired programming language (72%), followed by Gleam (70%), Elixir (66%) and Zig (64%)." แหล่ง: https://survey.stackoverflow.co/2025/technology/ · เปิด 2026-12-08 [ผ่าน r.jina.ai] ผู้ใช้ Rust 14.8% ของผู้ตอบ (ฐาน 31,771)
- **SO 2024: 83% และ SO 2022: ปีที่ 7 most loved 87%** > "Rust continues to be the most-admired programming language with an 83% score this year." (2024, https://survey.stackoverflow.co/2024/technology) / "Rust is on its seventh year as the most loved language with 87% of developers saying they want to continue using it." (2022, https://survey.stackoverflow.co/2022/) · เปิด 2026-12-08 [ผ่าน r.jina.ai ทั้งคู่; อ้างเลข "ปีที่ N" ได้เฉพาะปี 2022]
- **State of Rust 2025 (2 มี.ค. 2026): ผู้ตอบ 7,156 คน ครั้งที่ 10; compile time ยังติดอันดับต้น; กังวลภาษาซับซ้อนขึ้น** > "collected 7156 responses" / "resource usage (slow compile times and storage usage) is still up there." / "But at the same time concerns persist about the language becoming more and more complex." แหล่ง: https://blog.rust-lang.org/2026/03/02/2025-State-Of-Rust-Survey-results · 2026-03-02 (ใช้ได้ใน ch15 แต่หน้านี้ไม่พูดถึง async)
- **State of Rust 2024 (13 ก.พ. 2025): ผู้ตอบ 7,310 คน; ใช้ที่ทำงานเป็นส่วนใหญ่ของโค้ด 38% (ปีก่อน 34%); compile ช้าอยู่บนสุด; 31% ของผู้ไม่ใช่ผู้ใช้อ้างว่ายาก** > "more and more people use Rust at work for the majority of their coding, 38% vs 34% from last year" / "slow compilation was at the top of the list" / "around 31% of those who did not identify as Rust users cited the perception of difficulty" แหล่ง: https://blog.rust-lang.org/2025/02/13/2024-State-Of-Rust-Survey-results/ · 2025-02-13
- **JetBrains Rust Survey 2025: 26% ใช้ในงานมืออาชีพ, 52% กำลังเรียนอยู่, 30% เริ่มใช้ไม่ถึงเดือน (ใช้ได้ใน ch20)** > "At the same time, 26% of developers already use Rust in professional projects." / "52% report that they are currently learning the language." แหล่ง: JetBrains Blog · https://blog.jetbrains.com/rust/2026/02/11/state-of-rust-2025/ · 2026-02-11 (อนุมานจาก URL) [ผู้ขายรายงานเอง: ขาย RustRover; ผ่าน r.jina.ai เพราะ 403]

## ch02
- **Rust เป็นภาษา ahead-of-time compiled ส่งไฟล์ executable ให้คนอื่นรันได้โดยไม่ต้องติดตั้ง Rust** > "Rust is an ahead-of-time compiled language, meaning you can compile a program and give the executable to someone else, and they can run it even without having Rust installed." แหล่ง: BOOK ch01-02-hello-world.html · เปิด 2026-12-08

## ch03
- **ติดตั้ง Linux/macOS** > curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh แหล่ง: https://www.rust-lang.org/tools/install · เปิด 2026-12-08 (The Book เรียงอาร์กิวเมนต์ต่างเล็กน้อย ความหมายเท่ากัน)
- **ติดตั้ง Windows: รัน rustup-init.exe และต้องมี MSVC build tools** > "If you are running Windows, download and run rustup-init.exe then follow the on-screen instructions." / "On Windows, Rust additionally requires the MSVC build tools for Visual Studio 2013 or later." แหล่ง: https://www.rust-lang.org/tools/install · เปิด 2026-12-08
- **Windows: workload "Desktop Development with C++" + English language pack; component ขั้นต่ำ "MSVC v143 - VS 2022 C++ x64/x86 build tools (Latest)", "Windows 11 SDK (10.0.22621.0)"** > "make sure the English language pack is installed in addition to your preferred language." แหล่ง: rustup book · https://rust-lang.github.io/rustup/installation/windows-msvc.html · เปิด 2026-12-08 [เลขรุ่น component อาจเปลี่ยน ตรวจก่อนเขียน]
- **macOS/Linux ต้องมี C compiler** > "On macOS, you can get a C compiler by running: $ xcode-select --install" / "Linux users should generally install GCC or Clang" (Ubuntu: `build-essential`) แหล่ง: BOOK ch01-01-installation.html · เปิด 2026-12-08
- **ตรวจ/อัปเดต/ถอน/เปิดเอกสาร** > $ rustc --version / $ rustup update / $ rustup self uninstall / `rustup doc` แหล่ง: BOOK ch01-01-installation.html · เปิด 2026-12-08
- **`println!` ที่มี `!` คือ macro** > "using a `!` means that you're calling a macro instead of a normal function and that macros don't always follow the same rules as functions." แหล่ง: BOOK ch01-02-hello-world.html · เปิด 2026-12-08
- **`cargo new` ตั้ง git repo + .gitignore และ Cargo.toml ใช้ `edition = "2024"` (package: name, version "0.1.0", edition; `[dependencies]` ว่าง)** > "It has also initialized a new Git repository along with a .gitignore file." แหล่ง: BOOK ch01-03-hello-cargo.html · เปิด 2026-12-08
- **cargo build/run/check/--release** > "This command creates an executable file in target/debug/hello_cargo (or target\debug\hello_cargo.exe on Windows)" / "`cargo check` is much faster than `cargo build` because it skips the step of producing an executable" (ตัดคำ Often) / "The optimizations make your Rust code run faster, but turning them on lengthens the time it takes for your program to compile." (release ได้ไฟล์ใน target/release) แหล่ง: BOOK ch01-03-hello-cargo.html · เปิด 2026-12-08
- **rustfmt, Clippy, rustfix (ใช้จริง ch13)** > "The rustfmt tool reformats your code according to the community code style." / "The Clippy tool is a collection of lints to analyze your code so that you can catch common mistakes and improve your Rust code. Clippy is included with standard Rust installations." แหล่ง: BOOK appendix-04-useful-development-tools.html · เปิด 2026-12-08
- **rust-analyzer เป็น LSP ให้ completion/goto definition ใน VS Code, Emacs, Vim** > "It provides features like completion and goto definition for many code editors, including VS Code, Emacs and Vim." แหล่ง: https://rust-analyzer.github.io/ · เปิด 2026-12-08
- **Rust Playground ลองก่อนติดตั้ง (stable/beta/nightly, rustfmt/Clippy)** > "The playground allows you to experiment with Rust before you install it locally" แหล่ง: README https://github.com/rust-lang/rust-playground (ใช้งาน https://play.rust-lang.org/) · เปิด 2026-12-08
- **ดูคำอธิบาย error ด้วย `rustc --explain`** > "For more information about this error, try `rustc --explain E0382`." แหล่ง: BOOK ch04-01-what-is-ownership.html · เปิด 2026-12-08
- **Rust 2024 edition ออกพร้อม 1.85.0 วันที่ 20 ก.พ. 2025 ("Rust 2024" คือ edition ไม่ใช่เวอร์ชัน compiler)** > "The Rust team is happy to announce a new version of Rust, 1.85.0. This stabilizes the 2024 edition as well." แหล่ง: https://blog.rust-lang.org/2025/02/20/Rust-1.85.0/ · 2025-02-20
- **Edition คือกลไก opt-in; ออกราวทุก 3 ปี; crate ต่าง edition ใช้ร่วมกันได้** > "Editions are a mechanism for opt-in changes that may otherwise pose a backwards compatibility risk." / "crates in one edition must seamlessly interoperate with those compiled with other editions." แหล่ง: https://doc.rust-lang.org/edition-guide/editions/index.html · BOOK appendix-05-editions.html · เปิด 2026-12-08 [ "ค่าเริ่มต้น 2015 ถ้าไม่มี key edition" เป็นข้อสรุปของ research ไม่มีประโยคต้นฉบับ]

## ch06
- **match ต้องครอบคลุมทุกกรณี; `_` จับทุกค่า (ใช้ได้ใน ch09)** > "Matches in Rust are exhaustive: We must exhaust every last possibility in order for the code to be valid." / "`_` is a special pattern that matches any value and does not bind to that value." แหล่ง: BOOK ch06-02-match.html · เปิด 2026-12-08

## ch07
- **กฎ ownership 3 ข้อ** > "Each value in Rust has an owner." / "There can only be one owner at a time." / "When the owner goes out of scope, the value will be dropped." แหล่ง: BOOK ch04-01-what-is-ownership.html · เปิด 2026-12-08
- **Move และ drop** > "Rust also invalidates the first variable, instead of being called a shallow copy, it's known as a move." / "Rust calls `drop` automatically at the closing curly bracket." แหล่ง: BOOK ch04-01 · เปิด 2026-12-08
- **E0382 ใช้หลัง move; ทางแก้: ยืม `&`, `.clone()`, ทำ type เป็น `Copy`, หรือ `Rc`/`RefCell`** > "A variable was used after its contents have been moved elsewhere." / "Sometimes we don't want a reference, but a duplicate. All types marked `Clone` can be duplicated by calling `.clone()`." แหล่ง: https://doc.rust-lang.org/error_codes/E0382.html · เปิด 2026-12-08
- **ข้อความ compiler จริงใน Book (บรรทัดสำคัญ)** > error[E0382]: borrow of moved value: `s1` / "value moved here" / "value borrowed here after move" / help: consider cloning the value if the performance cost is acceptable แหล่ง: BOOK ch04-01 · เปิด 2026-12-08 [ของเวอร์ชันตอน build Book ถ้อยคำอาจต่างจากเครื่องผู้อ่าน]

## ch08
- **นิยาม reference และกฎ 2 ข้อ** > "Unlike a pointer, a reference is guaranteed to point to a valid value of a particular type for the life of that reference." / "At any given time, you can have either one mutable reference or any number of immutable references." / "References must always be valid." แหล่ง: BOOK ch04-02-references-and-borrowing.html · เปิด 2026-12-08
- **Data race และ Rust ปฏิเสธคอมไพล์ (ใช้ได้ใน ch15)** > "A data race is similar to a race condition and happens when these three behaviors occur: Two or more pointers access the same data at the same time. At least one of the pointers is being used to write to the data. There's no mechanism being used to synchronize access to the data." แหล่ง: BOOK ch04-02 · เปิด 2026-12-08
- **E0499 ยืม mutable ซ้ำ** > "A variable was borrowed as mutable more than once." แหล่ง: https://doc.rust-lang.org/error_codes/E0499.html · เปิด 2026-12-08 (compiler ใน Book: `error[E0499]: cannot borrow `s` as mutable more than once at a time` · BOOK ch04-02)
- **E0502 ยืมซ้ำด้วยความเปลี่ยนแปลงได้ต่างกัน** > "A variable already borrowed with a certain mutability (either mutable or immutable) was borrowed again with a different mutability." แหล่ง: https://doc.rust-lang.org/error_codes/E0502.html · เปิด 2026-12-08
- **lifetimes มีไว้กัน dangling reference** > "The main aim of lifetimes is to prevent dangling references, which, if they were allowed to exist, would cause a program to reference data other than the data it's intended to reference." แหล่ง: BOOK ch10-03-lifetime-syntax.html · เปิด 2026-12-08
- **E0106 ขาด lifetime specifier** > "This error indicates that a lifetime is missing from a type." แหล่ง: https://doc.rust-lang.org/error_codes/E0106.html · เปิด 2026-12-08 (Book: `error[E0106]: missing lifetime specifier` กับ `fn longest(x: &str, y: &str) -> &str` · BOOK ch10-03)

## ch09
- **struct จัดกลุ่ม field; enum คือค่าหนึ่งในชุดที่เป็นไปได้** > "To define a struct, we enter the keyword `struct` and name the entire struct." (BOOK ch05-01-defining-structs.html) / "enums give you a way of saying a value is one of a possible set of values." (BOOK ch06-01-defining-an-enum.html) · เปิด 2026-12-08
- **Option แทน null; ต้องแปลงเป็น T ก่อนใช้; หน้าอ้าง Tony Hoare "I call it my billion-dollar mistake."** > "because `Option<T>` and `T` (where `T` can be any type) are different types, the compiler won't let us use an `Option<T>` value as if it were definitely a valid value." แหล่ง: BOOK ch06-01-defining-an-enum.html · เปิด 2026-12-08

## ch10
- **แบ่ง error เป็น recoverable/unrecoverable ไม่มี exceptions** > "Rust doesn't have exceptions. Instead, it has the type `Result<T, E>` for recoverable errors and the `panic!` macro that stops execution when the program encounters an unrecoverable error." แหล่ง: BOOK ch09-00-error-handling.html · เปิด 2026-12-08
- **panic! พิมพ์ข้อความ unwind แล้วจบ** > "By default, these panics will print a failure message, unwind, clean up the stack, and quit." แหล่ง: BOOK ch09-01-unrecoverable-errors-with-panic.html · เปิด 2026-12-08
- **`?` ส่ง Err ขึ้นไป ใช้ได้เฉพาะในฟังก์ชันที่ return type เข้ากัน** > "If the value is an `Err`, the `Err` will be returned from the whole function as if we had used the `return` keyword so that the error value gets propagated to the calling code." / "The `?` operator can only be used in functions whose return type is compatible with the value the `?` is used on." แหล่ง: BOOK ch09-02-recoverable-errors-with-result.html · เปิด 2026-12-08

## ch11
- **Closure จับค่าจาก scope ได้** > "Rust's closures are anonymous functions you can save in a variable or pass as arguments to other functions. ... Unlike functions, closures can capture values from the scope in which they're defined." แหล่ง: BOOK ch13-01-closures.html · เปิด 2026-12-08 [คำอธิบาย FnOnce/FnMut/Fn ใน research เป็นการย่อ ตรวจต้นฉบับก่อนอ้าง]
- **Iterator lazy และเป็น zero-cost abstraction** > "In Rust, iterators are lazy, meaning they have no effect until you call methods that consume the iterator to use it up." / "Iterators are one of Rust's zero-cost abstractions, by which we mean that using the abstraction imposes no additional runtime overhead." แหล่ง: BOOK ch13-02-iterators.html · ch13-04-performance.html · เปิด 2026-12-08

## ch12
- **Trait และ orphan rule** > "A trait defines the functionality a particular type has and can share with other types." / "Traits are similar to a feature often called interfaces in other languages, although with some differences." / "we can implement a trait on a type only if either the trait or the type, or both, are local to our crate." แหล่ง: BOOK ch10-02-traits.html · เปิด 2026-12-08
- **Generics และ monomorphization ไม่มี runtime cost** > "Monomorphization is the process of turning generic code into specific code by filling in the concrete types that are used when compiled." / "we pay no runtime cost for using generics." แหล่ง: BOOK ch10-01-syntax.html · เปิด 2026-12-08
- **Lifetime annotation ไม่เปลี่ยนอายุ reference (ดู E0106 ที่ ch08)** > "Lifetime annotations don't change how long any of the references live." แหล่ง: BOOK ch10-03-lifetime-syntax.html · เปิด 2026-12-08
- **กฎ elision 3 ข้อ** > "The first rule is that the compiler assigns a lifetime parameter to each parameter that's a reference." / "if there is exactly one input lifetime parameter, that lifetime is assigned to all output lifetime parameters" / ข้อ 3: มี `&self` หรือ `&mut self` ใน method lifetime ของ `self` ถูกกำหนดให้ output ทั้งหมด (ย่อความ ดูต้นฉบับ) แหล่ง: BOOK ch10-03 · เปิด 2026-12-08

## ch13
- **Package/Crate/Module/Path** > "Packages: A Cargo feature that lets you build, test, and share crates" / "Crates: A tree of modules that produces a library or executable" / "A crate is the smallest amount of code that the Rust compiler considers at a time." แหล่ง: BOOK ch07-00-managing-growing-projects-with-packages-crates-and-modules.html · ch07-01-packages-and-crates.html · เปิด 2026-12-08
- **เทสต์คือฟังก์ชันที่มี attribute `test` ล้มเมื่อ panic; ผลตัวอย่าง `test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s`** > "Tests fail when something in the test function panics." แหล่ง: BOOK ch11-01-writing-tests.html · เปิด 2026-12-08

## ch15
- **Fearless concurrency** > "By leveraging ownership and type checking, many concurrency errors are compile-time errors in Rust rather than runtime errors." / "We've nicknamed this aspect of Rust fearless concurrency." แหล่ง: BOOK ch16-00-concurrency.html · เปิด 2026-12-08
- **thread::spawn, JoinHandle, โมเดล 1:1** > "To create a new thread, we call the `thread::spawn` function and pass it a closure" / "The Rust standard library uses a 1:1 model of thread implementation, whereby a program uses one operating system thread per one language thread." แหล่ง: BOOK ch16-01-threads.html · เปิด 2026-12-08

## ch20
- **unsafe มีเพราะ static analysis ระมัดระวัง; ปลดล็อก 5 อย่าง; ไม่ปิด borrow checker** > "Unsafe Rust exists because, by nature, static analysis is conservative." / 1. Dereference a raw pointer. 2. Call an unsafe function or method. 3. Access or modify a mutable static variable. 4. Implement an unsafe trait. 5. Access fields of `union`s. / "`unsafe` doesn't turn off the borrow checker or disable any of Rust's other safety checks" แหล่ง: BOOK ch20-01-unsafe-rust.html · เปิด 2026-12-08
- **หน้า Learn ลิสต์ The Book, Rust By Example, Rustlings, Cargo Book (ไม่ลิสต์ Comprehensive Rust)** แหล่ง: https://www.rust-lang.org/learn · เปิด 2026-12-08 [สรุปความจากหน้า] · Rust by Example: "a collection of runnable examples that illustrate various Rust concepts and standard libraries." (https://doc.rust-lang.org/rust-by-example/) · ฉบับ Interactive จาก Brown University: https://rust-book.cs.brown.edu/
- **Rustlings: ติดตั้ง `cargo install rustlings` แล้ว `rustlings init` → `cd rustlings` → `rustlings`** > "Small exercises to get you used to reading and writing Rust code - Recommended in parallel to reading the official Rust book" แหล่ง: https://github.com/rust-lang/rustlings · https://rustlings.rust-lang.org/ · เปิด 2026-12-08
- **Comprehensive Rust (Google Android team): ฟรี สมมติว่าเขียนโปรแกรมเป็นแล้ว ไม่มีฉบับไทย** > "This is a free Rust course developed by the Android team at Google." แหล่ง: https://google.github.io/comprehensive-rust/ · เปิด 2026-12-08 [รายการคำแปลไม่มีไทย; "ต้องเขียนโปรแกรมเป็นแล้ว" เป็นการสรุปของ research]
- **ฉบับแปลไทยของ The Book: Appendix F ชี้ไป rust-lang-th/book-th แต่อัปเดตล่าสุด 8 ก.ค. 2021 ไม่ระบุฉบับที่แปล** > "Most are still in progress" แหล่ง: BOOK appendix-06-translation.html · https://github.com/rust-lang-th/book-th · เปิด 2026-12-08 [อาจล้าสมัย ห้ามแนะนำว่าตรงกับ Rust ปัจจุบัน]
- **ชุมชนไทยที่พบ: Solana Developer Thailand (บล็อกเชน) Facebook 1,241 คน Discord 812 คน** > "bring together Rust developers and blockchain enthusiasts in Thailand." แหล่ง: https://solana-thailand.github.io/genesis/journey · เปิด 2026-12-08 [แหล่งเดียว ไม่ใช่ชุมชน Rust ทั่วไป]
- JetBrains 52% กำลังเรียน: ดูที่ ch01 · เคส Linux kernel/ONCD ไม่มีในไฟล์นี้

## ข้อควรระวังที่ writer ต้องรู้
- ห้ามเขียนว่า Rust ออกครั้งแรกปี 2015 โดยไม่แยก: เริ่ม 2006, Mozilla สนับสนุน 2009, 1.0 วันที่ 15 พ.ค. 2015 · Mozilla ไม่ได้ "สร้าง" Rust
- Foundation: 5 บริษัทคือผู้ก่อตั้ง ไม่ใช่สมาชิกปัจจุบัน (ปัจจุบัน Platinum 9 ราย)
- ห้ามเขียน 1.8x/1.9x ณ ธ.ค. 2026 stable คือ 1.100.1; "Rust 2024" คือ edition ไม่ใช่เวอร์ชัน compiler; ตัวอย่างต้องรันทดสอบจริงก่อนอ้าง
- "admired" ไม่ใช่ "used": 67.4% (2026) คือผู้ใช้ที่อยากใช้ต่อ ผู้ใช้จริง 18.0% (2026) และ 14.8% (2025) ฐานผู้ตอบ 2026 (14,099) น้อยกว่า 2025 (31,771) มาก และมีภาษาเล็กที่ admired สูงกว่า อย่าเขียนว่า "ตกอันดับ" หรือ "ยังเป็นอันดับหนึ่ง"

## ห้ามใช้ / ยังไม่ยืนยัน
- **ชื่อ Rust มาจาก "robust"** (เคยเห็นใน Wikipedia): ไม่ได้ยืนยัน
- **ประกาศ Rust Foundation บน blog.rust-lang.org**: URL 404 ใช้ InfoQ แทน
- **จำนวนปีที่ Rust เป็น most admired ติดต่อกันถึง 2025**: ไม่มีประโยคทางการ (มีเฉพาะ "seventh year" ปี 2022) ห้ามนับเอง
- **เปอร์เซ็นต์ State of Rust 2025 (48.8% enterprise, 42.1% "not enough industry usage")**: มาจากแหล่งรองที่ไม่ได้เปิดยืนยัน
- **Elm "ฐานเพียง 17 คน"**: ได้จากตัวสรุป main ไม่ได้ยืนยัน (ยืนยันแค่ว่าผู้ใช้น้อยมาก) ห้ามเขียนเลข 17
- **ภาษาที่ใช้มากสุด 10 อันดับ SO 2026 (Rust ไม่ติด, C++ 24.3%) และ 30,903 ผู้ตอบ**: ผ่านตัวสรุปเท่านั้น main ไม่ได้ตรวจ
- **กลุ่ม Rust ไทยทางการ (เช่น "Rust Thailand")**: ไม่พบหลักฐาน · **ระยะเวลาเรียน Rust ให้คล่อง**: ไม่มีแหล่ง · **ระดับสมาชิก Mozilla ใน Foundation ปัจจุบัน**: ไม่ได้เปิดดู

## แหล่งทั้งหมด (สำหรับรายการอ้างอิงท้ายเล่ม)
- How Rust went from a side project to the world's most-loved programming language · MIT Technology Review · 2023-02-14 · https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/
- Announcing Rust 1.0 · Rust Blog · 2015-05-15 · https://blog.rust-lang.org/2015/05/15/Rust-1.0/
- Announcing Rust 1.85.0 and Rust 2024 · Rust Blog · 2025-02-20 · https://blog.rust-lang.org/2025/02/20/Rust-1.85.0/
- Rust Foundation Announced · InfoQ · 2021-02-08 · https://www.infoq.com/news/2021/02/rust-foundation-announced
- Rust Foundation Members · http://rustfoundation.org/members/
- The Rust Programming Language · Klabnik, Nichols, Krycho · https://doc.rust-lang.org/book/
- Edition Guide · https://doc.rust-lang.org/edition-guide/editions/index.html · Rust error codes · https://doc.rust-lang.org/error_codes/E0382.html
- Install Rust · https://www.rust-lang.org/tools/install · rustup book (Windows MSVC) · https://rust-lang.github.io/rustup/installation/windows-msvc.html
- Stack Overflow Developer Survey 2026 · https://survey.stackoverflow.co/2026/technology/data (ปี 2025 2024 2022 ลิงก์ในหัวข้อ ch01)
- 2025 / 2024 State of Rust Survey Results · Rust Blog · 2026-03-02 / 2025-02-13 · ลิงก์ในหัวข้อ ch01
- State of Rust 2025 · JetBrains Blog · 2026-02-11 · https://blog.jetbrains.com/rust/2026/02/11/state-of-rust-2025/
- Rustlings · https://github.com/rust-lang/rustlings · Comprehensive Rust · https://google.github.io/comprehensive-rust/ · Rust by Example · https://doc.rust-lang.org/rust-by-example/
- rustacean.net (Ferris) · https://www.rustacean.net/ · rust-analyzer · https://rust-analyzer.github.io/ · Rust Playground · https://github.com/rust-lang/rust-playground
