# B. ระบบนิเวศ Rust สำหรับสร้างของจริง (ตรวจ ณ 8 ธ.ค. 2026)

หมายเหตุวิธีเก็บข้อมูล (อ่านก่อน)
- เวอร์ชัน/วันที่ปล่อย/MSRV ดึงจาก crates.io API (`https://crates.io/api/v1/crates/<ชื่อ>`) เมื่อ 8 ธ.ค. 2026 · tokio กับ axum เปิดผ่าน WebFetch ส่วน crate อื่นดึงด้วย `curl` (Bash) จาก URL เดียวกัน เพราะต้องใส่ User-Agent
- โค้ดตัวอย่าง "ตรงตัว" ดึงด้วย `curl` ไฟล์ดิบจาก raw.githubusercontent.com ที่ tag ของรุ่นนั้น ๆ เพราะ WebFetch ย่อด้วยโมเดลเล็กและตัดโค้ดยาว (ใส่ tag ในแหล่งทุกข้อ ถ้าแหล่งเป็นไฟล์ที่ `master`/`main` จะระบุไว้)
- **ยังไม่ได้คอมไพล์โค้ดใด ๆ** เพราะเครื่องนี้ไม่มี `cargo`/`rustc` (เช็กแล้ว: `which cargo` ไม่พบ) ทุกโค้ดคือ "คัดจากเอกสารทางการ" ไม่ใช่ "รันผ่านแล้ว" ก่อนลงหนังสือควรให้ผู้เขียนรันจริงบน Rust stable
- Rust stable ล่าสุดตาม manifest ทางการ = 1.100.1 (ดูข้อ 0.1) ใช้เทียบ MSRV ของแต่ละ crate

---

## 0. บริบท: Rust stable + ตารางเวอร์ชันสรุป

- Rust stable ณ 27 พ.ย. 2026 คือ 1.100.1
  > `date = "2026-11-27"` … `[pkg.rust]` `version = "1.100.1 (20ddd0171 2026-11-25)"`
  แหล่ง: channel-rust-stable.toml · https://static.rust-lang.org/dist/channel-rust-stable.toml · manifest วันที่ 2026-11-27 · [อาจล้าสมัย: ถ้า Rust ออกรุ่นใหม่หลัง 27 พ.ย. 2026 ให้ตรวจซ้ำ]

- ตารางเวอร์ชันล่าสุดแบบ stable (max_stable_version จาก crates.io API วันที่ 8 ธ.ค. 2026) พร้อม MSRV (`rust_version` ของเวอร์ชันนั้นใน API)

  | crate | stable ล่าสุด | ปล่อยเมื่อ | MSRV | หมายเหตุ |
  |---|---|---|---|---|
  | serde | 1.0.229 | 2026-07-18 | 1.56 | derive ต้องเปิด feature `derive` |
  | serde_json | 1.0.157 | 2026-12-07 | 1.71 | |
  | tokio | 1.54.1 | 2026-10-21 | 1.85 | 1.54.0 ถูก yank · LTS = 1.51.x, 1.53.x (MSRV 1.71) |
  | reqwest | 0.13.5 | 2026-09-08 | 1.85.0 | 0.13.0 ออก 2025-12-30 |
  | axum | 0.8.9 | 2026-04-14 | 1.80 | main branch กำลังทำ 0.9 (ยังไม่ปล่อย) |
  | clap | 4.6.10 | 2026-11-24 | 1.85 | |
  | anyhow | 1.0.105 | 2026-11-23 | 1.68 | |
  | thiserror | 2.0.21 | 2026-09-23 | 1.77 | |
  | rusqlite | 0.43.0 | 2026-11-15 | 1.89.0 | bundled SQLite 3.54.1 |
  | sqlx | 0.9.1 | 2026-11-18 | 1.94.0 | 0.9.0 ออก 2026-05-21 |
  | tracing | 0.1.44 | 2025-12-18 | 1.65.0 | ยังเป็น 0.1 |
  | tracing-subscriber | 0.3.23 | 2026-03-13 | 1.65.0 | |
  | env_logger | 0.11.12 | 2026-11-20 | (ไม่ได้ดึง) | |
  | rand | 0.10.4 | 2026-11-15 | 1.85 | |
  | wasm-bindgen | 0.2.130 | 2026-10-30 | (ไม่ได้ดึง) | |
  | wasm-pack | 0.15.1 | 2026-10-30 | (ไม่ได้ดึง) | |
  | leptos | 0.8.23 (stable) / 0.9.0-rc2 (pre-release) | 2026-10-31 / 2026-12-04 | 1.88 | |
  | yew | 0.23.0 | 2026-03-10 | (ไม่ได้ดึง) | |
  | dioxus | 0.7.10 (stable) / 0.8.0-alpha.4 | 2026-07-30 / 2026-11-27 | 1.83 / 1.85 | |
  | tauri | 2.13.0 | 2026-11-28 | 1.92 | |

  แหล่ง: crates.io API · https://crates.io/api/v1/crates/{serde,serde_json,tokio,reqwest,axum,clap,anyhow,thiserror,rusqlite,sqlx,tracing,tracing-subscriber,env_logger,rand,wasm-bindgen,wasm-pack,leptos,yew,dioxus,tauri} · ดึง 2026-12-08 (ฟิลด์ `max_stable_version`, `updated_at`, `versions[].rust_version`) · tokio และ axum เปิดผ่าน WebFetch ยืนยันตรงกัน (tokio `max_stable_version: 1.54.1`, axum `0.8.9` rust_version 1.80)
  [ตัวเลข MSRV ของ serde 1.56 / serde_derive 1.71 ดูข้อ 1.1]

---

## 1. serde + serde_json (derive)

- serde 1.0.229 / serde_json 1.0.157 (ปล่อย 2026-12-07 คือเมื่อวานของวันตรวจ) · Cargo.toml ที่ README ทางการแนะนำ
  > ```toml
  > [dependencies]
  > serde = { version = "1.0", features = ["derive"] }
  > serde_json = "1.0"
  > ```
  > "The "derive" feature is only required when using #[derive(Serialize, Deserialize)] to make Serde work with structs and enums defined in your crate."
  แหล่ง: serde README · https://raw.githubusercontent.com/serde-rs/serde/master/README.md · ไฟล์ที่ master (ไม่ระบุวัน) · เวอร์ชันจาก crates.io 2026-12-08

- โค้ดตัวอย่างขั้นต่ำจาก README (คัดตรงตัว)
  > ```rust
  > use serde::{Deserialize, Serialize};
  >
  > #[derive(Serialize, Deserialize, Debug)]
  > struct Point {
  >     x: i32,
  >     y: i32,
  > }
  >
  > fn main() {
  >     let point = Point { x: 1, y: 2 };
  >
  >     // Convert the Point to a JSON string.
  >     let serialized = serde_json::to_string(&point).unwrap();
  >
  >     // Prints serialized = {"x":1,"y":2}
  >     println!("serialized = {}", serialized);
  >
  >     // Convert the JSON string back to a Point.
  >     let deserialized: Point = serde_json::from_str(&serialized).unwrap();
  >
  >     // Prints deserialized = Point { x: 1, y: 2 }
  >     println!("deserialized = {:?}", deserialized);
  > }
  > ```
  แหล่ง: serde README · https://raw.githubusercontent.com/serde-rs/serde/master/README.md · master (ไม่ระบุวัน)

- serde_json: อ่าน JSON ลง struct ที่กำหนดชนิดด้วย `serde_json::from_str` (README เขียนให้ใช้กับ `Person { name: String, age: u8, phones: Vec<String> }`) และมีมาโคร `json!` สร้าง `Value`
  > "This is the same `serde_json::from_str` function as before, but this time we assign the return value to a variable of type `Person` so Serde will automatically interpret the input data as a `Person` and produce informative error messages if the layout does not conform to what a `Person` is expected to look like."
  > "Serde JSON provides a [`json!` macro][macro] to build `serde_json::Value` objects with very natural JSON syntax."
  แหล่ง: serde_json README · https://raw.githubusercontent.com/serde-rs/json/master/README.md · master (ไม่ระบุวัน)

- serde ถูกแยกเป็น `serde_core` ตั้งแต่ 1.0.220 (ผู้เริ่มต้นไม่ต้องสนใจ แต่ถ้าเห็น `serde_core` ใน `Cargo.lock` / error ไม่ต้องตกใจ)
  > "Add a way for data formats to depend on serde traits without waiting for serde_derive compilation: <https://docs.rs/serde_core>"
  แหล่ง: GitHub Release v1.0.220 (serde-rs/serde) · https://github.com/serde-rs/serde/releases/tag/v1.0.220 · 2025-09-13 (ดึงผ่าน GitHub API) · [แหล่งเดียว]

- ข้อควรระวัง: ไม่มี breaking change ระดับ major ใน serde (ยังเป็น 1.x) · ผู้ใช้ไม่ต้องเขียน `serde_derive` เอง ใช้ผ่าน feature `derive`

---

## 2. tokio (`#[tokio::main]`, features)

- tokio stable ล่าสุด 1.54.1 (2026-10-21) MSRV 1.85 · **1.54.0 ถูก yank** (ปล่อย 2026-10-19 แล้วถอนใน 2 วัน) · 1.54.1 แก้ด้วยการ revert การเปลี่ยนใน time
  > `1.54.1 2026-10-21 yanked=False rust_version 1.85` / `1.54.0 2026-10-19 yanked=True`
  > "# 1.54.1 (October 21st, 2026) ### Fixed - time: revert "remove the runtime handle from timers" ([#8692])"
  แหล่ง: crates.io API + tokio CHANGELOG · https://crates.io/api/v1/crates/tokio · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/tokio/CHANGELOG.md · 2026-10-21

