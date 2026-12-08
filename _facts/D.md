# ข้อเท็จจริงจาก D-cases.md (คลังเคสจริง)

## ทั่วไป
- ค้นคว้า 8 ธ.ค. 2026 ทุก URL เปิดจริงแล้ว ประโยคต้นฉบับคือท่อนสั้นที่เครื่องมือคืนมา ตัวเลขที่จะขึ้นหน้าปกหรือข้อความเด่นให้ Bintz เปิดหน้าจริงเทียบอีกรอบ
- ตัวเลขประสิทธิภาพทุกตัวเป็นของบริษัทเอง วัดกับระบบเดิมของตัวเองที่ถูกเขียนใหม่ ไม่ใช่ benchmark ระหว่างภาษา
- เทียบกับ `_verified-main.md` แล้วไม่มีข้อขัดกัน (ไฟล์นั้นมีเฉพาะ Stack Overflow 2026 กับเวอร์ชัน rustc ซึ่งไฟล์นี้ไม่มี) ไม่ได้แก้ข้อใด ตัวเลข Stack Overflow ใช้จาก `_verified-main.md` เท่านั้น

## ch01
- **Microsoft: ราว 70% ของช่องโหว่ที่ออก CVE ทุกปีเป็นปัญหา memory safety** > "~70% of the vulnerabilities Microsoft assigns a CVE each year continue to be memory safety issues" แหล่ง: MSRC "We need a safer systems programming language" · https://www.microsoft.com/en-us/msrc/blog/2019/07/we-need-a-safer-systems-programming-language · 18 ก.ค. 2019 [อาจล้าสมัย: เป็น caption รูป ตัวเลขปี 2019]
- **Android: ช่องโหว่ memory safety ลดจาก 76% (2019) เหลือ 24% (2024)** > "Memory safety issues, which accounted for 76% of Android vulnerabilities in 2019, and are currently 24% in 2024" แหล่ง: Google Security Blog · https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html · 25 ก.ย. 2024 [ผู้ขายรายงานเอง]
- **Android ปี 2025: ต่ำกว่า 20% เป็นครั้งแรก, Rust 0.2 ต่อล้านบรรทัด เทียบ C/C++ ราว 1,000** > "memory safety vulnerabilities falling below 20%" / "our estimated vulnerability density for Rust is 0.2 vuln per 1 million lines (MLOC)." / "a density of closer to 1,000 memory safety vulnerabilities per MLOC" แหล่ง: Google "Rust in Android: move fast and fix things" · https://blog.google/security/rust-in-android-move-fast-fix-things/ · 13 พ.ย. 2025 [ผู้ขายรายงานเอง] [แหล่งเดียว] ระวัง: 0.2 คือช่องโหว่ 1 รายการจากโค้ด Rust ราว 5 ล้านบรรทัด ห้ามเขียนว่า Rust ไม่มีช่องโหว่
- **ข้อเสีย: คอมไพล์ช้า** > "Slow build speeds were by far the #1 reported challenge" แหล่ง: Google Open Source Blog · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html · 27 มิ.ย. 2023 [อาจล้าสมัย: ผลสำรวจปี 2022] / > "Perhaps unsurprisingly, slow compilation was at the top of the list, as it seems to be a perennial concern of Rust users." แหล่ง: Rust Blog "2024 State of Rust Survey Results" · https://blog.rust-lang.org/2025/02/13/2024-State-Of-Rust-Survey-results/ · 13 ก.พ. 2025 [ผู้ตอบเลือกมาเอง ไม่ใช่ตัวแทนนักพัฒนาทั้งหมด]

