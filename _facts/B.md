# ข้อเท็จจริงจาก B-ecosystem.md (ระบบนิเวศ Rust ตรวจ ณ 8 ธ.ค. 2026)

## ทั่วไป
- **Rust stable 1.100.1** (main session ทดสอบใน Docker `rust:latest`: rustc 1.100.1 (20ddd0171 2026-11-25)) > `[pkg.rust]` `version = "1.100.1 (20ddd0171 2026-11-25)"` แหล่ง: channel-rust-stable.toml · https://static.rust-lang.org/dist/channel-rust-stable.toml · 2026-11-27 [อาจล้าสมัย: ถ้า Rust ออกรุ่นใหม่หลัง 27 พ.ย. 2026]
- **การแก้ตาม main session:** research เขียนว่า "ยังไม่ได้คอมไพล์โค้ดใด ๆ" ข้อนี้ล้าสมัย main session คอมไพล์และรันจริงด้วย Rust 1.100.1 แล้ว ใช้ป้าย **[ยืนยันด้วยการคอมไพล์แล้ว]** กับ crate ในตาราง ส่วน reqwest บน Windows และ NASM ยังไม่ได้ทดสอบ (ทดสอบ Linux เท่านั้น) ดู "ห้ามใช้ / ยังไม่ยืนยัน"
- **ตารางรุ่น stable** (`max_stable_version`, `rust_version` จาก crates.io API ดึง 2026-12-08 · https://crates.io/api/v1/crates/<ชื่อ>) [อาจล้าสมัย: เลขรุ่นเปลี่ยนได้ทุกวัน ให้เล่มใช้ `cargo add`]

| crate | stable (ปล่อย) | MSRV | หมายเหตุ |
|---|---|---|---|
| rand | 0.10.4 (2026-11-15) | 1.85 | [ยืนยันด้วยการคอมไพล์แล้ว] |
| clap | 4.6.10 (2026-11-24) | 1.85 | [ยืนยันด้วยการคอมไพล์แล้ว] |
| tokio | 1.54.1 (2026-10-21) | 1.85 | [ยืนยันด้วยการคอมไพล์แล้ว] 1.54.0 ถูก yank |
| reqwest | 0.13.5 (2026-09-08) | 1.85.0 | [ยืนยันด้วยการคอมไพล์แล้ว บน Linux เท่านั้น] |
| axum | 0.8.9 (2026-04-14) | 1.80 | [ยืนยันด้วยการคอมไพล์แล้ว] main กำลังทำ 0.9 |
| serde / serde_json | 1.0.229 (2026-07-18) / 1.0.157 (2026-12-07) | 1.56 / 1.71 | [ยืนยันด้วยการคอมไพล์แล้ว] |
| anyhow | 1.0.105 (2026-11-23) | 1.68 | [ยืนยันด้วยการคอมไพล์แล้ว] |
| rmcp / schemars | 3.12.1 / 1.2.3 | (ไม่มี) | [ยืนยันด้วยการคอมไพล์แล้ว] ข้อมูลจาก main session ไม่อยู่ในไฟล์ research (ใช้ใน ch19) |
| thiserror | 2.0.21 (2026-09-23) | 1.77 | |
| rusqlite | 0.43.0 (2026-11-15) | 1.89.0 | bundled SQLite 3.54.1 |
| sqlx | 0.9.1 (2026-11-18) | 1.94.0 | 0.9.0 ออก 2026-05-21 |
| tracing / tracing-subscriber | 0.1.44 / 0.3.23 | 1.65.0 | ยังเป็นสาย 0.1 / 0.3 |
| wasm-bindgen / wasm-pack | 0.2.130 / 0.15.1 (2026-10-30) | (ไม่ได้ดึง) | |
| leptos | 0.8.23 (2026-10-31) / 0.9.0-rc2 (2026-12-04) | 1.88 | |
| dioxus | 0.7.10 (2026-07-30) / 0.8.0-alpha.4 (2026-11-27) | 1.83 / 1.85 | |
| tauri | 2.13.0 (2026-11-28) | 1.92 | |

- **C compiler บน Windows (ใช้ใน ch03)** bundled SQLite (`cc`) และ Tauri ต้องมี Microsoft C++ Build Tools > "Microsoft C++ Build Tools ("Desktop development with C++") required" แหล่ง: Tauri v2 Prerequisites · https://v2.tauri.app/start/prerequisites/ · ไม่ระบุวัน [ข้อเสนอให้พูดครั้งเดียวในบทติดตั้งเป็นของผู้วิจัย]

## ch03
- **`cargo install` ติดตั้งโปรแกรมลงเครื่อง ไม่ใช่เพิ่ม dependency** > "Only packages which have executable `[[bin]]` or `[[example]]` targets can be installed, and all executables are installed into the installation root’s `bin` folder." แหล่ง: Cargo Book, cargo install · https://doc.rust-lang.org/cargo/commands/cargo-install.html · ไม่ระบุวัน (ใช้ใน ch14 ด้วย) [ที่ติดตั้ง `$HOME/.cargo/bin` เป็นข้อสรุปจากสองประโยคในหน้า]

## ch06
- **`cargo add` มีตั้งแต่ Rust 1.62.0** > "You can now add new dependencies directly from the command line using `cargo add`." แหล่ง: Announcing Rust 1.62.0 · https://blog.rust-lang.org/2022/06/30/Rust-1.62.0/ · 2022-06-30
- **`cargo add` ระบุ feature ได้** > "This command supports specifying features and versions." แหล่ง: Cargo Book, cargo add · https://doc.rust-lang.org/cargo/commands/cargo-add.html · ไม่ระบุวัน
- **rand 0.9.0 เปลี่ยนชื่อฟังก์ชันหลัก (โค้ดเก่าและโค้ด AI จากความรู้เก่าคอมไพล์ไม่ผ่าน)** > "Rename fn `rand::thread_rng()` to `rand::rng()` and remove from the prelude" · "Rename fns `Rng::gen_range` to `random_range`" · "Rename distribution `Standard` to `StandardUniform`" แหล่ง: rand CHANGELOG หัวข้อ 0.9.0 (2025-01-27) · https://raw.githubusercontent.com/rust-random/rand/master/CHANGELOG.md
- **rand 0.10.0 (2026-02-08) เปลี่ยนต่อ** > "Rename `Rng` -> `RngExt` as upstream `rand_core` has renamed `RngCore` -> `Rng`" · "Rename `os_rng` -> `sys_rng`, `OsRng` -> `SysRng`" · "Use Edition 2024 and MSRV 1.85" แหล่ง: rand CHANGELOG หัวข้อ 0.10.0 (URL ข้างบน)
- **Quick Start ทางการของ rand 0.10.4** > `println!("Angle: {} radians", rand::random_range(-PI..PI));` แหล่ง: rand src/lib.rs · https://raw.githubusercontent.com/rust-random/rand/0.10.4/src/lib.rs · tag 0.10.4 (2026-11-15)
- **`rand::rng()` อยู่หลัง feature `thread_rng`** > "`thread_rng` (implies `std`, `std_rng`, `sys_rng`) enables `rand::rngs::ThreadRng` and `rand::rng()`" แหล่ง: rand README · https://raw.githubusercontent.com/rust-random/rand/master/README.md · master ไม่ระบุวัน
- **Rust Book ทางการใช้ rand 0.10.1 แล้ว** (`rand::rng().random_range(1..=100)`, `use rand::prelude::*;`) > "Be sure to specify `rand` exactly as we have here, with this version number, or the code examples in this tutorial may not work" แหล่ง: Rust Book ch02 · https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html · ไม่ระบุวัน [ได้ผ่าน WebFetch สรุปโดยโมเดลเล็ก]
- **`0.10.1` คือ `^0.10.1` หมายถึงตั้งแต่ 0.10.1 แต่ต่ำกว่า 0.11.0** > "The specifier `0.10.1` is actually shorthand for `^0.10.1`, which means any version that is at least 0.10.1 but below 0.11.0." แหล่ง: Rust Book ch02 (URL ข้างบน)

## ch10
- **thiserror 1 เป็น 2 มี breaking (2.0.0 ปล่อย 2024-11-06)** > "Referencing keyword-named fields by a raw identifier like `{r#type}` inside a format string is no longer accepted; simply use the unraw name like `{type}`" · (และต้องมี dependency ตรงบน `thiserror` เมื่อใช้ `derive(Error)`) แหล่ง: GitHub Release 2.0.0 · https://github.com/dtolnay/thiserror/releases/tag/2.0.0 · 2024-11-06 (ใช้ใน ch13 ด้วย)

## ch13
- **serde ต้องเปิด feature `derive`** [ยืนยันด้วยการคอมไพล์แล้ว] README: `serde = { version = "1.0", features = ["derive"] }`, `serde_json = "1.0"` > "The "derive" feature is only required when using #[derive(Serialize, Deserialize)] to make Serde work with structs and enums defined in your crate." แหล่ง: serde README · https://raw.githubusercontent.com/serde-rs/serde/master/README.md · master ไม่ระบุวัน
- **serde_json: `to_string(&v)`, `from_str(&s)`, มาโคร `json!`** > "Serde JSON provides a [`json!` macro][macro] to build `serde_json::Value` objects with very natural JSON syntax." แหล่ง: serde_json README · https://raw.githubusercontent.com/serde-rs/json/master/README.md · master ไม่ระบุวัน
- **serde แยก `serde_core` ตั้งแต่ 1.0.220 (เห็นใน Cargo.lock ไม่ต้องตกใจ)** > "Add a way for data formats to depend on serde traits without waiting for serde_derive compilation" แหล่ง: GitHub Release v1.0.220 · https://github.com/serde-rs/serde/releases/tag/v1.0.220 · 2025-09-13 [แหล่งเดียว]
- **anyhow สำหรับแอป: `anyhow::Result` + `?` + `.context()`** [ยืนยันด้วยการคอมไพล์แล้ว] > "This library provides [`anyhow::Error`][Error], a trait object based error type for easy idiomatic error handling in Rust applications." แหล่ง: anyhow README · https://raw.githubusercontent.com/dtolnay/anyhow/master/README.md · master ไม่ระบุวัน
- **anyhow ไม่มี `derive(Error)` มี `bail!`** > "We do not bundle a `derive(Error)` macro but you can write the impls yourself or use a standalone macro like [thiserror]." แหล่ง: anyhow README (URL ข้างบน)
- **thiserror: `#[derive(Error, Debug)]`, `#[error("...")]`, `#[from]` และ README แนะนำ `thiserror = "2"`** > "A `From` impl is generated for each variant that contains a `#[from]` attribute." แหล่ง: thiserror README · https://raw.githubusercontent.com/dtolnay/thiserror/master/README.md · master ไม่ระบุวัน
- **Cargo.lock ห้ามแก้มือ ไม่แน่ใจให้ commit** > "`Cargo.lock` contains exact information about your dependencies. It is maintained by Cargo and should not be manually edited." · "When in doubt, check `Cargo.lock` into the version control system (e.g. Git)." แหล่ง: Cargo Book · https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html · ไม่ระบุวัน
- **publish ถาวร และ yank ไม่ลบโค้ด (เตือนเรื่อง secret)** > "A yank **does not** delete any code. This feature is not intended for deleting accidentally uploaded secrets, for example. If that happens, you must reset those secrets immediately." แหล่ง: Cargo Book, Publishing · https://doc.rust-lang.org/cargo/reference/publishing.html · ไม่ระบุวัน

## ch14
- **clap `derive` ไม่ได้เปิดเป็นค่าเริ่มต้น** [ยืนยันด้วยการคอมไพล์แล้ว] > `default = [ "std", "color", "help", "usage", "error-context", "suggestions", ]` · "First, ensure `clap` is available with the [`derive` feature flag][crate::_features]: $ cargo add clap --features derive" แหล่ง: clap Cargo.toml + src/_derive/_tutorial.rs · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/Cargo.toml · tag v4.6.10
- **README ของ clap เขียนแค่ `cargo add clap` ไม่พอสำหรับ derive** > README: "$ cargo add clap" · crate docs: "$ cargo add clap --features derive" แหล่ง: README กับ src/lib.rs บรรทัด 42 · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/src/lib.rs · tag v4.6.10 [ขัดกัน]
- **รูปแบบ derive: `#[derive(Parser, Debug)]`, `#[command(version, about, long_about = None)]`, `#[arg(short, long, default_value_t = 1)]`, `Args::parse()`** > "Usage: demo[EXE] [OPTIONS] --name <NAME>" · "-c, --count <COUNT>  Number of times to greet [default: 1]" แหล่ง: clap examples/demo.rs · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/examples/demo.rs · tag v4.6.10
- **subcommand: `#[derive(Subcommand)]` + `#[command(subcommand)]`** ตัวอย่าง `Cli { name: Option<String>, config: Option<PathBuf>, debug: u8 (ArgAction::Count), command: Option<Commands> }`, `enum Commands { Test { list: bool } }` แหล่ง: https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/examples/tutorial_derive/01_quick.rs · tag v4.6.10
- **ค่าเริ่มต้น `[profile.release]`** > `opt-level = 3` · `debug = false` · `strip = "none"` · `lto = false` · `panic = 'unwind'` · `codegen-units = 16` แหล่ง: Cargo Book, Profiles · https://doc.rust-lang.org/cargo/reference/profiles.html · ไม่ระบุวัน
- **สูตรจาก min-sized-rust:** `strip = true`, `opt-level = "z"`, `lto = true`, `codegen-units = 1`, `panic = "abort"` แหล่ง: https://github.com/johnthagen/min-sized-rust · ไม่ระบุวัน [ได้เป็นการถอดความผ่าน WebFetch · ไม่มีตัวเลข % ที่ลดได้ ห้ามใส่]
- **cross-compile: `rustup target add` + `cargo build --target` ต้องมี linker** > "There are typically other tools necessary to cross-compile, particularly a linker." แหล่ง: rustup book · https://rust-lang.github.io/rustup/cross-compilation.html · ไม่ระบุวัน

## ch15
- **tokio 1.54.0 ถูก yank (ปล่อย 2026-10-19 ถอนใน 2 วัน) 1.54.1 แก้โดย revert การเปลี่ยนใน time** > "# 1.54.1 (October 21st, 2026) ### Fixed - time: revert "remove the runtime handle from timers" ([#8692])" แหล่ง: tokio CHANGELOG · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/tokio/CHANGELOG.md · 2026-10-21
- **Cargo.toml: `tokio = { version = "1.54.1", features = ["full"] }`** > "Make sure you enable the full features of the tokio crate on Cargo.toml:" แหล่ง: tokio README · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/README.md · tag tokio-1.54.1
- **`#[tokio::main]` ขยายเป็น `fn main` ที่สร้าง runtime แล้ว `block_on`** > "Equivalent code not using `#[tokio::main]`" ตามด้วย `tokio::runtime::Builder::new_multi_thread().enable_all().build().unwrap().block_on(async { ... })` แหล่ง: tokio-macros · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/tokio-macros/src/lib.rs · tag tokio-1.54.1
- **reqwest 0.13: Cargo.toml `reqwest = { version = "0.13", features = ["json"] }` คู่ `tokio = { version = "1", features = ["full"] }`** (0.13.0 ออก 2025-12-30) แหล่ง: reqwest README · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/README.md · tag v0.13.5 (2026-09-08)
- **ต้องเปิด feature `json` ถึงมี `.json()`** > "The feature `json` is required." แหล่ง: reqwest src/lib.rs · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/src/lib.rs · tag v0.13.5 (ใช้ใน ch18 ด้วย)
- **breaking ใน reqwest 0.13.0** > "`rustls` is now the default TLS backend, instead of `native-tls`." · "`rustls` crypto provider defaults to aws-lc instead of _ring_." · "`rustls-tls` has been renamed to `rustls`." · "`query` and `form` are now crate features, disabled by default." แหล่ง: reqwest CHANGELOG · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/CHANGELOG.md · tag v0.13.5
- **`.query()` / `.form()` ต้องเปิด feature เอง** (ประกาศโดยผู้พัฒนา) แหล่ง: https://seanmonstar.com/blog/reqwest-v013-rustls-default/ · 2025-12-30

## ch16
- **axum 0.8: `/:id` เป็น `/{id}`, `/*rest` เป็น `/{*rest}` ไวยากรณ์เก่า panic** > "the old syntax produces a panic to avoid silent change in behavior ([#2645])" แหล่ง: axum CHANGELOG หัวข้อ 0.8.0 · https://raw.githubusercontent.com/tokio-rs/axum/main/axum/CHANGELOG.md · ประกาศ 0.8.0 ลง 2025-01-01
- **Hello World 0.8.9:** `axum::serve(listener, app).await.unwrap()` ต้องเปิด tokio `macros` + `rt-multi-thread` (หรือ `full`) แหล่ง: axum src/lib.rs · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/src/lib.rs · tag axum-v0.8.9
- **JSON route 0.8.9:** `Json(payload): Json<CreateUser>` และคืน `(StatusCode::CREATED, Json(user))` แหล่ง: axum README tag axum-v0.8.9 · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/README.md
- **อย่าคัด README จาก `main` ของ axum** (กำลังทำ 0.9) > "We are currently working towards axum 0.9 so the `main` branch contains breaking changes. See the [`0.8.x`] branch for what's released to crates.io." แหล่ง: axum README (main) https://raw.githubusercontent.com/tokio-rs/axum/main/axum/README.md · CHANGELOG `# Unreleased` · main ณ 2026-12-08 [อาจล้าสมัย: ถ้า axum 0.9 ออกก่อนตีพิมพ์]
- **`fmt::init()` อ่าน `RUST_LOG` ต่อเมื่อเปิด feature `env-filter` (ตามซอร์ส)** > `#[cfg(feature = "env-filter")] let builder = builder.with_env_filter(crate::EnvFilter::from_default_env());` (`env-filter` ไม่อยู่ใน default features ของ tracing-subscriber) แหล่ง: tracing-subscriber src/fmt/mod.rs และ Cargo.toml · https://raw.githubusercontent.com/tokio-rs/tracing/master/tracing-subscriber/src/fmt/mod.rs · master ไม่ระบุวัน [ขัดกัน: คอมเมนต์ README บอกอ่าน RUST_LOG แต่โค้ดผูกกับ feature · ยังไม่ได้ทดสอบรัน]
- **rusqlite: feature `bundled` คอมไพล์ SQLite มาในตัว** > `rusqlite = { version = "0.43.0", features = ["bundled"] }` · "`bundled` uses a bundled version of SQLite.  This is a good option for cases where linking to SQLite is complicated, such as Windows." แหล่ง: rusqlite README · https://raw.githubusercontent.com/rusqlite/rusqlite/master/README.md · master ไม่ระบุวัน (อ้างรุ่น 0.43.0)
- **sqlx 0.9.1 ต้องเลือก runtime+TLS เอง** > "When adding the dependency, you must choose a runtime feature that is `runtime` + `tls`." · `sqlx = { version = "0.9", features = [ "runtime-tokio" ] }` แหล่ง: sqlx README · https://raw.githubusercontent.com/launchbadge/sqlx/main/README.md · main ไม่ระบุวัน (อ้างรุ่น 0.9)
- **sqlx ไม่ใช่ ORM และตรวจ SQL ตอนคอมไพล์โดยต่อ DB จริง** > "SQLx is not an ORM!" · "SQLx connects to your development DB at compile time to have the database itself verify (and return some info on) your SQL queries." แหล่ง: sqlx README (URL ข้างบน)
- **sqlx 0.9.0 ยก MSRV เป็น 1.94 และมี breaking** > "the supported Rust version for this release cycle is [`1.94.0`]" แหล่ง: sqlx CHANGELOG `## 0.9.0 - 2026-05-06` · https://raw.githubusercontent.com/launchbadge/sqlx/main/CHANGELOG.md · main ไม่ระบุวัน [ขัดกัน: CHANGELOG มี "Increased MSRV to 1.86" ของรุ่น alpha ด้วย ใช้ 1.94 ตรงกับ crates.io]

## ch17
- **sqlx 0.9.1 ไม่รับ issue/PR ที่เขียนโดยเอเจนต์เป็นหลัก เช่น Claude Code** ถ้าเล่มสอนส่ง PR ไปโอเพนซอร์ส ให้เตือนอ่านนโยบาย AI ก่อน > "Issues and pull requests authored primarily or entirely by agents like Claude Code." (หน้าเดียวกันเขียนว่า "the use of generative AI is **not** expressly prohibited") แหล่ง: sqlx CHANGELOG หัวข้อ 0.9.1 - 2026-11-17 · https://raw.githubusercontent.com/launchbadge/sqlx/main/CHANGELOG.md · 2026-11-17 [แหล่งเดียว]

## ch20
- **rustwasm org ถูกปิด แต่โปรเจกต์ไม่ตาย** > "In September of 2025 the rustwasm GitHub organization will be archived to cease all activity within the organization." · "The wasm-bindgen repository is going to be transferred to a new wasm-bindgen organization with new additional maintainers." แหล่ง: Sunsetting the rustwasm GitHub org (Inside Rust, Alex Crichton) · https://blog.rust-lang.org/inside-rust/2025/07/21/sunsetting-the-rustwasm-github-org · 2025-07-21
- **ธ.ค. 2026: wasm-bindgen และ wasm-pack อยู่ใน org `wasm-bindgen` และยังพัฒนา (rustwasm ปิด ไม่ได้แปลว่า WASM ใน Rust ตาย อย่าอ้าง rustwasm.github.io เป็นหลัก [ข้อสรุปของผู้วิจัย])** crates.io: wasm-pack 0.15.1 repository `https://github.com/wasm-bindgen/wasm-pack.git` · GitHub API: wasm-pack archived=False pushed_at 2026-12-03, wasm-bindgen archived=False pushed_at 2026-12-08 แหล่ง: https://crates.io/api/v1/crates/wasm-pack · https://api.github.com/repos/wasm-bindgen/wasm-pack · ดึง 2026-12-08 [หน้า github.com/rustwasm/wasm-pack ที่ WebFetch ได้ไม่แสดงป้ายย้าย อาจเป็นแคช ให้ถือ org `wasm-bindgen` เป็นหลัก]
- **wasm-pack คือ build/test/pack/publish Rust-WASM สำหรับ JS/npm** > "Run `wasm-pack build --target web`." แหล่ง: https://wasm-bindgen.github.io/wasm-pack/book/quickstart.html · ไม่ระบุวัน [ได้เป็นการถอดความผ่าน WebFetch · หน้าเขียนว่า "Features documented here may not be available in released versions of `wasm-pack`."]
- **Leptos stable 0.8.23 (MSRV 1.88) มี 0.9.0-rc2 (2026-12-04)** > "The best way to get started with a real Leptos project right now is to use `cargo-leptos` and our starter templates for [Actix](https://github.com/leptos-rs/start) or [Axum](https://github.com/leptos-rs/start-axum)." แหล่ง: Leptos README · https://raw.githubusercontent.com/leptos-rs/leptos/main/README.md · main ไม่ระบุวัน [อาจล้าสมัย: ถ้า 0.9 stable ออกก่อนตีพิมพ์]
- **Dioxus stable 0.7.10 มี 0.8.0-alpha.4 (2026-11-27) และ `dioxus-cli` 0.7.11 เป็นรุ่น CLI อย่างเดียว** > "A CLI-only patch release: only `dioxus-cli` is published, and the rest of Dioxus stays at `0.7.10`." แหล่ง: GitHub Release v0.7.11 · https://github.com/DioxusLabs/dioxus/releases/tag/v0.7.11 · 2026-11-27
- **อย่าลอก API จาก main/alpha ของ Dioxus** > "so Dioxus 0.7 users keep getting 0.7-compatible components now that `main` has moved to 0.8 (#6160)" แหล่ง: GitHub Release v0.7.11 (URL ข้างบน) [อนุมานจากเลขรุ่นและข้อความ release]
- **Tauri บน Windows ใช้ WebView2** > "Tauri uses Microsoft Edge WebView2 to render content on Windows." แหล่ง: Tauri v2 Prerequisites · https://v2.tauri.app/start/prerequisites/ · ไม่ระบุวัน
- **เครื่องมือปล่อยไฟล์ชื่อ `dist` (เดิม cargo-dist)** > "`dist` (formerly known as `cargo-dist`)." แหล่ง: https://github.com/axodotdev/cargo-dist · ไม่ระบุวัน [ยังไม่ยืนยันว่ายังดูแลอยู่]

## ข้อควรระวังที่ writer ต้องรู้
1. axum `/:id` ใช้ไม่ได้ตั้งแต่ 0.8 (panic) · README บน `main` เป็น 0.9 ที่ยังไม่ปล่อย คัดจาก tag เท่านั้น
2. reqwest 0.13: `.query()`/`.form()` ต้องเปิด feature · TLS เริ่มต้น rustls (aws-lc) · `.json()` ต้องเปิด `json`
3. tokio: `#[tokio::main]` ต้องมี `macros` + `rt-multi-thread` (หรือ `full`) · 1.54.0 ถูก yank (คำแนะนำ `cargo update -p tokio` เป็นความรู้ทั่วไปของผู้วิจัย ไม่อยู่ในแหล่ง)
4. clap derive ต้อง `--features derive` · thiserror ใช้ `"2"` · rand ใช้ชื่อใหม่ (`rng`, `random_range`, `StandardUniform`, `SysRng`, เทรต `RngExt`) · AI เขียนผิดจากความรู้เก่าได้ทั้งหมดนี้
5. sqlx 0.9 ต้อง Rust 1.94+ · rusqlite 0.43 ต้อง 1.89 · Leptos 0.9.0-rc2 / Dioxus 0.8.0-alpha.4 เป็น pre-release (`cargo add` ปกติได้ stable [พฤติกรรม Cargo ที่ผู้วิจัยรู้ ไม่ได้ตรวจในรอบนี้])
6. `cargo install` (ลงโปรแกรม ต้องมี `[[bin]]`) ไม่เท่ากับ `cargo add` (ใส่ dependency)
7. `RUST_LOG=info ./main` และ `RUSTFLAGS='...' cargo build` เป็น bash · PowerShell ใช้ `$env:RUST_LOG="info"` [ความรู้ทั่วไปของผู้วิจัย ไม่ได้ตรวจกับเอกสาร ให้รันบน PowerShell จริง]
8. ห้ามใส่ตัวเลขขนาดไฟล์ binary ถ้าไม่ได้วัดจริงด้วย `cargo build --release`

## ห้ามใช้ / ยังไม่ยืนยัน
- **"reqwest 0.13 บน Windows ต้องมี NASM / build ล้ม"** ยังไม่ได้ทดสอบ (main session ทดสอบ reqwest บน Linux เท่านั้น) ผู้วิจัยต่อจาก 2 แหล่ง: reqwest Cargo.toml `default-tls = ["rustls"]` กับ aws-lc-rs README "For Windows x86 and x86-64, NASM is required for assembly code compilation." · "Prebuilt NASM objects are only used as a fallback." ห้ามเขียนว่า reqwest build ไม่ผ่านบน Windows เขียนได้แค่ "เอกสาร aws-lc-rs ระบุว่า..." · แหล่ง: https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml · https://raw.githubusercontent.com/aws/aws-lc-rs/main/aws-lc-rs/README.md (main ไม่ระบุวัน)
- **"แอป Tauri เล็กกว่า 600KB"** คำของโปรเจกต์เอง ได้จากการถอดความของ WebFetch ไม่ได้วัดอิสระ ห้ามอ้างโดยไม่เปิดหน้า https://v2.tauri.app/start/ ตรวจ
- **สถานะการดูแลของ cross-rs และ dist** ไม่ยืนยัน (หน้าที่เปิดไม่แสดงรุ่น/วันล่าสุด)
- **โค้ด README ของ Leptos (`use leptos::*;`) กับ 0.8.23** ไม่ได้ตรวจ ห้ามลอก · README ยังอ้าง `rand = "0.8"` และ `getrandom = { version = "0.2", features = ["js"] }` สำหรับ WASM
- **วิธีตั้ง `getrandom` ของ rand 0.10 บน `wasm32-unknown-unknown`** ไม่ได้ตรวจ ห้ามเขียนวิธีตั้งค่า
- **`cargo add` เขียนเวอร์ชันแบบไหนลง Cargo.toml เมื่อไม่ระบุ** หน้า cargo-add ไม่บอก ต้องรันจริง
- **"แอป commit Cargo.lock, ไลบรารีไม่ต้อง"** ยังไม่ได้เปิดหน้า Cargo FAQ ไม่มีประโยคทางการแยกสองกรณี ใช้ได้เฉพาะ "When in doubt, check Cargo.lock into version control"
- **วันที่ wasm-pack ถูกโอนจาก rustwasm** ไม่พบประกาศตรงตัว ห้ามระบุวัน · MSRV ของ env_logger, wasm-bindgen, wasm-pack, yew ไม่ได้ดึง · โครงโปรเจกต์ `create-tauri-app` ล่าสุดไม่ได้ตรวจ · โค้ด Yew/Dioxus/Leptos ที่ใช้ได้กับ stable ไม่ได้คัดมา

## แหล่งทั้งหมด (สำหรับรายการอ้างอิงท้ายเล่ม)
- channel-rust-stable.toml · Rust project · 2026-11-27 · https://static.rust-lang.org/dist/channel-rust-stable.toml
- crates.io API (รุ่นของทุก crate) · ดึง 2026-12-08 · https://crates.io/api/v1/crates/<ชื่อ>
- Announcing Rust 1.62.0 · Rust Blog · 2022-06-30 · https://blog.rust-lang.org/2022/06/30/Rust-1.62.0/
- The Rust Programming Language ch02 · https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html
- Cargo Book · https://doc.rust-lang.org/cargo/ (หน้า commands/cargo-add, commands/cargo-install, reference/specifying-dependencies, reference/workspaces, guide/cargo-toml-vs-cargo-lock, reference/publishing, reference/profiles)
- The Rust Reference: Linkage · https://doc.rust-lang.org/reference/linkage.html · rustup book: Cross-compilation · https://rust-lang.github.io/rustup/cross-compilation.html
- min-sized-rust · https://github.com/johnthagen/min-sized-rust · cargo-dist · https://github.com/axodotdev/cargo-dist
- serde · https://raw.githubusercontent.com/serde-rs/serde/master/README.md · serde_json · https://raw.githubusercontent.com/serde-rs/json/master/README.md · Release v1.0.220 · 2025-09-13 · https://github.com/serde-rs/serde/releases/tag/v1.0.220
- anyhow · https://raw.githubusercontent.com/dtolnay/anyhow/master/README.md · thiserror · https://raw.githubusercontent.com/dtolnay/thiserror/master/README.md · Release 2.0.0 · 2024-11-06 · https://github.com/dtolnay/thiserror/releases/tag/2.0.0
- tokio (tag tokio-1.54.1 · 2026-10-21) · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/
- reqwest (tag v0.13.5 · 2026-09-08) · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/ · blog · 2025-12-30 · https://seanmonstar.com/blog/reqwest-v013-rustls-default/
- aws-lc-rs · https://raw.githubusercontent.com/aws/aws-lc-rs/main/aws-lc-rs/README.md · https://aws.github.io/aws-lc-rs/requirements/windows
- axum (tag axum-v0.8.9 · 2026-04-14) · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/ · CHANGELOG · https://raw.githubusercontent.com/tokio-rs/axum/main/axum/CHANGELOG.md · Announcing axum 0.8.0 · 2025-01-01 · https://tokio.rs/blog/2025-01-01-announcing-axum-0-8-0
- clap (tag v4.6.10) · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/
- rusqlite · https://raw.githubusercontent.com/rusqlite/rusqlite/master/README.md · sqlx · https://raw.githubusercontent.com/launchbadge/sqlx/main/README.md · tracing · https://raw.githubusercontent.com/tokio-rs/tracing/master/README.md
- rand · https://raw.githubusercontent.com/rust-random/rand/master/CHANGELOG.md
- Sunsetting the rustwasm GitHub org · Inside Rust · 2025-07-21 · https://blog.rust-lang.org/inside-rust/2025/07/21/sunsetting-the-rustwasm-github-org
- wasm-pack · https://raw.githubusercontent.com/wasm-bindgen/wasm-pack/master/README.md · wasm-bindgen · https://wasm-bindgen.github.io/wasm-bindgen/examples/hello-world.html
- Leptos · https://raw.githubusercontent.com/leptos-rs/leptos/main/README.md · Dioxus Release v0.7.11 · 2026-11-27 · https://github.com/DioxusLabs/dioxus/releases/tag/v0.7.11
- Tauri · https://v2.tauri.app/start/ · https://v2.tauri.app/start/prerequisites/