- Cargo.toml ตาม README ทางการ (ระบุเลขรุ่นปัจจุบันเอง) และตัวอย่าง TCP echo server
  > ```toml
  > [dependencies]
  > tokio = { version = "1.54.1", features = ["full"] }
  > ```
  > "Make sure you enable the full features of the tokio crate on Cargo.toml:"
  โค้ด (คัดย่อส่วนหัว ตรงตัว):
  > ```rust
  > use tokio::net::TcpListener;
  > use tokio::io::{AsyncReadExt, AsyncWriteExt};
  >
  > #[tokio::main]
  > async fn main() -> Result<(), Box<dyn std::error::Error>> {
  >     let listener = TcpListener::bind("127.0.0.1:8080").await?;
  >
  >     loop {
  >         let (mut socket, _) = listener.accept().await?;
  >
  >         tokio::spawn(async move {
  > ```
  (ส่วนที่เหลืออยู่ใน README ที่ tag tokio-1.54.1 บรรทัด 51-100)
  แหล่ง: tokio README · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/README.md · tag tokio-1.54.1 (2026-10-21)

- `#[tokio::main]` เป็นแค่ทางลัด: ขยายเป็น `fn main` ธรรมดาที่สร้าง runtime แล้ว `block_on`
  > ```rust
  > #[tokio::main]
  > async fn main() {
  >     println!("Hello world");
  > }
  > ```
  > "Equivalent code not using `#[tokio::main]`"
  > ```rust
  > fn main() {
  >     tokio::runtime::Builder::new_multi_thread()
  >         .enable_all()
  >         .build()
  >         .unwrap()
  >         .block_on(async {
  >             println!("Hello world");
  >         })
  > }
  > ```
  แหล่ง: tokio-macros docs · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/tokio-macros/src/lib.rs · tag tokio-1.54.1

- flavor ค่าเริ่มต้นคือ multi-thread และต้องเปิด feature `rt-multi-thread`; ตัวเลือก `flavor = "current_thread"` ใช้ runtime เดี่ยว
  > "The `worker_threads` option configures the number of worker threads, and defaults to the number of cpus on the system. This is the default flavor."
  > "Note: The multi-threaded runtime requires the `rt-multi-thread` feature flag."
  แหล่ง: tokio-macros docs (เดียวกัน) · tag tokio-1.54.1

- ความหมาย feature ที่มือใหม่ต้องรู้ (ตัวเลือกแทน `full` เมื่ออยากไฟล์เล็ก/คอมไพล์เร็ว)
  > "`full`: Enables all features listed below except `test-util` and unstable features."
  > "`rt-multi-thread`: Enables the heavier, multi-threaded, work-stealing scheduler."
  > "`macros`: Enables `#[tokio::main]` and `#[tokio::test]` macros."
  แหล่ง: tokio crate docs (บรรทัด "Feature flags") · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/tokio/src/lib.rs · tag tokio-1.54.1

- นโยบาย MSRV + LTS ของ tokio (ใช้บอกผู้อ่านว่ารุ่นเก่ายังได้แพตช์)
  > "Tokio will keep a rolling MSRV (minimum supported rust version) policy of **at least** 6 months."
  > "`1.51.x` - LTS release until March 2027. (MSRV 1.71)" / "`1.53.x` - LTS release until September 2027. (MSRV 1.71)"
  > "1.54 to now  - Rust 1.85"
  แหล่ง: tokio README · https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.54.1/README.md · tag tokio-1.54.1

---

## 3. reqwest (feature `json`, async) — **มี breaking change 0.12 → 0.13**

- reqwest stable 0.13.5 (2026-09-08) MSRV 1.85.0 · 0.13.0 ออก 2025-12-30 (ก่อนหน้า 0.12.28 ออก 2025-12-22)
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/reqwest · ดึง 2026-12-08

- Cargo.toml + โค้ดตัวอย่างจาก README ทางการ (คัดตรงตัว)
  > ```toml
  > [dependencies]
  > reqwest = { version = "0.13", features = ["json"] }
  > tokio = { version = "1", features = ["full"] }
  > ```
  > ```rust
  > use std::collections::HashMap;
  >
  > #[tokio::main]
  > async fn main() -> Result<(), Box<dyn std::error::Error>> {
  >     let resp = reqwest::get("https://httpbin.org/ip")
  >         .await?
  >         .json::<HashMap<String, String>>()
  >         .await?;
  >     println!("{resp:#?}");
  >     Ok(())
  > }
  > ```
  แหล่ง: reqwest README · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/README.md · tag v0.13.5 (2026-09-08)

- ต้องเปิด feature `json` ถึงจะมี `.json()` (ทั้งส่งและรับ)
  > "The feature `json` is required."
  > "**json**: Provides serialization and deserialization for JSON bodies."
  แหล่ง: reqwest docs (src/lib.rs) · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/src/lib.rs · tag v0.13.5

- ส่ง POST JSON (ตัวอย่างทางการ ตรงตัว)
  > ```rust
  > // This will POST a body of `{"lang":"rust","body":"json"}`
  > let mut map = HashMap::new();
  > map.insert("lang", "rust");
  > map.insert("body", "json");
  >
  > let client = reqwest::Client::new();
  > let res = client.post("http://httpbin.org/post")
  >     .json(&map)
  >     .send()
  >     .await?;
  > ```
  แหล่ง: reqwest docs (src/lib.rs) · tag v0.13.5

- ควรสร้าง `Client` ครั้งเดียวแล้วใช้ซ้ำ ถ้ายิงหลายคำขอ
  > "**NOTE**: If you plan to perform multiple requests, it is best to create a [`Client`][client] and reuse it, taking advantage of keep-alive connection pooling."
  แหล่ง: reqwest docs (src/lib.rs) · tag v0.13.5

- **Breaking changes ใน 0.13.0** (รายการจาก CHANGELOG)
  > "`rustls` is now the default TLS backend, instead of `native-tls`."
  > "`rustls` crypto provider defaults to aws-lc instead of _ring_. (`rustls-no-provider` exists if you want a different crypto provider)"
  > "`rustls-tls` has been renamed to `rustls`."
  > "`query` and `form` are now crate features, disabled by default."
  > "Long-deprecated methods and crate features have been removed (such as `trust-dns`, which was renamed `hickory-dns` a while ago)."
  แหล่ง: reqwest CHANGELOG · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/CHANGELOG.md · tag v0.13.5 (v0.13.0 = 2025-12-30 จาก crates.io)

- ผลกับมือใหม่: ใน 0.13 `RequestBuilder::query()` และ `form()` ต้องเปิด feature `query` / `form` เอง (ค่าเริ่มต้นปิด) · โค้ดเก่าที่เรียก `.query(&[...])` จะคอมไพล์ไม่ผ่านถ้าไม่เพิ่ม feature
  > "we did include one making the RequestBuilder::query() and form() methods optional features, disabled by default."
  แหล่ง: ประกาศ reqwest 0.13 โดยผู้พัฒนา · https://seanmonstar.com/blog/reqwest-v013-rustls-default/ · 2025-12-30

- ประกาศ 0.13 เพิ่ม: เลิกรองรับ default features บน `i686-pc-windows-gnu`
  > "This does drop i686-pc-windows-gnu support for the default features."
  แหล่ง: https://seanmonstar.com/blog/reqwest-v013-rustls-default/ · 2025-12-30

- **ข้อควรระวัง Windows (อนุมานจากเอกสาร 2 ฉบับ ยังไม่ได้ทดสอบ build จริง):** reqwest 0.13 ใช้ rustls + aws-lc เป็นค่าเริ่มต้น และ aws-lc-rs ต้องมี C/C++ compiler กับ NASM บน Windows x86/x86-64 (NASM แนะนำ แต่เลี่ยงได้ด้วย prebuilt NASM objects) · CMake ต้องใช้เฉพาะ FIPS build
  > (reqwest Cargo.toml) `default-tls = ["rustls"]` และ `rustls = ["__rustls-aws-lc-rs", "dep:rustls-platform-verifier", "__rustls"]`
  > (aws-lc-rs README) "For Windows x86 and x86-64, NASM is required for assembly code compilation. On these platforms, we recommend that you install the NASM assembler. **If NASM is detected in the build environment, it is always used** to compile the assembly files. Prebuilt NASM objects are only used as a fallback."
  > (aws-lc-rs Windows requirements) "NASM is required for x86 and x86-64 builds on Windows." / "CMake is only required for FIPS builds on Windows."
  แหล่ง: reqwest Cargo.toml tag v0.13.5 · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml · aws-lc-rs README https://raw.githubusercontent.com/aws/aws-lc-rs/main/aws-lc-rs/README.md (main, ไม่ระบุวัน) · https://aws.github.io/aws-lc-rs/requirements/windows (ไม่ระบุวัน) · [ข้อสรุปว่า "reqwest 0.13 บน Windows อาจ build ล้ม" เป็นการต่อ 2 แหล่งเข้าด้วยกัน ไม่มีแหล่งเดียวที่พูดตรง ๆ]

- ทางเลือกถ้าไม่อยากพึ่ง aws-lc: ใช้ `native-tls` (บน Windows = SChannel) แทน
  > "when the `native-tls` feature is enabled it will use the operating system TLS framework if available, meaning Windows and macOS."
  แหล่ง: reqwest README tag v0.13.5 · https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/README.md

---

## 4. axum (hello world + JSON route) — **ตรวจรูปแบบ path: 0.8 เปลี่ยนจริง**

- axum stable 0.8.9 (2026-04-14) MSRV 1.80 · 0.8.8 = 2025-12-20 · 0.8.2 ถูก yank (breaking ที่ไม่ได้ตั้งใจ)
  > "0.8.9: **changed:** Update minimum rust version to 1.80 ([#3620])"
  > "0.8.2: Yanked from crates.io due to unforeseen breaking change, see [#3190] for details."
  แหล่ง: crates.io API (ผ่าน WebFetch) · https://crates.io/api/v1/crates/axum · axum CHANGELOG https://raw.githubusercontent.com/tokio-rs/axum/main/axum/CHANGELOG.md