## ch02
- **Turbopack (Next.js) เขียนด้วย Rust และเป็น bundler ค่าเริ่มต้น (เครื่องมือที่ผู้อ่านอาจใช้อยู่โดยไม่รู้)** > "Turbopack is an **incremental bundler** optimized for JavaScript and TypeScript, written in Rust, and built into **Next.js**." / "Turbopack is now the **default bundler** in Next.js." แหล่ง: Next.js docs · https://nextjs.org/docs/app/api-reference/turbopack · lastUpdated 25 พ.ย. 2026
- **Zed editor สร้างด้วย Rust** > "Zed is a next-generation editor built in Rust" แหล่ง: https://zed.dev/llms.txt · ดึง 8 ธ.ค. 2026 ระวัง: README บน GitHub ไม่ได้เขียนคำว่า Rust
- (ripgrep, uv, Ruff อยู่ ch14 ใช้ได้ใน ch02 ด้วย)

## ch03
- **Google สำรวจพนักงาน: เวลาที่เริ่มทำงานได้ผลด้วย Rust** > "a third of respondents become as productive using Rust as other languages in two months or less." / "Within four months, that number increased to over 50%." แหล่ง: Google Open Source Blog "Rust fact vs. fiction" · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html · 27 มิ.ย. 2023 [ผู้ขายรายงานเอง] ระวัง: ความรู้สึกของผู้ตอบแบบสอบถามปี 2022 ไม่ใช่การวัดด้วยเครื่องมือ บทความเดียวกันจัดข่าวลือ "Rust takes more than 6 months to learn" เป็น "Debunked" (ชื่อหัวข้อ ไม่มีประโยคคัด)

## ch04
- **npm เขียนบริการ authorization ใหม่ 3 ภาษา Rust ใช้เวลานานสุด (เหตุผลที่ช่วงแรกต้องมีผู้ช่วยสอน)** > "the rewrite in Node.js took just one hour." / "Go required two days" / "it took a whole week to rewrite it in Rust" แหล่ง: InfoQ · https://www.infoq.com/news/2019/03/rust-npm-performance/ · 10 มี.ค. 2019 [แหล่งรอง: ต้นฉบับ PDF เปิดไม่ได้] [อาจล้าสมัย: 2019] ผู้เขียนข่าวระบุเหตุผลว่า learning curve ชัน
- หมายเหตุ: ไฟล์นี้ไม่มีเคสเรื่อง Claude/AI ตรง ๆ เคสหมวด Claude ให้หาจากไฟล์ research อื่น

## ch05
- **Volvo EX90 / Polestar 3 ใช้ Rust ใน ECU จัดการไฟ 12 โวลต์ (ไม่ใช่ safety-critical, ใช้ Arm Cortex-M)** > "EX90s and Polestar 3s are rolling off the assembly line that would not work without their Rust components." / "It was not classified as a safety-critical component" แหล่ง: Tweede golf · https://tweedegolf.nl/en/blog/137/rust-is-rolling-off-the-volvo-assembly-line/ · 7 ต.ค. 2024 [แหล่งรอง: บล็อกบริษัทที่ปรึกษา ไม่ใช่ Volvo เอง] [แหล่งเดียว]
- หมายเหตุ: ไม่มีเคสเรื่อง overflow ในไฟล์นี้ ใช้เคสนี้เป็นเคสการใช้ Rust ทั่วไปตามที่โครงบทอนุญาต

## ch06
- **AWS อ้างงานวิจัยพลังงาน: C และ Rust ประหยัดพลังงานกว่าภาษาอื่น** > "C and Rust significantly outperformed other languages in energy efficiency." / "In fact, they were roughly 50% more efficient than Java and 98% more efficient than Python." แหล่ง: AWS Open Source Blog · https://aws.amazon.com/blogs/opensource/sustainability-with-rust/ · 11 ก.พ. 2022 [ผู้ขายรายงานเอง] [แหล่งเดียว] ระวัง: บล็อกไม่ระบุชื่องานวิจัยในส่วนที่ดึงมา เคสนี้ฟิตกับเกมทายเลขอ่อน เล่าสั้นเป็นข้อสังเกตเรื่องประสิทธิภาพ

## ch07
- **Discord ย้าย Read States จาก Go เป็น Rust เพราะ latency spike จาก garbage collector** > "After digging through the Go source code, we learned that Go will force a garbage collection run every 2 minutes at minimum." / "The latency of the Rust version was just as good as Go's and had no latency spikes!" / "we were able to beat Go on every single performance metric." แหล่ง: Discord Blog · https://discord.com/blog/why-discord-is-switching-from-go-to-rust · 4 ก.พ. 2020 [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2020, Go GC ปรับปรุงไปมากแล้ว ห้ามสรุปว่า Go ช้ากว่า Rust โดยทั่วไป]
- **MSRC: Rust ทำให้ปัญหา memory safety เขียนออกมาไม่ได้** > "Rust is completely memory safe, meaning that the issues we illustrated in the previous post are impossible to express." แหล่ง: MSRC "Why Rust for safe systems programming" · https://www.microsoft.com/en-us/msrc/blog/2019/07/why-rust-for-safe-systems-programming · 22 ก.ค. 2019 [อาจล้าสมัย: 2019] ระวัง: หมายถึง safe Rust เท่านั้น ต้องเล่าคู่ unsafe (ch17)

## ch08
- **Android: โค้ด Rust ถูก rollback น้อยกว่า C++ และรีวิวเร็วกว่า** > "For medium and large changes, the rollback rate of Rust changes in Android is ~4x lower than C++." / "Rust changes currently spend about 25% less time in code review compared to C++." แหล่ง: Google · https://blog.google/security/rust-in-android-move-fast-fix-things/ · 13 พ.ย. 2025 [ผู้ขายรายงานเอง] [แหล่งเดียว] ระวัง: เฉพาะการเปลี่ยนขนาด medium/large ไม่ได้ควบคุมความยากของงาน (ใช้ได้ใน ch17 ด้วย)

## ch09
- **Dropbox Nucleus: เก็บเงื่อนไขซับซ้อนไว้ในระบบชนิดข้อมูลให้คอมไพเลอร์ตรวจ** > "More than performance, its ergonomics and focus on correctness has helped us tame sync's complexity." / "We can encode complex invariants about our system in the type system and have the compiler check them for us." แหล่ง: Dropbox Tech Blog · https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine · 9 มี.ค. 2020 [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2020] (ใช้ได้ใน ch12 ด้วย)
- หมายเหตุ: คำพูดเรื่อง null "billion dollar mistake" ไม่มีในไฟล์นี้ ห้ามอ้าง

## ch10
- **Cloudflare ล่ม 18 พ.ย. 2025: panic จาก `Result::unwrap()` บน `Err` (เคสหลัก)** > "On 18 November 2025 at 11:20 UTC (all times in this blog are UTC)" / "the query above started returning "duplicates" of columns" / "Currently that limit is set to 200, well above our current use of ~60 features." / "thread fl2_worker_thread panicked: called Result::unwrap() on an Err value" แหล่ง: Cloudflare Blog · https://blog.cloudflare.com/18-november-2025-outage/ · 18 พ.ย. 2025 [เปิด postmortem ทางการแล้ว; metadata ระบุ dateModified ภายหลัง 2026-07-17 ตรวจอีกรอบก่อนพิมพ์] (ตัวโค้ด Rust ในโพสต์เป็นรูปภาพ ดึงข้อความไม่ได้ โพสต์เรียกว่า "unhandled error")
- **วิธีเล่า:** postmortem ไม่ได้ระบุว่าความผิดอยู่ที่ Rust ต้นเหตุคือการเปลี่ยนสิทธิ์ฐานข้อมูลที่ทำให้ไฟล์ config ใหญ่เกิน 200 features ใช้เป็นบทเรียน "อย่า unwrap ข้อมูลที่ควบคุมไม่ได้ ต้องจัดการ Err" (ความเห็นของผู้ค้นคว้า)
- **Check Point: บั๊กในโค้ด Rust ของ Windows kernel (GDI) ทำเครื่องล่มด้วย panic ไม่ใช่ memory corruption** > "the system crashes when the v109 index exceeds the allowed v86 range" / "a failed security check triggered a deliberate kernel panic" แหล่ง: Check Point Research · https://research.checkpoint.com/2025/denial-of-fuzzing-rust-in-the-windows-kernel/ · 16 ต.ค. 2025 [แหล่งเดียว] (ใช้ได้ใน ch11 เรื่อง index ด้วย)