- **รูปแบบ path parameter เปลี่ยนใน 0.8:** `/:id` → `/{id}` และ `/*rest` → `/{*rest}` · ไวยากรณ์เก่า **panic** (ไม่เงียบ)
  > "**breaking:** Upgrade matchit to 0.8, changing the path parameter syntax from `/:single` and `/*many` to `/{single}` and `/{*many}`; the old syntax produces a panic to avoid silent change in behavior ([#2645])"
  แหล่ง: axum CHANGELOG หัวข้อ 0.8.0 · https://raw.githubusercontent.com/tokio-rs/axum/main/axum/CHANGELOG.md · ประกาศ axum 0.8.0 ลง 2025-01-01

- ประกาศทางการของ axum 0.8.0
  > "The path parameter syntax has changed from `/:single` and `/*many` to `/{single}` and `/{*many}`."
  > "Now, `Option<T>` as an extractor requires `T` to implement the new trait `OptionalFromRequestParts`"
  แหล่ง: Announcing axum 0.8.0 · https://tokio.rs/blog/2025-01-01-announcing-axum-0-8-0 · 2025-01-01

- ตัวอย่าง path ในโค้ดเอกสารรุ่น 0.8.9 (ใช้ `{}`)
  > ```rust
  > let app = Router::new().route("/users/{user_id}/team/{team_id}", get(users_teams_show));
  > ```
  และในเอกสาร crate: `"/users/{id}",`
  แหล่ง: axum docs `extract/path/mod.rs` และ `lib.rs` · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/src/extract/path/mod.rs · tag axum-v0.8.9 (2026-04-14)

- 0.8.0 breaking อื่นที่ผู้เขียนโค้ดมือใหม่อาจเจอ (ถ้าให้ AI เขียนโค้ดจากความรู้เก่า): handler/service ต้อง `Sync`; ย้าย `Host` extractor ไป `axum-extra`; `Option<Path<T>>` ไม่กลืน error ทั้งหมดอีก; MSRV ขึ้น
  > "**breaking:** Require `Sync` for all handlers and services added to `Router` and `MethodRouter`"
  > "**breaking:** Move `Host` extractor to `axum-extra`"
  > "**breaking:** `Option<Path<T>>` no longer swallows all error conditions, instead rejecting the request in many cases"
  แหล่ง: axum CHANGELOG 0.8.0 (เดียวกัน)

- Hello World ทางการ (รุ่น 0.8.9 คัดตรงตัว) + หมายเหตุ feature ของ tokio
  > ```rust
  > use axum::{
  >     routing::get,
  >     Router,
  > };
  >
  > #[tokio::main]
  > async fn main() {
  >     // build our application with a single route
  >     let app = Router::new().route("/", get(|| async { "Hello, World!" }));
  >
  >     // run our app with hyper, listening globally on port 3000
  >     let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
  >     axum::serve(listener, app).await.unwrap();
  > }
  > ```
  > "Note using `#[tokio::main]` requires you enable tokio's `macros` and `rt-multi-thread` features or just `full` to enable all features (`cargo add tokio --features macros,rt-multi-thread`)."
  > ```toml
  > [dependencies]
  > axum = "<latest-version>"
  > tokio = { version = "<latest-version>", features = ["full"] }
  > ```
  แหล่ง: axum docs `lib.rs` · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/src/lib.rs · tag axum-v0.8.9

- JSON route (README ของ axum รุ่น 0.8.9 คัดตรงตัว)
  > ```rust
  > use axum::{
  >     routing::{get, post},
  >     http::StatusCode,
  >     Json, Router,
  > };
  > use serde::{Deserialize, Serialize};
  >
  > #[tokio::main]
  > async fn main() {
  >     // initialize tracing
  >     tracing_subscriber::fmt::init();
  >
  >     // build our application with a route
  >     let app = Router::new()
  >         // `GET /` goes to `root`
  >         .route("/", get(root))
  >         // `POST /users` goes to `create_user`
  >         .route("/users", post(create_user));
  >
  >     // run our app with hyper, listening globally on port 3000
  >     let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
  >     axum::serve(listener, app).await.unwrap();
  > }
  >
  > // basic handler that responds with a static string
  > async fn root() -> &'static str {
  >     "Hello, World!"
  > }
  >
  > async fn create_user(
  >     // this argument tells axum to parse the request body
  >     // as JSON into a `CreateUser` type
  >     Json(payload): Json<CreateUser>,
  > ) -> (StatusCode, Json<User>) {
  >     // insert your application logic here
  >     let user = User {
  >         id: 1337,
  >         username: payload.username,
  >     };
  >
  >     // this will be converted into a JSON response
  >     // with a status code of `201 Created`
  >     (StatusCode::CREATED, Json(user))
  > }
  >
  > // the input to our `create_user` handler
  > #[derive(Deserialize)]
  > struct CreateUser {
  >     username: String,
  > }
  >
  > // the output to our `create_user` handler
  > #[derive(Serialize)]
  > struct User {
  >     id: u64,
  >     username: String,
  > }
  > ```
  Cargo.toml ของตัวอย่างนี้ (ที่ `main`; เปลี่ยน `axum` เป็นเลขรุ่นจาก crates.io): `serde = { version = "1.0", features = ["derive"] }`, `tokio = { version = "1.0", features = ["full"] }`, `tracing = "0.1"`, `tracing-subscriber = { version = "0.3", features = ["env-filter"] }`
  แหล่ง: axum README tag axum-v0.8.9 (README ที่ tag มีบรรทัด `axum::serve(listener, app).await.unwrap();` ยืนยันด้วย grep ที่บรรทัด 49-50) · https://raw.githubusercontent.com/tokio-rs/axum/axum-v0.8.9/axum/README.md · Cargo.toml ตัวอย่าง https://raw.githubusercontent.com/tokio-rs/axum/main/examples/readme/Cargo.toml (main, ไม่ระบุวัน)

- **อย่าคัด README จาก branch `main` ของ axum เข้าหนังสือ:** `main` กำลังทำ 0.9 และมี breaking change ที่ยังไม่ปล่อย รวมถึงรูปแบบ `axum::serve(...)` ที่ไม่มี `.unwrap()` · ต้องคัดจาก tag รุ่นที่ปล่อยแล้ว
  > "We are currently working towards axum 0.9 so the `main` branch contains breaking changes. See the [`0.8.x`] branch for what's released to crates.io."
  > "**breaking:** `axum::serve` future output type has been adjusted to remove `io::Result` (never returned `Err`) and be an uninhabited type if `with_graceful_shutdown` is not used" (หัวข้อ Unreleased)
  > "**breaking:** `tower-log` is no longer a default feature." (Unreleased)
  แหล่ง: axum README (main) https://raw.githubusercontent.com/tokio-rs/axum/main/axum/README.md · CHANGELOG หัวข้อ `# Unreleased` https://raw.githubusercontent.com/tokio-rs/axum/main/axum/CHANGELOG.md · ไม่ระบุวัน (main ณ 2026-12-08) · [อาจล้าสมัย: ถ้า axum 0.9 ออกก่อนหนังสือตีพิมพ์]

---

## 5. clap (derive) สำหรับทำ CLI

- clap stable 4.6.10 (2026-11-24) MSRV 1.85 · **`derive` ไม่ได้เปิดเป็นค่าเริ่มต้น** ต้องเปิดเอง
  > ```
  > default = [ "std", "color", "help", "usage", "error-context", "suggestions", ]
  > ...
  > derive = ["dep:clap_derive"]
  > ```
  > "First, ensure `clap` is available with the [`derive` feature flag][crate::_features]: $ cargo add clap --features derive"
  แหล่ง: clap Cargo.toml · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/Cargo.toml · tag v4.6.10 · คู่มือ derive `src/_derive/_tutorial.rs` https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/src/_derive/_tutorial.rs

- **จุดสับสน:** README ของ clap บอกแค่ `cargo add clap` (ไม่มี `--features derive`) แต่ derive ต้องใช้ feature `derive`
  > README: "$ cargo add clap"
  > crate docs: "$ cargo add clap --features derive"
  แหล่ง: clap README https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/README.md vs crate docs https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/src/lib.rs (บรรทัด 42) · tag v4.6.10 · [ขัดกัน: README ไม่ได้ระบุ feature ส่วนเอกสาร crate และ Cargo.toml ระบุชัดว่าต้องเปิด `derive`]

- โค้ดตัวอย่างขั้นต่ำ (examples/demo.rs ตรงตัว)
  > ```rust
  > use clap::Parser;
  >
  > /// Simple program to greet a person
  > #[derive(Parser, Debug)]
  > #[command(version, about, long_about = None)]
  > struct Args {
  >     /// Name of the person to greet
  >     #[arg(short, long)]
  >     name: String,
  >
  >     /// Number of times to greet
  >     #[arg(short, long, default_value_t = 1)]
  >     count: u8,
  > }
  >
  > fn main() {
  >     let args = Args::parse();
  >
  >     for _ in 0..args.count {
  >         println!("Hello {}!", args.name);
  >     }
  > }
  > ```
  ผลลัพธ์ `--help` ที่เอกสารแสดง:
  > "Usage: demo[EXE] [OPTIONS] --name <NAME>" / "-n, --name <NAME>    Name of the person to greet" / "-c, --count <COUNT>  Number of times to greet [default: 1]"
  แหล่ง: clap examples/demo.rs และ demo.md · https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/examples/demo.rs · tag v4.6.10

- subcommand (`#[derive(Subcommand)]`, `#[command(subcommand)]`) ใช้ตามตัวอย่าง `examples/tutorial_derive/01_quick.rs` (มี `Cli { name: Option<String>, config: Option<PathBuf>, debug: u8 (ArgAction::Count), command: Option<Commands> }` และ `enum Commands { Test { list: bool } }`)
  แหล่ง: https://raw.githubusercontent.com/clap-rs/clap/v4.6.10/examples/tutorial_derive/01_quick.rs · tag v4.6.10

---

## 6. anyhow + thiserror