## ch11
- **Polars: query engine วิเคราะห์ข้อมูล เขียนด้วย Rust** > "Polars is an analytical query engine written in Rust." แหล่ง: https://github.com/pola-rs/polars · ดึง 8 ธ.ค. 2026

## ch12
- **Google: ผู้ตอบ 85% มั่นใจว่าโค้ด Rust ของตนถูกต้อง** > "an overwhelming 85% of respondents are confident that their Rust code is correct." / "we've seen no data to indicate that there is any productivity penalty for Rust" แหล่ง: Google Open Source Blog · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html · 27 มิ.ย. 2023 [ผู้ขายรายงานเอง] ระวัง: เป็นความมั่นใจที่ผู้ตอบรายงาน ไม่ใช่การนับบั๊ก
- (Dropbox ใน ch09 เรื่อง encode invariants ด้วย type system ใช้ได้ใน ch12 ด้วย)

## ch13
- **1Password 8 เขียน shared backend library ด้วย Rust ใช้ร่วมหลายแพลตฟอร์ม** > "we chose to write our shared backend library in Rust, a systems language known for its performance" / "It also ticked all the boxes for the platforms to which we were planning to deploy" แหล่ง: 1Password Blog · https://1password.com/blog/1password-8-the-story-so-far · 12 ส.ค. 2021 [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2021]

## ch14
- **ripgrep ค้นข้อความในไฟล์ เขียนด้วย Rust** > "ripgrep is a line-oriented search tool that recursively searches the current directory for a regex pattern." / "ripgrep is written in Rust, so you'll need to grab a Rust installation in order to compile it." แหล่ง: https://github.com/BurntSushi/ripgrep · ดึง 8 ธ.ค. 2026
- **uv และ Ruff ของ Astral เขียนด้วย Rust** > "An extremely fast Python package and project manager, written in Rust." / "An extremely fast Python linter and code formatter, written in Rust." แหล่ง: https://github.com/astral-sh/uv และ https://github.com/astral-sh/ruff · ดึง 8 ธ.ค. 2026 [ผู้ขายรายงานเอง สำหรับตัวเลขความเร็ว; ตัวเลข "10-100x faster" ของ uv เป็นการสรุปของเครื่องมือ ไม่ใช่ประโยคตรง]

## ch15
- **Firefox Stylo: Rust ให้ CSS engine ทำงานขนานหลาย core โดยตรวจ data race ล่วงหน้า** > "With Rust, you can statically verify that you don't have data races." / "It takes advantage of modern hardware, parallelizing the work across all of the cores in your machine." แหล่ง: Mozilla Hacks · https://hacks.mozilla.org/2017/08/inside-a-super-fast-css-engine-quantum-css-aka-stylo/ · 22 ส.ค. 2017 [อาจล้าสมัย: 2017] (ใช้ได้ใน ch08 ด้วย)
- **Deno สร้างบน V8, Rust และ Tokio** > "It's built on V8, Rust, and Tokio." แหล่ง: https://github.com/denoland/deno · ดึง 8 ธ.ค. 2026
- **Async ยากจริง ชุมชนยอมรับเอง** > "Despite async Rust's popularity, using async I/O makes Rust significantly harder to use." / "Async Rust is Rust on hard mode." (ระบุเป็นคำพูดของ "one Rust user" ไม่ระบุชื่อ) แหล่ง: Rust Project Goals 2025H1 · https://goals.rust-lang.org/2025h1/async.html · 2025 [อาจล้าสมัย: async closures เพิ่มหลังจากนั้น]

## ch16
- **Cloudflare Pingora: proxy ใหม่ด้วย Rust แทน NGINX** > "a new HTTP proxy we've built in-house using Rust that serves over 1 trillion requests a day" / "Pingora consumes about 70% less CPU and 67% less memory compared to our old service with the same traffic load." แหล่ง: Cloudflare Blog · https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/ · 14 ก.ย. 2022 [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2022]
- **Figma เขียน multiplayer server ใหม่ด้วย Rust เพราะ latency ไม่คงที่** > "The main problem with the old server was the unpredictable latency spikes during syncing." / "We decided to fix this by rewriting it in Rust." / "serialization time is now over 10x faster" แหล่ง: Figma Blog · https://www.figma.com/blog/rust-in-production-at-figma/ · 2 พ.ค. 2018 [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2018]

## ch17
- **Microsoft ยอมรับว่ายังต้องเขียน unsafe Rust จำนวนมากใน Windows driver** > "We believe that memory-safe languages such as Rust represent the future of secure software engineering." / "it still requires writing significant amounts of unsafe Rust." แหล่ง: Microsoft Tech Community · https://techcommunity.microsoft.com/blog/windowsdriverdev/towards-rust-in-windows-drivers/4449718 · 2 ก.ย. 2025 (อัปเดต 14 พ.ย. 2025)
- **Android: โค้ดราว 4% อยู่ใน `unsafe{}`** > "the approximately 4% of code written within `unsafe{}` blocks" แหล่ง: Google · https://blog.google/security/rust-in-android-move-fast-fix-things/ · 13 พ.ย. 2025 [ผู้ขายรายงานเอง] [แหล่งเดียว]
- หมายเหตุ: ไฟล์นี้ไม่มีเคส AI เขียน Rust ประเด็น "AI เขียน unsafe ต้องอ่าน diff" เป็นความเห็นของผู้เขียนเล่ม ไม่ใช่ข้อเท็จจริงจากแหล่งเหล่านี้ (rollback/รีวิวใน ch08 ใช้ได้ใน ch17 ด้วย)

## ch18
- **Grab เขียน Counter Service ใหม่จาก Go เป็น Rust ประหยัด infrastructure แต่ไม่ใช่ไม่มีข้อเสีย (บริษัทอาเซียน)** > "resulted in 70% infrastructure savings at a similar performance, but was not without its pitfalls." / "the P99 latency is similar (or perhaps even slightly worse)" แหล่ง: Grab Engineering Blog · https://engineering.grab.com/counter-service-how-we-rewrote-it-in-rust · 20 มิ.ย. 2025 [ผู้ขายรายงานเอง] [ขัดกัน: บทความเดียวกันมี "70% savings" (บทคัดย่อ), "80% cheaper" (หัวข้อ Evaluating the worth) และ "~20% of the resources" (หัวข้อ Impact)] ให้เขียน "ประมาณ 70%" ตามบทคัดย่อและบอกว่ามีหลายตัวเลข ฟิตกับ ch18 เฉพาะประเด็นค่าใช้จ่าย ไม่เกี่ยวกับ Claude API (ใช้ได้ใน ch16 ด้วย)