- anyhow 1.0.105 (2026-11-23, MSRV 1.68) · thiserror **2.0.21** (2026-09-23, MSRV 1.77) · README ทั้งคู่แนะนำ `anyhow = "1.0"` และ `thiserror = "2"`
  > "This library provides [`anyhow::Error`][Error], a trait object based error type for easy idiomatic error handling in Rust applications."
  > "This library provides a convenient derive macro for the standard library's [`std::error::Error`] trait."
  แหล่ง: anyhow README https://raw.githubusercontent.com/dtolnay/anyhow/master/README.md · thiserror README https://raw.githubusercontent.com/dtolnay/thiserror/master/README.md · master (ไม่ระบุวัน) · เวอร์ชันจาก crates.io 2026-12-08

- การใช้ anyhow: `Result<T>` + `?` + `.context()` (คัดตรงตัว)
  > ```rust
  > use anyhow::{Context, Result};
  >
  > fn main() -> Result<()> {
  >     ...
  >     it.detach().context("Failed to detach the important thing")?;
  >
  >     let content = std::fs::read(path)
  >         .with_context(|| format!("Failed to read instrs from {}", path))?;
  >     ...
  > }
  > ```
  > "Error: Failed to read instrs from ./path/to/instrs.json  Caused by:     No such file or directory (os error 2)"
  แหล่ง: anyhow README (เดียวกัน)

- anyhow ไม่มี `derive(Error)` ในตัว ให้ใช้ thiserror คู่กัน; มี `anyhow!` และ `bail!`
  > "We do not bundle a `derive(Error)` macro but you can write the impls yourself or use a standalone macro like [thiserror]."
  > "A `bail!` macro is provided as a shorthand for the same early return."
  แหล่ง: anyhow README (เดียวกัน)

- thiserror ตัวอย่างทางการ (คัดตรงตัว) และกฎ `#[from]`
  > ```rust
  > use thiserror::Error;
  >
  > #[derive(Error, Debug)]
  > pub enum DataStoreError {
  >     #[error("data store disconnected")]
  >     Disconnect(#[from] io::Error),
  >     #[error("the data for key `{0}` is not available")]
  >     Redaction(String),
  >     #[error("invalid header (expected {expected:?}, found {found:?})")]
  >     InvalidHeader {
  >         expected: String,
  >         found: String,
  >     },
  >     #[error("unknown data store error")]
  >     Unknown,
  > }
  > ```
  > "A `From` impl is generated for each variant that contains a `#[from]` attribute."
  แหล่ง: thiserror README (เดียวกัน)

- **breaking thiserror 1 → 2** (ปล่อย 2.0.0 วันที่ 2024-11-06)
  > "Referencing keyword-named fields by a raw identifier like `{r#type}` inside a format string is no longer accepted; simply use the unraw name like `{type}`"
  > "Code containing invocations of thiserror's `derive(Error)` must now have a direct dependency on the `thiserror` crate regardless of the error data structure's contents"
  > "Tuple structs and tuple variants can no longer use numerical `{0}` `{1}` access at the same time as supplying extra positional arguments for a format message"
  แหล่ง: GitHub Release 2.0.0 (dtolnay/thiserror) · https://github.com/dtolnay/thiserror/releases/tag/2.0.0 · 2024-11-06 (ดึงผ่าน GitHub API)

- หลักเลือกใช้ (อนุมานจากข้อความ README ไม่ใช่คำพูดตรงของผู้พัฒนา): anyhow สำหรับ "แอป/เครื่องมือที่ปลายทางแค่แสดง error" (README บอก "in Rust applications") · thiserror สำหรับ "กำหนดชนิด error ของตัวเอง" · [คำแนะนำเชิงเลือกใช้ระหว่างสองตัวไม่ได้อยู่ใน README ตรง ๆ]

---

## 7. ฐานข้อมูล: rusqlite vs sqlx (แนะนำ **rusqlite** สำหรับมือใหม่)

- rusqlite 0.43.0 (2026-11-15) MSRV 1.89.0 · README ระบุ feature `bundled` เป็นตัวเลือกที่เหมาะกับโปรแกรมส่วนใหญ่ (คอมไพล์ SQLite มาในตัว ไม่ต้องลงไลบรารี SQLite)
  > ```toml
  > rusqlite = { version = "0.43.0", features = ["bundled"] }
  > ```
  > "`bundled` causes us to automatically compile and link in an up to date version of SQLite for you. This avoids many common build issues, and avoids depending on the version of SQLite on the users system (or your system), which may be old or missing. It's the right choice for most programs that control their own SQLite databases."
  > "`bundled` uses a bundled version of SQLite.  This is a good option for cases where linking to SQLite is complicated, such as Windows."
  แหล่ง: rusqlite README · https://raw.githubusercontent.com/rusqlite/rusqlite/master/README.md · master (ไม่ระบุวัน; อ้างเวอร์ชัน 0.43.0)

- โค้ดตัวอย่าง README ของ rusqlite (คัดตรงตัว)
  > ```rust
  > use rusqlite::{Connection, Result};
  >
  > #[derive(Debug)]
  > struct Person {
  >     id: i32,
  >     name: String,
  >     data: Option<Vec<u8>>,
  > }
  >
  > fn main() -> Result<()> {
  >     let conn = Connection::open_in_memory()?;
  >
  >     conn.execute(
  >         "CREATE TABLE person (
  >             id    INTEGER PRIMARY KEY,
  >             name  TEXT NOT NULL,
  >             data  BLOB
  >         )",
  >         (), // empty list of parameters.
  >     )?;
  >     let me = Person {
  >         id: 0,
  >         name: "Steven".to_string(),
  >         data: None,
  >     };
  >     conn.execute(
  >         "INSERT INTO person (name, data) VALUES (?1, ?2)",
  >         (&me.name, &me.data),
  >     )?;
  >
  >     let mut stmt = conn.prepare("SELECT id, name, data FROM person")?;
  >     let person_iter = stmt.query_map([], |row| {
  >         Ok(Person {
  >             id: row.get(0)?,
  >             name: row.get(1)?,
  >             data: row.get(2)?,
  >         })
  >     })?;
  >
  >     for person in person_iter {
  >         println!("Found person {:?}", person.unwrap());
  >     }
  >     Ok(())
  > }
  > ```
  แหล่ง: rusqlite README (เดียวกัน)

- ข้อมูลเสริม: rusqlite bundled คอมไพล์ SQLite จากซอร์สด้วย crate `cc` (ต้องมี C compiler) · SQLite ที่ฝังคือ 3.54.1
  > "`libsqlite3-sys` will use the [cc](https://crates.io/crates/cc) crate to compile SQLite or SQLCipher from source and link against that. This source is embedded in the `libsqlite3-sys` crate and is currently SQLite 3.54.1 (as of `rusqlite` 0.43.0 / `libsqlite3-sys` 0.40.0)."
  แหล่ง: rusqlite README (เดียวกัน)

- sqlx 0.9.1 (2026-11-18) MSRV **1.94.0** · ต้องเลือก feature ของ runtime เอง (ไม่มี default) และเป็น async ต้องมี tokio · SQLite ใช้ feature `sqlite` (bundled)
  > "SQLx is compatible with the [`async-std`], [`tokio`], and [`actix`] runtimes; and, the [`native-tls`] and [`rustls`] TLS backends. When adding the dependency, you must choose a runtime feature that is `runtime` + `tls`."
  > ```toml
  > sqlx = { version = "0.9", features = [ "runtime-tokio" ] }
  > ```
  > "`sqlite`: Add support for the self-contained [SQLite](https://sqlite.org/) database engine with SQLite bundled and statically-linked."
  แหล่ง: sqlx README · https://raw.githubusercontent.com/launchbadge/sqlx/main/README.md · main (ไม่ระบุวัน; อ้างเวอร์ชัน 0.9)

- sqlx **ไม่ใช่ ORM** และมีมาโครตรวจ SQL ตอนคอมไพล์ที่ต้องต่อฐานข้อมูลจริงตอน build (ความซับซ้อนสำหรับมือใหม่)
  > "SQLx is not an ORM!" … "SQLx supports **compile-time checked queries**." … "SQLx connects to your development DB at compile time to have the database itself verify (and return some info on) your SQL queries."
  แหล่ง: sqlx README (เดียวกัน)

- sqlx 0.9.0 (2026-05-06 ตาม CHANGELOG; crates.io 2026-05-21) เป็นรุ่นใหญ่ที่ยก MSRV เป็น 1.94 และมี breaking หลายข้อ
  > "As per our [MSRV policy](FAQ.md#MSRV), the supported Rust version for this release cycle is [`1.94.0`](https://doc.rust-lang.org/stable/releases.html#version-1940-2026-03-05)."
  > "Breaking change: all `query*()` functions now take `impl SqlSafeStr`"
  > "Deleted deprecated combination runtime+TLS features (e.g. `runtime-tokio-native-tls`)"
  แหล่ง: sqlx CHANGELOG หัวข้อ `## 0.9.0 - 2026-05-06` · https://raw.githubusercontent.com/launchbadge/sqlx/main/CHANGELOG.md · main (ไม่ระบุวัน) · ข้อ "SqlSafeStr" และ "Deleted ..." ถูกคัดจากหัวข้อ 0.9.0 (ดูบรรทัดใน CHANGELOG) [ข้อความ "Deleted deprecated…" ในไฟล์ปรากฏเป็นส่วนของรายการ 0.9.0 ที่มี "Increased MSRV to 1.86" ร่วม — ลำดับ MSRV ในตัว CHANGELOG ขัดกันเอง: บรรทัดหนึ่งบอก 1.86 (alpha) อีกบรรทัดบอก 1.94 (รุ่นเต็ม) ใช้ค่า 1.94 ซึ่งตรงกับ crates.io]

- **นโยบาย AI ของ sqlx 0.9.1 (เกี่ยวกับผู้อ่านที่ใช้ Claude Code):** โปรเจกต์ไม่รับ issue/PR ที่เขียนโดยเอเจนต์ เช่น Claude Code เป็นหลัก
  > "TL;DR: the use of generative AI is **not** expressly prohibited, but there's a few big things that will not be accepted (note that this list is not exhaustive): * Issues and pull requests authored primarily or entirely by agents like Claude Code. * Comments and interactions that are clearly AI generated. * Commits authored by or attributed to Claude or other agents."
  แหล่ง: sqlx CHANGELOG หัวข้อ 0.9.1 - 2026-11-17 · https://raw.githubusercontent.com/launchbadge/sqlx/main/CHANGELOG.md · 2026-11-17 · [แหล่งเดียว]