## ch20
- **Linux kernel: Maintainers Summit ธ.ค. 2025 เห็นพ้องว่า Rust ไม่ใช่ของทดลองอีกแล้ว** > "The consensus among the assembled developers is that Rust in the kernel is no longer experimental" / "it is now a core part of the kernel and is here to stay." แหล่ง: LWN.net · https://lwn.net/Articles/1049831/ · 10 ธ.ค. 2025 [ยังหาไม่ได้: สถานะ 2026 ล่าสุด] และ patch "rust: conclude the Rust experiment" > "The Rust support was merged in v6.1 into mainline in order to help determine whether Rust as a language" แหล่ง: Miguel Ojeda, LKML · https://lkml.iu.edu/hypermail/linux/kernel/2512.1/06411.html · 12 ธ.ค. 2025 [เป็น patch ที่ส่งเสนอ ไม่ได้ยืนยันว่า merge]
- **Ferrocene: toolchain Rust ที่ผ่านการรับรองมาตรฐานความปลอดภัย** > "a qualified toolchain for ISO 26262 (ASIL D), IEC 61508 (SIL 3 with support for customer certification toward SIL 4)." แหล่ง: https://ferrocene.dev/ · ดึง 8 ธ.ค. 2026 [ผู้ขายรายงานเอง] [ขัดกัน: README บน GitHub เคยระบุ SIL 4 ใช้ตัวเลขจาก ferrocene.dev] ห้ามเขียนว่ารับรอง SIL 4 (ใช้ได้ใน ch03 ส่วน toolchain)
- **Microsoft Surface ส่งเครื่อง Copilot+ PC ที่ใช้ driver เขียนด้วย Rust** > "Surface has now shipped several Copilot+ PCs with drivers written in Rust" แหล่ง: Microsoft Tech Community · https://techcommunity.microsoft.com/blog/SurfaceITPro/safer-drivers-stronger-devices/4431411 · 24 ก.ค. 2025 [ผู้ขายรายงานเอง]
- **Tauri สร้างแอปเดสก์ท็อป/มือถือด้วย Rust** > "This means that a minimal Tauri app can be less than 600KB in size." แหล่ง: Tauri v2 docs · https://v2.tauri.app/start/ · ดึง 8 ธ.ค. 2026 [ผู้ขายรายงานเอง สำหรับตัวเลขขนาด]
- **Google: ใช้ความพยายามน้อยลงเกิน 2 เท่าเทียบกับ C++ (Lars Bergstrom)** > "In every case we've seen a decrease by more than 2x in the amount of effort required to both build the services in Rust." แหล่ง: The Register · https://www.theregister.com/2024/03/31/rust_google_c · 31 มี.ค. 2024 [แหล่งรอง: ไม่ได้เปิดสไลด์/วิดีโอต้นฉบับ] [ผู้ขายรายงานเอง] ระวัง: ไม่ใช่การทดลองควบคุม ใช้ในเช็กลิสต์ประเมินทีมได้ ต้องบอกที่มา
- **ONCD (ทำเนียบขาว) ก.พ. 2024 เรียกร้องให้ใช้ภาษา memory safe โดยไม่ระบุชื่อ Rust** > "Using memory safe programming languages can eliminate most memory safety errors." แหล่ง: ONCD Memory Safety Fact Sheet · https://bidenwhitehouse.archives.gov/oncd/briefing-room/2024/02/26/memory-safety-fact-sheet · 26 ก.พ. 2024 [อาจล้าสมัย: เว็บ archive ของรัฐบาลชุดก่อน] ต้องเขียนว่า "แนะนำภาษา memory safe" ห้ามเขียนว่าแนะนำ Rust

## บทที่ยังไม่มีเคส
- **ch19 (MCP server):** ไม่มีเคสเรื่อง MCP, Claude หรือเครื่องมือให้ AI เรียกในไฟล์นี้เลย ไม่ยัดเคสที่ไม่เกี่ยว ให้หาจากไฟล์ research หมวด Claude/MCP