- **เหตุผลเลือก rusqlite ให้มือใหม่** (ข้อเสนอของผู้วิจัยจากข้อเท็จจริงด้านบน ไม่ใช่คำของเอกสาร): rusqlite เป็น API แบบ synchronous ใส่ได้ใน `fn main` ธรรมดา ไม่ต้องรู้ async/tokio ก่อน, feature เดียว (`bundled`) จบ, ฐานข้อมูลเป็นไฟล์เดียว · ส่วน sqlx ต้องเลือก runtime+TLS ต้องใช้ async และ MSRV 1.94 (สูงกว่า rusqlite ที่ 1.89 และ tokio ที่ 1.85) [ข้อสรุปเชิงเลือก ไม่ใช่ข้อเท็จจริงที่แหล่งกล่าว]

---

## 8. tracing / env_logger (สั้น ๆ)

- tracing 0.1.44 (2025-12-18) และ tracing-subscriber 0.3.23 (2026-03-13) — **ยังเป็นสาย 0.1 / 0.3** ไม่มี major ใหม่ · MSRV 1.65.0 ทั้งคู่
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/tracing · https://crates.io/api/v1/crates/tracing-subscriber · 2026-12-08

- Cargo.toml + โค้ดตัวอย่าง README ของ tracing (คัดตรงตัว)
  > ```toml
  > [dependencies]
  > tracing = "0.1"
  > tracing-subscriber = "0.3"
  > ```
  > ```rust
  > use tracing::info;
  > use tracing_subscriber;
  >
  > fn main() {
  >     // install global collector configured based on RUST_LOG env var.
  >     tracing_subscriber::fmt::init();
  >
  >     let number_of_yaks = 3;
  >     // this creates a new event, outside of any spans.
  >     info!(number_of_yaks, "preparing to shave yaks");
  >     ...
  > }
  > ```
  แหล่ง: tracing README · https://raw.githubusercontent.com/tokio-rs/tracing/master/README.md · master (ไม่ระบุวัน)

- **ข้อควรระวัง:** คอมเมนต์ใน README บอกว่า `fmt::init()` อ่าน `RUST_LOG` แต่ในซอร์สการต่อ `EnvFilter` อยู่ใต้ `#[cfg(feature = "env-filter")]` และ `env-filter` **ไม่อยู่ใน default features** ของ tracing-subscriber ดังนั้นถ้าอยากควบคุมระดับ log ด้วย `RUST_LOG` ต้องเปิด `features = ["env-filter"]` (ตัวอย่าง axum ก็เปิดไว้)
  > (ซอร์ส) `#[cfg(feature = "env-filter")] let builder = builder.with_env_filter(crate::EnvFilter::from_default_env());`
  > (Cargo.toml) `default = ["smallvec", "fmt", "ansi", "tracing-log", "std"]` … `env-filter = ["matchers", "once_cell", "tracing", "std", "thread_local", "dep:regex-automata"]`
  แหล่ง: tracing-subscriber `src/fmt/mod.rs` และ `Cargo.toml` · https://raw.githubusercontent.com/tokio-rs/tracing/master/tracing-subscriber/src/fmt/mod.rs · https://raw.githubusercontent.com/tokio-rs/tracing/master/tracing-subscriber/Cargo.toml · master (ไม่ระบุวัน) · [ขัดกัน: คอมเมนต์ README กล่าวว่า configured based on RUST_LOG แต่โค้ดผูกกับ feature `env-filter`; ผู้วิจัยยังไม่ได้ทดสอบรัน]

- env_logger 0.11.12 (2026-11-20): ใช้กับแอป (executable) ไม่ใช่ไลบรารี · ต้องใช้คู่กับ crate `log`
  > "`env_logger` makes sense when used in executables (binary projects). Libraries should use the [`log`](https://docs.rs/log) crate instead."
  > "$ cargo add log env_logger"
  > ```rust
  > use log::info;
  >
  > fn main() {
  >     env_logger::init();
  >
  >     info!("starting up");
  >
  >     // ...
  > }
  > ```
  > "$ RUST_LOG=info ./main"
  แหล่ง: env_logger README · https://raw.githubusercontent.com/rust-cli/env_logger/main/README.md · main (ไม่ระบุวัน) · เวอร์ชันจาก crates.io 2026-12-08
  (หมายเหตุ PowerShell: `RUST_LOG=info ./main` เป็นไวยากรณ์ bash ใน PowerShell ต้องเขียน `$env:RUST_LOG="info"` — ข้อนี้เป็นความรู้ทั่วไปของผู้วิจัย ไม่ได้มาจากแหล่งในข้อนี้)

---

## 9. WASM: wasm-bindgen / wasm-pack — **rustwasm org ถูกปิดจริง แต่โปรเจกต์ไม่ตาย**

- ประกาศ sunset ของ rustwasm org (21 ก.ค. 2025) · wasm-bindgen ย้ายไป org ใหม่ · wasm-pack ไม่ได้อยู่ในรายการที่ถูกโอนตามประกาศ (แต่ภายหลังไปอยู่ org `wasm-bindgen` ดูข้อถัดไป)
  > "In September of 2025 the rustwasm GitHub organization will be archived to cease all activity within the organization."
  > "The wasm-bindgen repository is going to be transferred to a new wasm-bindgen organization with new additional maintainers."
  > "If your use case critically relies on these repositories it is recommended to fork the repository."
  แหล่ง: Sunsetting the rustwasm GitHub org (Inside Rust โดย Alex Crichton) · https://blog.rust-lang.org/inside-rust/2025/07/21/sunsetting-the-rustwasm-github-org · 2025-07-21