## ข้อควรระวังที่ writer ต้องรู้
- ห้ามเขียน "ทำเนียบขาวสั่งใช้ Rust" (ONCD พูดแต่ "memory safe languages" และเป็นการแนะนำ) · ห้ามสรุปว่า Go ช้ากว่า Rust จากเคส Discord · ตัวเลข "เร็วขึ้นกี่เท่า" ไม่ใช่ benchmark ระหว่างภาษา · ผลสำรวจ Rust Survey ผู้ตอบเลือกมาเอง (92% ของผู้ตอบปี 2024 เป็นผู้ใช้ Rust ไม่ได้แปลว่านักพัฒนาทั่วไปใช้ Rust) · Linux เขียนเป็น "Maintainers Summit ธ.ค. 2025 เห็นพ้อง" พร้อมวันที่
- ห้ามเขียน "Cloudflare ล่มเพราะ Rust" · ห้ามเขียน "Rust ไม่มีช่องโหว่" (Android 0.2 ต่อ MLOC คือ 1 รายการจากราว 5 ล้านบรรทัด, โค้ดราว 4% เป็น unsafe, Microsoft ต้องเขียน unsafe มาก, Check Point พบบั๊กใน Rust ของ Windows kernel)

## ห้ามใช้ / ยังไม่ยืนยัน
- ข้อความว่ารายงาน ONCD ฉบับเต็ม (PDF) ระบุ Rust: เปิดอ่านไม่ได้ ยังไม่มีหลักฐาน
- Check Point: Microsoft จัดความรุนแรงปานกลางและแก้แล้ว มิ.ย. 2025 มาจากข่าวรอง ไม่ได้เปิดต้นฉบับ
- Bergstrom: ทีมย้ายจาก Go เป็น Rust ใช้เวลา 2 ถึง 4 เดือน (ผลค้นหา ไม่ได้เปิดต้นฉบับ) · Stylo: ข้อมูลว่า Mozilla เคยทำขนานด้วย C++ ล้มเหลว 2 ครั้ง ไม่อยู่ในหน้าที่ดึง · LWN/ข่าวรองว่า GCC บางการตั้งค่ายังทดลอง: ไม่ได้เปิดต้นฉบับ
- บริษัทไทยที่ใช้ Rust ใน production: ค้น 3 ครั้งไม่พบแหล่งยืนยัน ห้ามเขียนว่ามี · ชุมชน Rust ไทยที่ยืนยันได้ ยังหาไม่ได้ · dev.events (meetup กรุงเทพ) หน้า error ไม่ใช้ · บทความ Vee Satayamas เป็นความเห็นส่วนตัว ไม่ใช่เคสบริษัท
- Agoda feature store (Medium 403) เปิดไม่ได้ · Windows Insider post เรื่อง `win32kbase_rs.sys` ไม่ได้เปิดต้นฉบับ
- โพสต์ "What we heard about Rust's challenges" (blog.rust-lang.org, 20 มี.ค. 2026) ถูกถอนเพราะร่างด้วย LLM ห้ามใช้เป็นแหล่งอ้างอิง

## แหล่งทั้งหมด (สำหรับรายการอ้างอิงท้ายเล่ม)
- We need a safer systems programming language · MSRC Blog · 18 ก.ค. 2019 · https://www.microsoft.com/en-us/msrc/blog/2019/07/we-need-a-safer-systems-programming-language
- Why Rust for safe systems programming · MSRC · 22 ก.ค. 2019 · https://www.microsoft.com/en-us/msrc/blog/2019/07/why-rust-for-safe-systems-programming
- Safer drivers, stronger devices · Microsoft Tech Community · 24 ก.ค. 2025 · https://techcommunity.microsoft.com/blog/SurfaceITPro/safer-drivers-stronger-devices/4431411
- Towards Rust in Windows Drivers · Microsoft Tech Community · 2 ก.ย. 2025 · https://techcommunity.microsoft.com/blog/windowsdriverdev/towards-rust-in-windows-drivers/4449718
- Denial of Fuzzing: Rust in the Windows Kernel · Check Point Research · 16 ต.ค. 2025 · https://research.checkpoint.com/2025/denial-of-fuzzing-rust-in-the-windows-kernel/
- Eliminating Memory Safety Vulnerabilities at the Source · Google Security Blog · 25 ก.ย. 2024 · https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html
- Rust in Android: move fast and fix things · Google · 13 พ.ย. 2025 · https://blog.google/security/rust-in-android-move-fast-fix-things/
- Rust fact vs. fiction: 5 Insights from Google's Rust journey in 2022 · Google Open Source Blog · 27 มิ.ย. 2023 · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html
- Google Rust productivity (Lars Bergstrom) · The Register · 31 มี.ค. 2024 · https://www.theregister.com/2024/03/31/rust_google_c
- Memory Safety Fact Sheet · ONCD (whitehouse.gov archive) · 26 ก.พ. 2024 · https://bidenwhitehouse.archives.gov/oncd/briefing-room/2024/02/26/memory-safety-fact-sheet
- [PATCH] rust: conclude the Rust experiment · Miguel Ojeda, LKML · 12 ธ.ค. 2025 · https://lkml.iu.edu/hypermail/linux/kernel/2512.1/06411.html
- Maintainers Summit report · LWN.net · 10 ธ.ค. 2025 · https://lwn.net/Articles/1049831/
- Inside a super fast CSS engine: Quantum CSS (aka Stylo) · Mozilla Hacks · 22 ส.ค. 2017 · https://hacks.mozilla.org/2017/08/inside-a-super-fast-css-engine-quantum-css-aka-stylo/
- Sustainability with Rust · AWS Open Source Blog · 11 ก.พ. 2022 · https://aws.amazon.com/blogs/opensource/sustainability-with-rust/
- How we built Pingora · Cloudflare Blog · 14 ก.ย. 2022 · https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/
- Cloudflare outage on November 18, 2025 · Cloudflare Blog · 18 พ.ย. 2025 · https://blog.cloudflare.com/18-november-2025-outage/
- Why Discord is switching from Go to Rust · Discord Blog · 4 ก.พ. 2020 · https://discord.com/blog/why-discord-is-switching-from-go-to-rust
- Rust in production at Figma · Figma Blog · 2 พ.ค. 2018 · https://www.figma.com/blog/rust-in-production-at-figma/
- Rewriting the heart of our sync engine · Dropbox Tech Blog · 9 มี.ค. 2020 · https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine
- npm Rust case study · InfoQ · 10 มี.ค. 2019 · https://www.infoq.com/news/2019/03/rust-npm-performance/
- 1Password 8: The Story So Far · 1Password Blog · 12 ส.ค. 2021 · https://1password.com/blog/1password-8-the-story-so-far
- Counter Service: How we rewrote it in Rust · Grab Engineering Blog · 20 มิ.ย. 2025 · https://engineering.grab.com/counter-service-how-we-rewrote-it-in-rust
- Rust is rolling off the Volvo assembly line · Tweede golf · 7 ต.ค. 2024 · https://tweedegolf.nl/en/blog/137/rust-is-rolling-off-the-volvo-assembly-line/
- 2024 State of Rust Survey Results · Rust Blog · 13 ก.พ. 2025 · https://blog.rust-lang.org/2025/02/13/2024-State-Of-Rust-Survey-results/
- Rust Project Goals 2025H1: async · rust-lang.org · 2025 · https://goals.rust-lang.org/2025h1/async.html
- ripgrep · GitHub · https://github.com/BurntSushi/ripgrep
- uv · Astral · https://github.com/astral-sh/uv · Ruff · Astral · https://github.com/astral-sh/ruff
- Deno · GitHub · https://github.com/denoland/deno
- Polars · GitHub · https://github.com/pola-rs/polars
- Zed · https://zed.dev/llms.txt
- Tauri v2 docs · https://v2.tauri.app/start/
- Turbopack · Next.js docs · lastUpdated 25 พ.ย. 2026 · https://nextjs.org/docs/app/api-reference/turbopack
- Ferrocene · https://ferrocene.dev/