- สถานะปัจจุบัน (ธ.ค. 2026): ทั้ง wasm-bindgen และ wasm-pack อยู่ใน GitHub org **`wasm-bindgen`** และยังพัฒนาอยู่ · `crates.io` ชี้ `repository` ของ wasm-pack ไปที่ `github.com/wasm-bindgen/wasm-pack` · repo เดิม `rustwasm/wasm-pack` ตอบ "Moved Permanently" ผ่าน GitHub API
  > crates.io: wasm-pack `max_stable_version 0.15.1`, `repository https://github.com/wasm-bindgen/wasm-pack.git`, `documentation https://wasm-bindgen.github.io/wasm-pack/` · wasm-bindgen `0.2.130`, `repository https://github.com/wasm-bindgen/wasm-bindgen`
  > GitHub API: `wasm-bindgen/wasm-pack` archived=False, pushed_at 2026-12-03 · `wasm-bindgen/wasm-bindgen` archived=False, pushed_at 2026-12-08
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/wasm-pack · https://crates.io/api/v1/crates/wasm-bindgen · GitHub API https://api.github.com/repos/wasm-bindgen/wasm-pack · ดึง 2026-12-08
  [หมายเหตุ: หน้า https://github.com/rustwasm/wasm-pack ที่ WebFetch ดึงได้ไม่แสดงป้ายว่า archived/moved และระบุว่า "maintained by drager" แต่นั่นอาจเป็นหน้าแคช/redirect ยังไม่ใช่สถานะล่าสุด ให้ถือหน้า org `wasm-bindgen` เป็นหลัก]

- ทีม wasm-bindgen ปัจจุบัน
  > "initially developed under the now sunsetted Rust and WebAssembly Working Group" (สรุปจาก WebFetch)
  > Core: daxpedda, Ingvar Stepanyan, Guy Bedford
  แหล่ง: wasm-bindgen team · https://wasm-bindgen.github.io/wasm-bindgen/contributing/team.html · ไม่ระบุวัน · [ประโยคแรกเป็นการถอดความจากสรุปของ WebFetch ไม่ใช่การคัดตรงทั้งประโยค]

- wasm-pack 0.15.1 (2026-10-30) README ยังเป็นเครื่องมือ "build/test/pack/publish" ที่เชื่อม Rust-WASM กับ JS/npm
  > "This tool seeks to be a one-stop shop for building and working with rust- generated WebAssembly that you would like to interop with JavaScript, in the browser or with Node.js."
  > "`new`: Generate a new RustWasm project using a template" / "`build`: Generate an npm wasm pkg from a rustwasm crate"
  แหล่ง: wasm-pack README · https://raw.githubusercontent.com/wasm-bindgen/wasm-pack/master/README.md · master (ไม่ระบุวัน)
  GitHub Release v0.15.1 (2026-10-30): "Add prebuilt Windows ARM binaries to releases" และ "Add `--no-gitignore` flag" (ดึงผ่าน GitHub API)

- Quickstart ของ wasm-pack (หน้าเอกสารบอกว่าเป็นเอกสารที่ยังไม่ publish ฟีเจอร์อาจไม่ตรงรุ่นที่ปล่อย)
  > "Run `wasm-pack new hello-wasm`." / "Run `wasm-pack build --target web`." / "This tool generates files in a `pkg` dir"
  > "Features documented here may not be available in released versions of `wasm-pack`."
  แหล่ง: wasm-pack quickstart · https://wasm-bindgen.github.io/wasm-pack/book/quickstart.html · ไม่ระบุวัน (เนื้อหา WebFetch เป็นการถอดความ ไม่ใช่คัดทั้งหน้า)

- wasm-bindgen hello world (คัดจากเอกสารทางการ; Cargo.toml ในหน้านี้ใช้ `path = "../../"` ของ repo ผู้อ่านจริงต้องใช้ `wasm-bindgen = "0.2"`)
  > ```rust
  > use wasm_bindgen::prelude::*;
  >
  > #[wasm_bindgen]
  > extern "C" {
  >     fn alert(s: &str);
  > }
  >
  > #[wasm_bindgen]
  > pub fn greet(name: &str) {
  >     alert(&format!("Hello, {name}!"));
  > }
  > ```
  > ```toml
  > [lib]
  > crate-type = ["cdylib"]
  > ```
  แหล่ง: wasm-bindgen guide · https://wasm-bindgen.github.io/wasm-bindgen/examples/hello-world.html · ไม่ระบุวัน

- ข้อสรุปสำหรับหนังสือ: "rustwasm ถูกปิด" ≠ "WASM ใน Rust ตาย" · ใช้ `wasm-bindgen` + `wasm-pack` ที่อยู่ org `wasm-bindgen` · อย่าอ้าง URL `rustwasm.github.io` เป็นหลัก · [ข้อสรุปของผู้วิจัยจากข้อเท็จจริง 3 ข้อด้านบน]

### 9.1 เฟรมเวิร์กเว็บ WASM: Leptos / Yew / Dioxus (สั้น ๆ)

- **Leptos**: stable 0.8.23 (2026-10-31) MSRV 1.88; กำลังมี 0.9.0-rc0 (2026-10-15), rc1 (2026-10-31), rc2 (2026-12-04) บน crates.io · ตัวอย่างโค้ดใน README เป็นแบบ `signal(...)` และ `#[component]`
  > ```rust
  > #[component]
  > pub fn SimpleCounter(initial_value: i32) -> impl IntoView {
  >     // create a reactive signal with the initial value
  >     let (value, set_value) = signal(initial_value);
  > ```
  > "The best way to get started with a real Leptos project right now is to use `cargo-leptos` and our starter templates for [Actix](https://github.com/leptos-rs/start) or [Axum](https://github.com/leptos-rs/start-axum)."
  แหล่ง: Leptos README https://raw.githubusercontent.com/leptos-rs/leptos/main/README.md (main ไม่ระบุวัน; โค้ดใน README ใช้ `use leptos::*;` ซึ่งอาจเป็นรูปแบบเก่า — ไม่ได้ตรวจกับ 0.8) · วันที่ปล่อยจาก crates.io/GitHub Releases 2026-12-08 · [อาจล้าสมัย: ถ้า 0.9 stable ออกก่อนพิมพ์]
  README ยังระบุ `rand = { version = "0.8", ... }` และ `getrandom = { version = "0.2", features = ["js"] }` สำหรับ WASM (มีผลต่อกรณีใช้ rand 0.10 ใน WASM)
  > "Make sure getrandom works on wasm by enabling its JS backend"
  แหล่ง: Leptos README (เดียวกัน) · [ผู้วิจัยไม่ได้ตรวจว่า rand 0.10 บน wasm ต้องตั้งค่า getrandom อย่างไร — ยังหาไม่ได้]

- Leptos เริ่มต้นแบบ CSR (Trunk): คำสั่งจาก Leptos Book
  > "cargo install --locked trunk" / "cargo add leptos --features=csr" / "rustup target add wasm32-unknown-unknown"
  > "If you are using Windows, note that `trunk serve --open` may not work."
  แหล่ง: Leptos Book Getting Started · https://book.leptos.dev/getting_started/ · ไม่ระบุวัน

- **Yew**: 0.23.0 (2026-03-10) · README นิยามว่าเป็น "client web app framework"
  > "**Yew** is a modern Rust framework for creating multi-threaded, front-end web apps with WebAssembly."
  แหล่ง: Yew README · https://raw.githubusercontent.com/yewstack/yew/master/README.md · master (ไม่ระบุวัน) · วันที่ปล่อยจาก GitHub Releases (yew-v0.23.0 2026-03-10)

- **Dioxus**: stable 0.7.10 (2026-07-30) · มี 0.8.0-alpha.0 ถึง alpha.4 (alpha.4 = 2026-11-27) · `dioxus-cli` 0.7.11 (2026-11-27) เป็นรุ่น CLI อย่างเดียว
  > "A CLI-only patch release: only `dioxus-cli` is published, and the rest of Dioxus stays at `0.7.10`."
  > "Build for web, desktop, and mobile, and more with a single codebase."
  > "curl -sSL https://dioxus.dev/install.sh | bash" / "cargo binstall dioxus-cli --force" / "cargo install dioxus-cli"
  แหล่ง: GitHub Release v0.7.11 https://github.com/DioxusLabs/dioxus/releases/tag/v0.7.11 · 2026-11-27 (ดึงผ่าน GitHub API) · Dioxus README https://raw.githubusercontent.com/DioxusLabs/dioxus/main/README.md (main ไม่ระบุวัน) · Getting Started https://dioxuslabs.com/learn/0.7/getting_started/ (ไม่ระบุวัน)

- ข้อควรระวัง: Dioxus README ฝั่ง main พูดถึง 0.7 เป็นหลัก แต่ main กำลังเป็น 0.8 (alpha) · ห้ามลอก API จาก main/alpha ลงหนังสือโดยไม่ตรวจกับ 0.7.10 [อนุมานจากหมายเลขเวอร์ชัน + ข้อความ release v0.7.11 ที่ว่า "now that `main` has moved to 0.8"]
  > "so Dioxus 0.7 users keep getting 0.7-compatible components now that `main` has moved to 0.8 (#6160)"
  แหล่ง: GitHub Release v0.7.11 (เดียวกัน)

---

## 10. cargo workspace, Cargo.lock, crates.io, docs.rs, `cargo add`

- `cargo add` มีมาตั้งแต่ **Rust 1.62.0** (30 มิ.ย. 2022)
  > "You can now add new dependencies directly from the command line using `cargo add`."
  > "This command supports specifying features and versions."
  แหล่ง: Announcing Rust 1.62.0 · https://blog.rust-lang.org/2022/06/30/Rust-1.62.0/ · 2022-06-30

- คำอธิบาย/ตัวอย่างจากคู่มือ `cargo add`
  > "This command can add or modify dependencies."
  > "Space or comma separated list of [features to activate]. …"
  > "4. Add support for serializing data structures to json with `derive`s `cargo add serde serde_json -F serde/derive`"
  > "* _crate_`@`_version_: Fetch from a registry with a version constraint of “_version_”"
  แหล่ง: Cargo Book — cargo add · https://doc.rust-lang.org/cargo/commands/cargo-add.html · ไม่ระบุวัน
  [หน้านี้ไม่ได้ระบุว่า `cargo add` เขียนเวอร์ชันแบบไหนลง Cargo.toml เมื่อไม่ระบุ — ยังหาไม่ได้จากหน้านี้ ต้องตรวจเพิ่มด้วยการรันจริง]

- ความหมายของเลขเวอร์ชันใน Cargo.toml (caret เป็นค่าเริ่มต้น)
  > "**Caret requirements** are the default version requirement strategy. This version strategy allows [SemVer](https://semver.org) compatible updates."
  > "`log = "^1.2.3"` is exactly equivalent to `log = "1.2.3"`."
  > `1.2.3  :=  >=1.2.3, <2.0.0` · `0.2.3  :=  >=0.2.3, <0.3.0` · `0.0.3  :=  >=0.0.3, <0.0.4`
  แหล่ง: Cargo Book — Specifying Dependencies · https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html · ไม่ระบุวัน

- ตัวอย่างจากตำรา Rust ทางการเรื่อง `0.10.1` (ตรงกับ rand ที่ตรวจในข้อ 14)
  > "The specifier `0.10.1` is actually shorthand for `^0.10.1`, which means any version that is at least 0.10.1 but below 0.11.0."
  แหล่ง: The Rust Programming Language — ch02 guessing game · https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html · ไม่ระบุวัน

- Workspace
  > "A _workspace_ is a collection of one or more packages, called _workspace members_, that are managed together."
  > "Common commands can run across all workspace members, like `cargo check --workspace`."
  > "All packages share a common `Cargo.lock` file which resides in the _workspace root_."
  > "All packages share a common output directory, which defaults to a directory named `target` in the _workspace root_."
  > ```toml
  > [workspace]
  > members = ["member1", "path/to/member2", "crates/*"]
  > exclude = ["crates/foo", "path/to/other"]
  > ```
  > "Alternatively, a `Cargo.toml` file can be created with a `[workspace]` section but without a `[package]` section. This is called a _virtual manifest_."
  แหล่ง: Cargo Book — Workspaces · https://doc.rust-lang.org/cargo/reference/workspaces.html · ไม่ระบุวัน

- Cargo.lock
  > "`Cargo.lock` contains exact information about your dependencies. It is maintained by Cargo and should not be manually edited."
  > "When in doubt, check `Cargo.lock` into the version control system (e.g. Git)."
  > (Rust Book) "Because the _Cargo.lock_ file is important for reproducible builds, it's often checked into source control with the rest of the code in your project."
  แหล่ง: Cargo Book — Cargo.toml vs Cargo.lock · https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html · ไม่ระบุวัน · Rust Book ch02 (URL ข้อก่อน)
  [หน้า Cargo Book ไม่แยกกรณีแอป/ไลบรารี คำแนะนำเฉพาะ "แอป commit, ไลบรารีไม่ต้อง" ยังไม่ได้เปิดหน้า FAQ ยืนยัน — ยังหาไม่ได้]

- crates.io: การ publish ถาวร และ `cargo yank` ไม่ลบโค้ด (เตือนกรณีเผลออัป secret)
  > "Take care when publishing a crate, because a publish is [generally permanent]. The version can never be overwritten, and the code cannot be deleted."
  > "A yank **does not** delete any code. This feature is not intended for deleting accidentally uploaded secrets, for example. If that happens, you must reset those secrets immediately."
  แหล่ง: Cargo Book — Publishing on crates.io · https://doc.rust-lang.org/cargo/reference/publishing.html · ไม่ระบุวัน

- docs.rs
  > "Docs.rs is an open source documentation host for crates of the Rust Programming Language."
  > "All libraries published to crates.io are documented."
  แหล่ง: docs.rs about · https://docs.rs/about · ไม่ระบุวัน

- `cargo install` — ติดตั้งโปรแกรม (binary) ลงเครื่อง ไม่ใช่เพิ่ม dependency
  > "Only packages which have executable `[[bin]]` or `[[example]]` targets can be installed, and all executables are installed into the installation root’s `bin` folder. By default only binaries, not examples, are installed."
  > "By default, Cargo uses the `Cargo.lock` file included with the package if it is available."
  > "The `--locked` flag does not currently change dependency resolution for `cargo install`. If no `Cargo.lock` is available, using `--locked` emits a warning."
  > ลำดับ install root สุดท้าย: "`$HOME/.cargo`"
  แหล่ง: Cargo Book — cargo install · https://doc.rust-lang.org/cargo/commands/cargo-install.html · ไม่ระบุวัน
  [ที่ติดตั้งเริ่มต้น `$HOME/.cargo/bin` เป็นข้อสรุปจาก "installation root’s `bin` folder" + ค่า root `$HOME/.cargo` ไม่ใช่ประโยคเดียวในหน้า]

---

## 11. ปล่อยไฟล์ binary เดียว: cross-compile, ขนาดไฟล์, static linking

- ขนาดไฟล์: ค่าเริ่มต้นของ `[profile.release]`
  > ```toml
  > [profile.release]
  > opt-level = 3
  > debug = false
  > strip = "none"
  > lto = false
  > panic = 'unwind'
  > codegen-units = 16
  > ```
  แหล่ง: Cargo Book — Profiles · https://doc.rust-lang.org/cargo/reference/profiles.html · ไม่ระบุวัน (คัดย่อ 6 บรรทัดจากรายการเต็ม)

- ความหมายของค่าที่ลดขนาด
  > "`"s"`: optimize for binary size" · "`"z"`: optimize for binary size, but also turn off loop vectorization."
  > "`strip = true` is equivalent to `strip = "symbols"`."
  > "`"abort"`: Terminate the process upon panic."
  แหล่ง: Cargo Book — Profiles (เดียวกัน)

- สูตรลดขนาดจาก min-sized-rust (คัดค่าที่ผู้เขียน repo แนะนำ)
  > `strip = true  # Automatically strip symbols from the binary.` · `opt-level = "z"  # Optimize for size.` · `lto = true` · `codegen-units = 1` · `panic = "abort"`
  > "In some cases the `"s"` level may result in a smaller binary than `"z"`."
  > "The unwinding code, however, does require extra binary size." (panic = "abort" "does have an impact on behavior")
  > "Prior to Rust 1.59" ต้องรัน `strip` เอง (strip ใน Cargo เริ่มที่ 1.59)
  แหล่ง: min-sized-rust · https://github.com/johnthagen/min-sized-rust · ไม่ระบุวัน (หน้า WebFetch ถอดความบางส่วน) · [ไม่พบตัวเลข "ลดไปกี่ %" ในหน้านี้ จึงไม่ใส่ตัวเลขขนาด]

- Rust ลิงก์ C runtime แบบ static ได้ด้วย `crt-static` (ทำให้ exe ไม่ต้องพึ่ง VC++ runtime บน Windows MSVC)
  > "The linkage of the C runtime is configured to respect the `crt-static` target feature."
  > "RUSTFLAGS='-C target-feature=+crt-static' cargo build --target x86_64-pc-windows-msvc"
  > "Typically targets are linked dynamically by default, but there are exceptions which are static by default such as: … `x86_64-unknown-linux-musl`"
  > "It's recommended to inspect the resulting binary to ensure that it's linked as you would expect after the compiler succeeds."
  แหล่ง: The Rust Reference — Linkage · https://doc.rust-lang.org/reference/linkage.html · ไม่ระบุวัน
  [ไวยากรณ์ `RUSTFLAGS='...' cargo` เป็น bash; PowerShell ต้องตั้ง `$env:RUSTFLAGS` — ความรู้ทั่วไปของผู้วิจัย]

- Cross-compile พื้นฐาน: `rustup target add` + `cargo build --target` และต้องมี linker
  > "This is done with the `rustup target add` command."
  > "as in `cargo build --target=arm-linux-androideabi`."
  > "There are typically other tools necessary to cross-compile, particularly a linker."
  แหล่ง: The rustup book — Cross-compilation · https://rust-lang.github.io/rustup/cross-compilation.html · ไม่ระบุวัน

- แพลตฟอร์ม Tier 1 with host tools (หน้า nightly ของ rustc book) — ไม่มี `x86_64-apple-darwin` แล้ว และ musl เป็น Tier 2
  > Tier 1 with host tools: `aarch64-apple-darwin`, `aarch64-pc-windows-msvc`, `aarch64-unknown-linux-gnu`, `i686-unknown-linux-gnu`, `x86_64-pc-windows-gnu`, `x86_64-pc-windows-msvc`, `x86_64-unknown-linux-gnu`
  > "Tier 1 targets can be thought of as "guaranteed to work"."
  > `x86_64-unknown-linux-musl` — Tier 2 with Host Tools: "64-bit Linux with musl 1.2.5"
  > `x86_64-apple-darwin` — Tier 2 with Host Tools: "64-bit macOS (10.12+, Sierra+)"
  แหล่ง: rustc book — Platform Support (nightly) · https://doc.rust-lang.org/nightly/rustc/platform-support.html · ไม่ระบุวัน · [หน้า nightly: รายการอาจต่างจาก stable เล็กน้อย; ข้อความ "ไม่ใช่ Tier 1 แล้ว" เป็นข้อสรุปจากการที่ตารางย้ายไป Tier 2 ไม่ใช่ประโยคประกาศ demote]

- `cross` (cross-rs): cross-compile ผ่าน Docker/Podman
  > ""Zero setup" cross compilation and "cross testing" of Rust crates"
  > "$ cross build --target aarch64-unknown-linux-gnu"
  > "One of these container engines is required. If both are installed, `cross` will default to `docker`."
  แหล่ง: cross-rs/cross README · https://github.com/cross-rs/cross · ไม่ระบุวัน

- เครื่องมือปล่อยไฟล์ (release packaging) ชื่อ **dist** (เดิม cargo-dist)
  > "📦 shippable application packaging"
  > "`dist` (formerly known as `cargo-dist`)."
  แหล่ง: axodotdev/cargo-dist · https://github.com/axodotdev/cargo-dist · ไม่ระบุวัน · [หน้า WebFetch ไม่แสดงรุ่น/วันล่าสุดและป้ายสถานะ จึงยังไม่ยืนยันว่ายังดูแลอยู่]

---

## 12. Tauri (แอปเดสก์ท็อป)

- Tauri stable **2.13.0** (2026-11-28) MSRV 1.92 · Tauri 2.0.0 ออก 2024-10-02
  แหล่ง: crates.io API https://crates.io/api/v1/crates/tauri · GitHub Release `tauri-v2.0.0` (2024-10-02 ผ่าน GitHub API) และ `tauri-v2.13.0` (2026-11-28)

- Tauri คืออะไร และขนาด
  > "Tauri is a framework for building tiny, fast binaries for all major desktop and mobile platforms."
  > "a minimal Tauri app can be less than 600KB in size."
  > "Tauri apps take advantage of the web view already available on every user’s system."
  > "Developers can integrate any frontend framework that compiles to HTML, JavaScript, and CSS"
  แหล่ง: Tauri v2 — What is Tauri · https://v2.tauri.app/start/ · ไม่ระบุวัน · [ผู้ขายรายงานเอง: ตัวเลข 600KB เป็นคำของโปรเจกต์ ไม่ใช่การวัดอิสระ]
  [คำพูดข้างบนเป็นการถอดความจาก WebFetch (ย่อโดยโมเดลเล็ก) เก็บไว้เพราะมีเครื่องหมายคำพูดจากหน้าจริง แต่ควรเปิดหน้าตรวจซ้ำก่อนอ้างตัวอักษรต่อตัวอักษร]

- ข้อกำหนดบน Windows
  > "Tauri uses Microsoft Edge WebView2 to render content on Windows."
  > Microsoft C++ Build Tools ("Desktop development with C++") required; "Tauri is built with Rust and requires it for development."; Node.js "Only if you intend to use a JavaScript frontend framework."
  แหล่ง: Tauri v2 — Prerequisites · https://v2.tauri.app/start/prerequisites/ · ไม่ระบุวัน

- ฟีเจอร์ตาม README ของ repo
  > "Built-in app bundler to create app bundles in formats like `.app`, `.dmg`, `.deb`, `.rpm`, `.AppImage` and Windows installers like `.exe` (via NSIS) and `.msi` (via WiX)."
  > "Windows | 10 and above"
  แหล่ง: Tauri README · https://raw.githubusercontent.com/tauri-apps/tauri/dev/README.md · branch dev (ไม่ระบุวัน)

---

## 13. (เสริม) Rust Book ทางการอัปเดตเป็น rand 0.10 แล้ว

- ตำรา Rust ทางการบท guessing game ใช้ `rand = "0.10.1"` และ `rand::rng().random_range(1..=100)` (ไม่ใช่ `thread_rng`/`gen_range`)
  > ```toml
  > rand = "0.10.1"
  > ```
  > ```rust
  > use rand::prelude::*;
  > let secret_number = rand::rng().random_range(1..=100);
  > ```
  > "Be sure to specify `rand` exactly as we have here, with this version number, or the code examples in this tutorial may not work"
  แหล่ง: The Rust Programming Language, ch02 · https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html · ไม่ระบุวัน (ผ่าน WebFetch สรุปโดยโมเดลเล็ก; โค้ดบรรทัดเป็นการคัดมา)

---

## 14. rand 0.8 → 0.9 → 0.10 (breaking change ที่ AI มักเขียนผิด)

- rand stable 0.10.4 (2026-11-15) MSRV 1.85 · 0.10.0 ออก 2026-02-08 · 0.9.0 ออก 2025-01-27
  แหล่ง: rand CHANGELOG · https://raw.githubusercontent.com/rust-random/rand/master/CHANGELOG.md · หัวข้อ `[0.10.4] — 2026-11-15`, `[0.10.0] - 2026-02-08`, `[0.9.0] - 2025-01-27`

- **0.9.0** เปลี่ยนชื่อฟังก์ชันหลัก (โค้ดเก่า/ที่ AI เขียนจากความรู้เก่าจะคอมไพล์ไม่ผ่าน)
  > "Rename fn `rand::thread_rng()` to `rand::rng()` and remove from the prelude"
  > "Rename fn `Rng::gen` to `random` to avoid conflict with the new `gen` keyword in Rust 2024"
  > "Rename fns `Rng::gen_range` to `random_range`, `gen_bool` to `random_bool`, `gen_ratio` to `random_ratio`"
  > "Rename module `rand::distributions` to `rand::distr`"
  > "Rename distribution `Standard` to `StandardUniform`"
  แหล่ง: rand CHANGELOG หัวข้อ 0.9.0 (เดียวกัน)

- **0.10.0** เปลี่ยนต่อ: เทรต `Rng` → `RngExt` (เพราะ `rand_core` เปลี่ยน `RngCore` → `Rng`), `OsRng` → `SysRng`, ใช้ Edition 2024 + MSRV 1.85, ลบ feature `small_rng`
  > "Rename `Rng` -> `RngExt` as upstream `rand_core` has renamed `RngCore` -> `Rng`"
  > "Rename `os_rng` -> `sys_rng`, `OsRng` -> `SysRng`, `OsError` -> `SysError`"
  > "Use Edition 2024 and MSRV 1.85"
  > "Removed feature `small_rng`"
  แหล่ง: rand CHANGELOG หัวข้อ 0.10.0 (เดียวกัน)

- Quick Start ทางการของ rand 0.10.4 (คัดตรงตัว)
  > ```rust
  > // rand::random() supports many common types:
  > println!("Uniform i8 sample: {}", match rand::random() {
  >     0i8 => "zero",
  >     i if i > 0 => "positive",
  >     _ => "negative",
  > });
  >
  > // Ranged sampling:
  > use std::f32::consts::PI;
  > println!("Angle: {} radians", rand::random_range(-PI..PI));
  > ```
  แหล่ง: rand src/lib.rs · https://raw.githubusercontent.com/rust-random/rand/0.10.4/src/lib.rs · tag 0.10.4 (2026-11-15)

- README ของ rand: เลือก feature ที่เปิดเป็นค่าเริ่มต้น และยืนยันรุ่นปัจจุบัน
  > "Version 0.10 was released in February 2026."
  > "`thread_rng` (implies `std`, `std_rng`, `sys_rng`) enables `rand::rngs::ThreadRng` and `rand::rng()`"
  แหล่ง: rand README · https://raw.githubusercontent.com/rust-random/rand/master/README.md · master (ไม่ระบุวัน)

---

## ข้อควรระวัง / ความเข้าใจผิดที่พบบ่อย

1. **axum:** `/:id` ใช้ไม่ได้แล้วตั้งแต่ 0.8 (panic ตอนเริ่ม) ต้องเขียน `/{id}` และ `/{*rest}` · บทความ/AI เก่าส่วนมากยังเขียนแบบเดิม
2. **axum main ≠ axum ที่ลง crates.io:** README บน `main` พูดถึง 0.9 ที่ยังไม่ปล่อย (เช่น `axum::serve(...).await;` ไม่มี `.unwrap()` ใน README ของ main) · รุ่น 0.8.9 ที่ปล่อยแล้วใช้ `.await.unwrap()` คัดจาก tag เท่านั้น
3. **reqwest 0.13:** `.query()` / `.form()` ต้องเปิด feature `query` / `form` เอง · ค่าเริ่มต้น TLS คือ rustls (aws-lc) ไม่ใช่ native-tls · บน Windows เป็นไปได้ที่ต้องมี NASM (ยังไม่ได้ทดสอบ)
4. **tokio 1.54.0 ถูก yank:** ถ้า lockfile เก่าชี้ 1.54.0 ให้ `cargo update -p tokio` (ข้อสรุป "ให้ cargo update" เป็นความรู้ทั่วไป ไม่ได้อยู่ในแหล่ง)
5. **tokio ต้องเปิด feature:** `#[tokio::main]` ต้องมี `macros` + `rt-multi-thread` (หรือ `full`) ไม่ใช่ติดมากับ crate เปล่า ๆ
6. **clap derive:** ต้อง `cargo add clap --features derive` · README ของ clap เขียนแค่ `cargo add clap` ซึ่งไม่พอสำหรับ `#[derive(Parser)]`
7. **thiserror 2:** ใช้ `thiserror = "2"` (ไม่ใช่ `"1"`) ในโค้ดใหม่ · `{r#type}` ใน format string ต้องเปลี่ยนเป็น `{type}`
8. **tracing-subscriber `fmt::init()`:** อ่าน `RUST_LOG` ได้เมื่อเปิด feature `env-filter` เท่านั้น (ตามโค้ดต้นทาง) · ยังไม่ได้ทดสอบรัน
9. **rand:** `thread_rng()` / `gen_range()` / `Standard` / `OsRng` ใช้ไม่ได้ใน 0.9/0.10 · ชื่อใหม่ `rand::rng()` / `random_range()` / `StandardUniform` / `SysRng` · `Rng` เทรตถูกเปลี่ยนเป็น `RngExt` ใน 0.10 · Rust Book ทางการใช้ 0.10.1 แล้ว
10. **rustwasm org ถูกปิด (ก.ย. 2025) แต่ wasm-bindgen/wasm-pack ยังอยู่** (org ใหม่ `wasm-bindgen`) · wasm-pack มี release 0.15.1 เมื่อ 2026-10-30 · อย่าสรุปว่า "WASM ใน Rust เลิกพัฒนา"
11. **sqlx 0.9 ต้อง Rust 1.94+** และต้องเลือก feature runtime/TLS เอง · มือใหม่ที่ใช้ Rust stable เก่ากว่านั้นจะ build ไม่ผ่าน
12. **Leptos / Dioxus มี pre-release บน crates.io:** Leptos 0.9.0-rc2 (4 ธ.ค. 2026) และ Dioxus 0.8.0-alpha.4 ไม่ใช่ stable · `cargo add leptos` ปกติจะได้ stable (0.8.23) เว้นแต่ระบุ pre-release (ข้อสรุปหลังนี้เป็นพฤติกรรมของ Cargo ที่ผู้วิจัยรู้ ไม่ได้ตรวจกับแหล่งในรอบนี้)
13. **`cargo install` ≠ `cargo add`:** install = ลงโปรแกรม (ต้องมี `[[bin]]`), add = ใส่ dependency
14. **Windows + bundled SQLite / aws-lc:** ต้องมี C compiler (MSVC Build Tools) ซึ่ง Tauri ก็บังคับ ("Desktop development with C++") · แนะนำให้บทติดตั้งของหนังสือพูดถึง MSVC Build Tools ครั้งเดียวให้ครอบคลุม
15. **sqlx ไม่รับงานที่ Claude Code เขียนเป็นหลัก:** ถ้าหนังสือสอนให้ผู้อ่านส่ง PR ไปโปรเจกต์โอเพนซอร์ส ควรเตือนให้อ่านนโยบาย AI ของโปรเจกต์นั้นก่อน (sqlx 0.9.1 มีไฟล์ `AI_POLICY.md`)

## ยังหาไม่ได้ / ยังไม่ได้ตรวจ

- **ยังไม่ได้คอมไพล์/รันโค้ดใด ๆ** (ไม่มี Rust บนเครื่อง) ทุกตัวอย่างเป็นการคัดจากเอกสาร ต้องให้ผู้เขียนหนังสือรันกับ Rust 1.100.x ก่อนตีพิมพ์
- ขนาดไฟล์ binary จริง (เช่น hello world / axum app ก่อน-หลังตั้ง `strip`, `lto`) — ไม่มีตัวเลขในแหล่งที่เปิด และห้ามประมาณเอง ถ้าจะใส่ต้องวัดจริงด้วย `cargo build --release` แล้วดูขนาดไฟล์
- ไม่ได้ยืนยันว่า `cargo add` เขียน version string แบบไหนลง Cargo.toml เมื่อไม่ระบุเวอร์ชัน (หน้า cargo-add ไม่บอก)
- ไม่ได้เปิดหน้า Cargo FAQ "Why have Cargo.lock in version control?" จึงยังไม่มีประโยคทางการที่แยก "แอป commit / ไลบรารีไม่ต้อง"
- MSRV ของ env_logger, wasm-bindgen, wasm-pack, yew ไม่ได้ดึง
- การตั้งค่า `getrandom` สำหรับ rand 0.10 บน `wasm32-unknown-unknown` ยังไม่ตรวจ (README ของ Leptos ยังอ้าง rand 0.8 / getrandom 0.2)
- ความเข้ากันของโค้ด README ของ Leptos (`use leptos::*;`) กับ 0.8.23 ยังไม่ตรวจ ส่วน 0.9 ยังเป็น rc
- ตัวอย่างโค้ดของ Yew/Dioxus/Leptos ที่ "ใช้ได้จริงกับรุ่น stable" ไม่ได้คัดมาเต็ม (ตามโจทย์ให้สั้น)
- รุ่นล่าสุดของ cross-rs และ dist (cargo-dist) และสถานะการดูแล: หน้า WebFetch ไม่แสดง release
- ข้อมูล "wasm-pack ถูกโอนจาก rustwasm ไป wasm-bindgen เมื่อไหร่" ไม่พบประกาศตรงตัว (พบแค่ผลลัพธ์จาก crates.io/GitHub API) · หน้า GitHub `rustwasm/wasm-pack` ที่ WebFetch ได้ก็ไม่แสดงป้ายย้าย
- ไม่ได้ตรวจ Tauri 2.13 โค้ดเริ่มต้นจริง (`create-tauri-app`) ว่าโครงสร้างโปรเจกต์ล่าสุดเป็นอย่างไร
- พฤติกรรม PowerShell (`$env:RUST_LOG`, `$env:RUSTFLAGS`) ไม่ได้ตรวจกับเอกสารทางการ

## เครื่องมือที่ใช้ในรอบนี้
WebFetch (~30 ครั้ง) · WebSearch 2 ครั้ง (จากโควตา 20) · Bash (curl ไปยัง crates.io API, raw.githubusercontent.com, GitHub REST API, static.rust-lang.org) · Read · Write · ไม่ใช้ subagent ไม่ใช้เครื่องมือเสียเงิน
