# D. เคสจริงและเหตุผลที่โลกหันมาใช้ Rust

ผู้ค้นคว้า: research agent D · วันที่ค้นคว้า: 8 ธ.ค. 2026 · WebSearch ใช้ 16/20 ครั้ง · ไม่แตก subagent · ไม่ใช้เครื่องมือเสียเงิน

**หมายเหตุวิธีตรวจ (อ่านก่อน):**
- ทุก URL ด้านล่างเปิดด้วย WebFetch จริง ประโยคในเครื่องหมายคำพูดคือข้อความที่ WebFetch คืนมาว่าเป็นประโยคต้นฉบับ (เครื่องมือจำกัดความยาวคำพูดต่อประโยค ~125 ตัวอักษร จึงเป็นท่อน/ประโยคสั้น) **ก่อนลงพิมพ์ ควรให้ Bintz เปิดหน้าจริงเทียบอีกรอบสำหรับตัวเลขที่จะขึ้นหน้าปก/ข้อความเด่น**
- ตัวเลขทั้งหมดคัดจากแหล่งตรง ไม่ได้คำนวณเอง
- แหล่งที่เป็น PDF (รายงาน ONCD ฉบับเต็ม, npm whitepaper) เปิดอ่านไม่ได้ในงานนี้ เพราะ hook ของเครื่องผู้ใช้ห้าม agent อื่นอ่าน PDF (ต้องผ่าน nongdoc) และคำสั่งงานห้ามแตก subagent → ใช้หน้า HTML ของแหล่งเดียวกันหรือแหล่งรองแทน พร้อมติดป้าย
- ข้อมูลของบริษัทเอง (Cloudflare, Discord, Grab ฯลฯ) ติดป้าย [ผู้ขายรายงานเอง] เมื่อเป็นตัวเลขประสิทธิภาพที่ไม่มีผู้ตรวจอิสระ

---

## 1. เหตุผลด้านความปลอดภัย: memory safety (Microsoft, Google, รัฐบาลสหรัฐฯ)

### 1.1 Microsoft (MSRC)

- MSRC เผยแพร่ในปี 2019 ว่าราว 70% ของช่องโหว่ที่ Microsoft ออก CVE ทุกปี เป็นปัญหา memory safety
  > "~70% of the vulnerabilities Microsoft assigns a CVE each year continue to be memory safety issues"
  แหล่ง: "We need a safer systems programming language" (MSRC Blog, ข้อความนี้เป็น caption ของรูปในบทความ) · https://www.microsoft.com/en-us/msrc/blog/2019/07/we-need-a-safer-systems-programming-language · 18 ก.ค. 2019 · [อาจล้าสมัย: ตัวเลขปี 2019; เป็นตัวเลขที่ Microsoft อ้างว่า "ต่อเนื่องทุกปี" ไม่ใช่ตัวเลขปี 2026]

- โพสต์ถัดมาของ MSRC อธิบายว่าทำไมเลือก Rust และย้ำตัวเลข 70% (เขียนโดย Ryan Levick)
  > "roughly 70% of the security issues that the MSRC assigns a CVE to are memory safety issues."
  > "Rust is completely memory safe, meaning that the issues we illustrated in the previous post are impossible to express."
  แหล่ง: "Why Rust for safe systems programming" (MSRC) · https://www.microsoft.com/en-us/msrc/blog/2019/07/why-rust-for-safe-systems-programming · 22 ก.ค. 2019 · [อาจล้าสมัย: 2019] — หมายเหตุสำหรับผู้เขียน: ประโยค "completely memory safe" หมายถึง safe Rust เท่านั้น (บทเรื่อง unsafe ต้องอธิบายคู่กัน ดูข้อ 1.2)

- Microsoft ใช้ Rust ใน Windows driver และ Surface ส่งเครื่องจริงแล้ว
  > "Surface has now shipped several Copilot+ PCs with drivers written in Rust"
  > "reducing the attack surface with memory safety and improving reliability for our customers"
  แหล่ง: "Safer drivers, stronger devices" (Microsoft Tech Community, Surface IT Pro blog) · https://techcommunity.microsoft.com/blog/SurfaceITPro/safer-drivers-stronger-devices/4431411 · 24 ก.ค. 2025 · [ผู้ขายรายงานเอง]

- Microsoft ยอมรับเองว่าวันนี้ยังต้องเขียน unsafe Rust เยอะ (ใช้เป็นบทเรียนเรื่อง unsafe)
  > "We believe that memory-safe languages such as Rust represent the future of secure software engineering."
  > "it still requires writing significant amounts of unsafe Rust."
  แหล่ง: "Towards Rust in Windows Drivers" (Microsoft Tech Community, Windows Driver Dev) · https://techcommunity.microsoft.com/blog/windowsdriverdev/towards-rust-in-windows-drivers/4449718 · 2 ก.ย. 2025 (อัปเดต 14 พ.ย. 2025)

- เคสเตือนใจ: โค้ด Rust ใน Windows kernel (GDI) ยังมีบั๊กที่ทำให้เครื่องล่มได้ ไม่ใช่เรื่อง memory corruption แต่เป็น bounds check ที่สั่ง panic ใน kernel
  > "the system crashes when the v109 index exceeds the allowed v86 range"
  > "a failed security check triggered a deliberate kernel panic"
  แหล่ง: "Denial of Fuzzing: Rust in the Windows Kernel" (Check Point Research) · https://research.checkpoint.com/2025/denial-of-fuzzing-rust-in-the-windows-kernel/ · 16 ต.ค. 2025 · [แหล่งเดียว] (ผลการค้นหารายงานว่า Microsoft จัดเป็นความรุนแรงปานกลางและแก้ไขแล้วเดือน มิ.ย. 2025 แต่ข้อนั้นมาจากข่าวรอง ไม่ได้เปิดอ่านต้นฉบับ → ห้ามใช้ในหนังสือจนกว่าจะเปิดยืนยัน)
  บทเรียนสำหรับหนังสือ (ข้อสรุปของผู้เขียนเอง ไม่ใช่คำพูดแหล่ง): panic เป็น "เบรกฉุกเฉิน" ที่ปลอดภัยต่อ memory แต่ยังทำให้โปรแกรมหยุดได้

### 1.2 Google / Android

- ส่วนแบ่งช่องโหว่ memory safety ของ Android ลดลงจาก 76% (2019) เหลือ 24% (2024)
  > "Memory safety issues, which accounted for 76% of Android vulnerabilities in 2019, and are currently 24% in 2024"
  แหล่ง: "Eliminating Memory Safety Vulnerabilities at the Source" (Google Security Blog) · https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html (ดึงผ่าน r.jina.ai) · 25 ก.ย. 2024 · [ผู้ขายรายงานเอง] (ประโยคเต็มตามที่ WebFetch ตัดมา ขึ้นต้นกลางประโยค)

- ปี 2025 Google รายงานว่าต่ำกว่า 20% เป็นครั้งแรก พร้อมตัวเลขความหนาแน่นของช่องโหว่
  > "The 2025 data continues to validate the approach, with memory safety vulnerabilities falling below 20%"
  > "of total vulnerabilities for the first time."
  > "our estimated vulnerability density for Rust is 0.2 vuln per 1 million lines (MLOC)."
  > "a density of closer to 1,000 memory safety vulnerabilities per MLOC"
  > "a more than 1000x reduction"
  แหล่ง: "Rust in Android: move fast and fix things" (Google Security Blog ย้ายไป blog.google) · https://blog.google/security/rust-in-android-move-fast-fix-things/ · 13 พ.ย. 2025 · [ผู้ขายรายงานเอง] [แหล่งเดียว] — ข้อควรระวัง: 0.2 ต่อ MLOC มาจาก "ช่องโหว่ memory safety ที่เป็นไปได้ 1 รายการ" ในโค้ด Rust ราว 5 ล้านบรรทัด (ประโยค: "With roughly 5 million lines of Rust in the Android platform and one potential memory safety vulnerability found") ตัวอย่างน้อยมาก ไม่ควรเขียนเป็น "Rust ไม่มีช่องโหว่"

- Rollback rate และเวลา review ของการเปลี่ยนโค้ด Rust เทียบ C++ ใน Android
  > "For medium and large changes, the rollback rate of Rust changes in Android is ~4x lower than C++."
  > "Rust changes currently spend about 25% less time in code review compared to C++."
  > "Rust changes of a similar size need about 20% fewer revisions than their C++ counterparts"
  > "the approximately 4% of code written within `unsafe{}` blocks"
  แหล่ง: เดียวกับข้อก่อนหน้า · https://blog.google/security/rust-in-android-move-fast-fix-things/ · 13 พ.ย. 2025 · [ผู้ขายรายงานเอง] [แหล่งเดียว] (ข้อสังเกต: เป็นการเปรียบเทียบการเปลี่ยนโค้ดแบบ medium/large ไม่ใช่ทุกขนาด และไม่ได้ควบคุมความยากของงาน)

### 1.3 รัฐบาลสหรัฐฯ (ONCD, CISA/NSA)

- ทำเนียบขาว (ONCD) ก.พ. 2024 เรียกร้องให้ใช้ภาษา memory safe
  > "prevent entire classes of vulnerabilities from entering the digital ecosystem by adopting memory safe programming languages."
  > "Using memory safe programming languages can eliminate most memory safety errors."
  > "in most cases, using a memory safe programming language is a scalable method to substantially improve software security."
  แหล่ง: ONCD press release + Memory Safety Fact Sheet (whitehouse.gov archive) · https://bidenwhitehouse.archives.gov/oncd/briefing-room/2024/02/26/press-release-technical-report/ และ https://bidenwhitehouse.archives.gov/oncd/briefing-room/2024/02/26/memory-safety-fact-sheet · 26 ก.พ. 2024 · [อาจล้าสมัย: เป็นเว็บไซต์ archive ของรัฐบาลชุดก่อน ไม่อัปเดตแล้ว]
  **สำคัญ:** สองหน้านี้ **ไม่ได้ระบุชื่อ Rust** รายงานฉบับเต็ม (PDF "Back to the Building Blocks") อ่านไม่ได้ในงานนี้ → ห้ามเขียนในหนังสือว่า "ทำเนียบขาวแนะนำ Rust" ให้เขียนว่า "แนะนำภาษา memory safe" จนกว่าจะมีคนเปิดอ่านรายงานฉบับเต็มยืนยัน [ยังหาไม่ได้: ข้อความในรายงานที่ระบุ Rust]

- CISA + NSA ออกคู่มือ "Memory Safe Languages: Reducing Vulnerabilities in Modern Software Development"
  > The guide "identifies the main obstacles in adopting memory safe languages, provides practical solutions to address these challenges."
  (ท่อนที่ WebFetch ให้มา ซึ่งเป็นประโยคอธิบายหน้าเว็บ ใช้เป็นอ้างอิงว่ามีเอกสารนี้ ไม่ควรอ้างเป็นคำพูดตรงตัวในเล่ม)
  แหล่ง: CISA resource page · https://www.cisa.gov/resources-tools/resources/memory-safe-languages-reducing-vulnerabilities-modern-software-development · 24 มิ.ย. 2025 · หน้านี้ไม่ได้ระบุชื่อภาษาในส่วนที่ดึงมา

- CISA "The Case for Memory Safe Roadmaps" (ธ.ค. 2023)
  > guidance addresses how manufacturers can "transition to memory safe programming languages (MSLs) to eliminate memory safety vulnerabilities."
  แหล่ง: CISA · https://www.cisa.gov/resources-tools/resources/case-memory-safe-roadmaps · 6 ธ.ค. 2023 · หน้านี้ไม่ได้ระบุชื่อภาษา

---

## 2. ระบบปฏิบัติการและแพลตฟอร์ม

### 2.1 Linux kernel

- Rust เข้า Linux mainline ตั้งแต่ v6.1 และเมื่อ ธ.ค. 2025 ที่ประชุม Maintainers Summit สรุปว่าการทดลองสิ้นสุดแล้ว
  > "The Rust support was merged in v6.1 into mainline in order to help determine whether Rust as a language"
  > "At the 2025 Linux Kernel Maintainers Summit, the experiment has just been deemed concluded [1]."
  > "But the experiment is done, i.e. Rust is here to stay."
  แหล่ง: [PATCH] rust: conclude the Rust experiment (Miguel Ojeda, LKML) · https://lkml.iu.edu/hypermail/linux/kernel/2512.1/06411.html · 12 ธ.ค. 2025 · (patch ที่ส่งเสนอ ไม่ได้ยืนยันในงานนี้ว่าถูก merge เข้า tree แล้วหรือยัง [ยังหาไม่ได้: สถานะ merge ของ patch นี้])

- รายงานจาก LWN เรื่อง Maintainers Summit
  > "The consensus among the assembled developers is that Rust in the kernel is no longer experimental"
  > "it is now a core part of the kernel and is here to stay."
  > "So the "experimental" tag will be coming off."
  แหล่ง: LWN.net (corbet) · https://lwn.net/Articles/1049831/ · 10 ธ.ค. 2025
  สถานะ ณ 8 ธ.ค. 2026: ผู้ค้นคว้าไม่ได้เปิดหน้า kernel docs ปัจจุบันเพื่อเช็กว่าคำว่า experimental ถูกลบจริงในรุ่นที่ปล่อยแล้ว [ยังหาไม่ได้: สถานะ 2026 ล่าสุด]

### 2.2 Microsoft Windows ดูข้อ 1.1

### 2.3 Firefox (Mozilla): Stylo / Quantum CSS

- Mozilla เขียน CSS engine ใหม่ด้วย Rust เพื่อทำงานขนานหลาย core
  > "With Rust, you can statically verify that you don't have data races."
  > "It takes advantage of modern hardware, parallelizing the work across all of the cores in your machine."
  > "With this, CSS style computation becomes what's called an embarrassingly parallel problem"
  แหล่ง: "Inside a super fast CSS engine: Quantum CSS (aka Stylo)" (Mozilla Hacks) · https://hacks.mozilla.org/2017/08/inside-a-super-fast-css-engine-quantum-css-aka-stylo/ · 22 ส.ค. 2017 · [อาจล้าสมัย: 2017]
  (ข้อมูลว่าเคยพยายามทำขนานด้วย C++ ล้มเหลว 2 ครั้ง ไม่อยู่ในหน้าที่ดึงมา → อย่าอ้าง [ยังหาไม่ได้])

---

## 3. คลาวด์/โครงสร้างพื้นฐานและบริการออนไลน์

### 3.1 AWS (Firecracker, Lambda, S3 ฯลฯ)

- Firecracker (microVM ที่ขับ AWS Lambda) เขียนด้วย Rust
  > "Firecracker is written in Rust."
  > "Boot in <125ms. Create up to 150 microVMs per second per host."
  > "<5 MiB overhead per VM."
  > "Built on the same Firecracker virtualization powering 15 trillion+ monthly Lambda function invocations"
  แหล่ง: firecracker-microvm.github.io · https://firecracker-microvm.github.io/ · (ไม่ระบุวันที่ในหน้า ดึงเมื่อ 8 ธ.ค. 2026) · [ผู้ขายรายงานเอง] [อาจล้าสมัย: ตัวเลขเปลี่ยนตามเวลา ระบุวันที่ดึงเมื่ออ้าง]

- GitHub README ของ Firecracker ระบุว่า AWS สร้างขึ้นเพื่อ Lambda และ Fargate
  > "accelerate the speed and efficiency of services like AWS Lambda and AWS Fargate."
  แหล่ง: github.com/firecracker-microvm/firecracker · https://github.com/firecracker-microvm/firecracker · ไม่ระบุวันที่ (ดึงเมื่อ 8 ธ.ค. 2026)

- AWS ใช้ Rust ในบริการใดบ้าง และทำไม
  > "Amazon's first notable product built with Rust, Firecracker, launched publicly in 2018"
  > "But we also use Rust to deliver services such as Amazon Simple Storage Service (Amazon S3)"
  > "Rust helps us deliver fast, robust services to AWS customers at Amazon scale," (Shane Miller)
  แหล่ง: "Why AWS loves Rust, and how we'd like to help" (AWS Open Source Blog; ดึงผ่าน r.jina.ai) · https://aws.amazon.com/blogs/opensource/why-aws-loves-rust-and-how-wed-like-to-help/ · 24 พ.ย. 2020 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2020]

- AWS อ้างงานวิจัยเรื่องพลังงาน
  > "C and Rust significantly outperformed other languages in energy efficiency."
  > "In fact, they were roughly 50% more efficient than Java and 98% more efficient than Python."
  แหล่ง: "Sustainability with Rust" (AWS Open Source Blog; ดึงผ่าน r.jina.ai) · https://aws.amazon.com/blogs/opensource/sustainability-with-rust/ · 11 ก.พ. 2022 · [ผู้ขายรายงานเอง] [แหล่งเดียว] (บล็อกอ้างงานวิจัยโดยไม่ระบุชื่อในส่วนที่ดึงมา: "implement 10 benchmark problems in 27 different programming languages")

### 3.2 Cloudflare: Pingora

- Cloudflare สร้าง proxy ใหม่ด้วย Rust แทน NGINX
  > "a new HTTP proxy we've built in-house using Rust that serves over 1 trillion requests a day"
  > "Pingora consumes about 70% less CPU and 67% less memory compared to our old service with the same traffic load."
  > "We chose Rust as the language of the project because it can do what C can do in a memory safe way"
  แหล่ง: "How we built Pingora, the proxy that connects Cloudflare to the Internet" (Cloudflare Blog) · https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/ · 14 ก.ย. 2022 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2022]

### 3.3 Cloudflare: เหตุการณ์ล่ม 18 พ.ย. 2025 (บทเรียนเรื่อง `.unwrap()`)

**ยืนยันแล้วว่ามีจริง** เปิด postmortem ทางการแล้ว

- เกิดเมื่อ 18 พ.ย. 2025 เวลา 11:20 UTC
  > "On 18 November 2025 at 11:20 UTC (all times in this blog are UTC)"
  แหล่ง: "Cloudflare outage on November 18, 2025" (Cloudflare Blog) · https://blog.cloudflare.com/18-november-2025-outage/ · 18 พ.ย. 2025 (metadata ระบุ dateModified ภายหลัง 2026-07-17 → เนื้อหาอาจถูกแก้ไข ตรวจอีกรอบก่อนพิมพ์)

- ต้นเหตุเริ่มจากการเปลี่ยนสิทธิ์ฐานข้อมูลทำให้ query คืนแถวซ้ำ ไฟล์ feature ใหญ่เกินกำหนด
  > "we made a change at 11:05 to make this access explicit"
  > "the query above started returning "duplicates" of columns"
  > "effectively more than doubling the rows in the response"
  > "When the bad file with more than 200 features was propagated to our servers,"
  แหล่ง: เดียวกัน

- ตัวโค้ด Rust ที่ตรวจขนาดไฟล์ เกินขีดจำกัดแล้ว panic ด้วย unwrap
  > "Each module running on our proxy service has a number of limits in place to avoid unbounded memory consumption and to preallocate memory as a performance optimization."
  > "Currently that limit is set to 200, well above our current use of ~60 features."
  > "this limit was hit — resulting in the system panicking."
  > "thread fl2_worker_thread panicked: called Result::unwrap() on an Err value"
  แหล่ง: เดียวกัน · (ตัวโค้ด Rust ในโพสต์เป็นรูปภาพ ดึงข้อความโค้ดไม่ได้: "The FL2 Rust code that makes the check and was the source of the unhandled error is shown below:")

- มาตรการแก้ไขที่ Cloudflare ประกาศ และคำขอโทษ
  > "Hardening ingestion of Cloudflare-generated configuration files in the same way we would for user-generated input"
  > "Reviewing failure modes for error conditions across all core proxy modules"
  > "An outage like today is unacceptable."
  แหล่ง: เดียวกัน

  ข้อควรระวังในการเขียน: postmortem ระบุ panic จาก `Result::unwrap()` บน `Err` และชื่อ "unhandled error" แต่ **ไม่ได้ระบุว่าความผิดอยู่ที่ Rust** สาเหตุรากคือการเปลี่ยนสิทธิ์ฐานข้อมูลและไฟล์ config ผิดปกติ ใช้เป็นบทเรียน "อย่าใช้ unwrap กับข้อมูลที่ควบคุมไม่ได้ ต้องจัดการ Err" ไม่ใช่ "Rust ทำให้ Cloudflare ล่ม" (ประโยคสรุปนี้เป็นความเห็นของผู้ค้นคว้า)

### 3.4 Discord: Read States จาก Go เป็น Rust

- Discord ย้ายบริการ Read States (เก็บว่าอ่านช่อง/ข้อความไหนแล้ว) เพราะ latency spike จาก garbage collector ของ Go
  > "The service we switched from Go to Rust is the "Read States" service."
  > "Its sole purpose is to keep track of which channels and messages you have read."
  > "As you might notice, there are latency and CPU spikes roughly every 2 minutes."
  > "After digging through the Go source code, we learned that Go will force a garbage collection run every 2 minutes at minimum."
  > "The latency of the Rust version was just as good as Go's and had no latency spikes!"
  > "After a bit of profiling and performance optimizations, we were able to beat Go on every single performance metric."
  แหล่ง: "Why Discord is switching from Go to Rust" (Discord Blog) · https://discord.com/blog/why-discord-is-switching-from-go-to-rust · 4 ก.พ. 2020 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2020 และ Go GC ปรับปรุงไปมากหลังจากนั้น อย่าสรุปว่า Go ช้ากว่า Rust โดยทั่วไป]

### 3.5 Figma

- Figma เขียน multiplayer server ใหม่ด้วย Rust เพราะ latency ไม่คงที่ของเวอร์ชัน TypeScript
  > "The main problem with the old server was the unpredictable latency spikes during syncing."
  > "We decided to fix this by rewriting it in Rust."
  > "We chose Rust for this rewrite because it combines best-in-class speed with low resource usage"
  > "serialization time is now over 10x faster"
  > "It used so little memory that it was actually practical to just start a separate Rust process for every document."
  แหล่ง: "Rust in production at Figma" (Figma Blog) · https://www.figma.com/blog/rust-in-production-at-figma/ · 2 พ.ค. 2018 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2018] (ตัวเลขประสิทธิภาพส่วนอื่นอยู่ในกราฟรูปภาพ ดึงไม่ได้)

### 3.6 Dropbox

- Dropbox เขียน sync engine ใหม่ ชื่อ Nucleus ด้วย Rust
  > "Rust has been a force multiplier for our team, and betting on Rust was one of the best decisions we made."
  > "More than performance, its ergonomics and focus on correctness has helped us tame sync's complexity."
  > "We can encode complex invariants about our system in the type system and have the compiler check them for us."
  แหล่ง: "Rewriting the heart of our sync engine" (Dropbox Tech Blog, Sujay Jayakar) · https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine · 9 มี.ค. 2020 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2020]

### 3.7 npm

- npm เขียนบริการ authorization ใหม่ เพราะเจอจุดคอขวดด้าน CPU และลองเขียนทั้ง Node.js, Go, Rust
  > "the authorization service that ensures only authorized users can publish packages showed a worrying CPU-bound limitation."
  > "the rewrite in Node.js took just one hour."
  > "Go required two days"
  > "it took a whole week to rewrite it in Rust"
  แหล่ง: InfoQ ข่าวสรุป case study ของ npm · https://www.infoq.com/news/2019/03/rust-npm-performance/ · 10 มี.ค. 2019 · [แหล่งรอง: ต้นฉบับคือ Rust-npm-Whitepaper.pdf บน rust-lang.org เปิดอ่านไม่ได้เพราะเป็น PDF] [อาจล้าสมัย: 2019]
  จุดน่าสนใจสำหรับเล่ม: Rust ใช้เวลาเขียนนานกว่าสุดตอนแรก (ผู้เขียนข่าวระบุเหตุผลว่า learning curve ชัน)

### 3.8 1Password

- 1Password 8 เลือกเขียน shared backend library ด้วย Rust
  > "we chose to write our shared backend library in Rust, a systems language known for its performance"
  > "It also ticked all the boxes for the platforms to which we were planning to deploy"
  แหล่ง: "1Password 8: The Story So Far" (1Password Blog, Michael Fey) · https://1password.com/blog/1password-8-the-story-so-far · 12 ส.ค. 2021 · [ผู้ขายรายงานเอง] [อาจล้าสมัย: 2021]

### 3.9 Grab (สิงคโปร์/อาเซียน) และ Counter Service

- Grab เขียน Counter Service ใหม่จาก Go เป็น Rust ประหยัด infrastructure แต่ "ไม่ได้ไม่มีข้อเสีย"
  > "resulted in 70% infrastructure savings at a similar performance, but was not without its pitfalls."
  > "Rust consumes ~20% of the resources of the original Golang application."
  > "the P99 latency is similar (or perhaps even slightly worse)"
  แหล่ง: "Counter Service: How we rewrote it in Rust" (Grab Engineering Blog) · https://engineering.grab.com/counter-service-how-we-rewrote-it-in-rust · 20 มิ.ย. 2025 · [ผู้ขายรายงานเอง] [ขัดกัน: ตัวเลข "70% savings" ในบทคัดย่อ กับ "80% cheaper" ในหัวข้อ Evaluating the worth of the rewrite และ "~20% of the resources" ในหัวข้อ Impact อยู่ในบทความเดียวกัน ใช้ตัวเลขต่างกัน → ให้อ้างเป็น "ประมาณ 70%" ตามบทคัดย่อ พร้อมระบุว่ามีหลายตัวเลขในบทความ] (ข้อดี: Grab เป็นบริษัทในภูมิภาคอาเซียน ใช้เล่าเคสใกล้ตัวผู้อ่านไทย)

---

## 4. ผลสำรวจและ productivity

### 4.1 Google: ผลสำรวจภายในและ Lars Bergstrom

- Google สำรวจพนักงานเรื่องการเรียน Rust (ต้นฉบับของข้ออ้าง "ใช้เวลาเรียนกี่เดือน")
  > "a third of respondents become as productive using Rust as other languages in two months or less."
  > "Within four months, that number increased to over 50%."
  > "more than 2/3 of respondents are confident in contributing to a Rust codebase within two months or less when learning Rust."
  > "an overwhelming 85% of respondents are confident that their Rust code is correct."
  > "we've seen no data to indicate that there is any productivity penalty for Rust"
  แหล่ง: "Rust fact vs. fiction: 5 Insights from Google's Rust journey in 2022" (Google Open Source Blog) · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html · 27 มิ.ย. 2023 · [ผู้ขายรายงานเอง] (ข้อสังเกต: เป็นผลสำรวจความรู้สึกของพนักงานที่ตอบแบบสอบถาม ไม่ใช่การวัดผลผลิตด้วยเครื่องมือ)

- Lars Bergstrom (Google) พูดที่ Rust Nation UK มี.ค. 2024 ว่าทีม Rust ใช้ความพยายามน้อยกว่า C++ เกิน 2 เท่า
  > Bergstrom is identified as "Lars Bergstrom, director of engineering at Google, who works on Android Platform Tools & Libraries" (ท่อนข้อความตามที่ WebFetch สรุปจากบทความ)
  > "In every case we've seen a decrease by more than 2x in the amount of effort required to both build the services in Rust."
  > Google says "its developers are twice as productive using the language compared to C++." (ข้อความที่ The Register อ้างถึง Google)
  แหล่ง: The Register · https://www.theregister.com/2024/03/31/rust_google_c · 31 มี.ค. 2024 · [แหล่งรอง: ยังไม่ได้เปิดสไลด์/วิดีโอต้นฉบับของ Bergstrom] [ผู้ขายรายงานเอง] — ผลการค้นหารายงานเพิ่มเติม (ยังไม่ได้เปิดต้นฉบับ ห้ามใช้จนกว่าจะยืนยัน): ทีมที่ย้ายจาก Go เป็น Rust ใช้เวลาใกล้เคียงกัน และใช้เวลาประมาณ 2-4 เดือนจึงคุ้นเคย [ยังหาไม่ได้: สไลด์/วิดีโอต้นฉบับ Rust Nation 2024]

---

## 5. เครื่องมือยอดนิยมที่เขียนด้วย Rust (มือใหม่อาจใช้อยู่แล้ว)

- **ripgrep (`rg`)** ค้นข้อความในไฟล์
  > "ripgrep is a line-oriented search tool that recursively searches the current directory for a regex pattern."
  > "ripgrep is written in Rust, so you'll need to grab a Rust installation in order to compile it."
  แหล่ง: github.com/BurntSushi/ripgrep · https://github.com/BurntSushi/ripgrep · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026)

- **uv** (Python package manager) และ **Ruff** (linter/formatter) ของ Astral
  > "An extremely fast Python package and project manager, written in Rust."
  > "An extremely fast Python linter and code formatter, written in Rust."
  > "10-100x faster than existing linters (like Flake8) and formatters (like Black)." (Ruff)
  แหล่ง: https://github.com/astral-sh/uv และ https://github.com/astral-sh/ruff · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) · [ผู้ขายรายงานเอง] สำหรับตัวเลขความเร็ว (uv README ระบุ "10-100x faster" เทียบ pip ตามที่ WebFetch สรุป ไม่ใช่ประโยคตรง)

- **Deno** (JS/TS runtime)
  > "It's built on V8, Rust, and Tokio."
  แหล่ง: https://github.com/denoland/deno · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026)

- **Zed** (code editor)
  > "Zed is a next-generation editor built in Rust"
  แหล่ง: zed.dev/llms.txt · https://zed.dev/llms.txt · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) (หน้า GitHub README ของ Zed ไม่ได้เขียนคำว่า Rust ในเนื้อหา มีแค่ topic tag)

- **Tauri** (สร้างแอปเดสก์ท็อป/มือถือ)
  > "Tauri is able to take advantage of the memory safety, thread safety, and type-safety offered by Rust."
  > "This means that a minimal Tauri app can be less than 600KB in size."
  แหล่ง: Tauri v2 docs · https://v2.tauri.app/start/ · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) · [ผู้ขายรายงานเอง] สำหรับตัวเลขขนาด

- **Biome** (formatter/linter สำหรับเว็บ)
  > "Built with Rust and an innovative architecture inspired by rust-analyzer."
  > "Faster than Prettier in the official benchmark, on a MacBook Pro with an M1 chip." (หน้าเว็บแสดงตัวเลข "~25x" ข้างข้อความนี้)
  แหล่ง: https://biomejs.dev/ · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) · [ผู้ขายรายงานเอง]

- **Turbopack** (bundler ใน Next.js และเป็นค่าเริ่มต้นแล้ว)
  > "Turbopack is an **incremental bundler** optimized for JavaScript and TypeScript, written in Rust, and built into **Next.js**."
  > "Turbopack is now the **default bundler** in Next.js."
  แหล่ง: Next.js docs "Turbopack" · https://nextjs.org/docs/app/api-reference/turbopack · lastUpdated 25 พ.ย. 2026 (ตามหัวเอกสาร)

- **Polars** (DataFrame)
  > "Polars is an analytical query engine written in Rust."
  แหล่ง: https://github.com/pola-rs/polars · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026)

---

## 6. Embedded, รถยนต์, ระบบความปลอดภัยสูง

- **Ferrocene**: toolchain Rust ที่ผ่านการรับรองมาตรฐานความปลอดภัย
  > "Ferrocene is the first quality-managed, TÜV SÜD–qualified, open source Rust toolchain" (ข้อความตามที่ WebFetch สรุปจากหน้าเว็บ)
  > "a qualified toolchain for ISO 26262 (ASIL D), IEC 61508 (SIL 3 with support for customer certification toward SIL 4)."
  > "a certified subset of the core library for ISO 26262 (ASIL B) and IEC 61508 (SIL 2)."
  แหล่ง: https://ferrocene.dev/ · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) · [ผู้ขายรายงานเอง] [ขัดกัน: GitHub README ของ Ferrocene (จากผลค้นหา ยังไม่ได้เปิดอ่านเอง) เคยระบุ SIL 4 ขณะที่หน้าเว็บปัจจุบันระบุ SIL 3 → ใช้ตัวเลขจาก ferrocene.dev]

- Red Hat + Ferrous Systems: Rust ที่ผ่านการรับรองสำหรับ In-Vehicle OS
  > "a safety-qualified Rust toolchain certified under ISO 26262 up to ASIL D."
  > "Full general availability of the joint solution is planned for the second half of 2027."
  แหล่ง: Red Hat press release · https://www.redhat.com/en/about/press-releases/red-hat-and-ferrous-systems-collaborate-enable-safety-qualified-rust-red-hat-vehicle-operating-system · 13 ต.ค. 2026 · [ผู้ขายรายงานเอง] (หน้านี้ระบุ "Ferrocene 26.05 currently supports Red Hat In-Vehicle Operating System with a qualified aarch64-rhivos2-linux-gnu target.")

- **Volvo** (EX90 / Polestar 3) ใช้ Rust ใน ECU จัดการไฟ 12 โวลต์ (ไม่ใช่ระบบ safety-critical)
  > "EX90s and Polestar 3s are rolling off the assembly line that would not work without their Rust components."
  > "It was not classified as a safety-critical component" และใช้ Arm Cortex-M ("there was no technical or bureaucratic blocker for using Rust.")
  แหล่ง: "Rust is rolling off the Volvo assembly line" (Tweede golf) · https://tweedegolf.nl/en/blog/137/rust-is-rolling-off-the-volvo-assembly-line/ · 7 ต.ค. 2024 · [แหล่งรอง: บล็อกบริษัทที่ปรึกษาด้าน Rust ไม่ใช่ Volvo เอง] [แหล่งเดียว] — ข้อยืนยันเพิ่ม: Corrode podcast ซีซัน 3 ตอน Volvo (23 ม.ค. 2025) ระบุ "for their Electronic Control Units (ECUs) in Volvo's EX90 and Polestar 3 models" https://corrode.dev/podcast/s03e08-volvo/ (แหล่งรองเช่นกัน)

- Rust.lang.org หน้า embedded
  > "Rust makes it impossible to accidentally share state between threads."
  > "Integrate Rust into your existing C codebase or leverage an existing SDK to write a Rust application."
  แหล่ง: https://www.rust-lang.org/what/embedded · ไม่ระบุวัน (ดึง 8 ธ.ค. 2026) · (หน้านี้ไม่กล่าวถึง Ferrocene)

---

## 7. ไทยและอาเซียน

- **ไทย (บริษัท):** [ยังหาไม่ได้] ไม่พบแหล่งที่ยืนยันว่าบริษัทไทยรายใดใช้ Rust ใน production (ค้น 3 ครั้ง ทั้งภาษาไทยและอังกฤษ) ห้ามเขียนในหนังสือว่ามีบริษัทไทยใช้ Rust ถ้าไม่มีแหล่ง
- **ไทย (ชุมชน/การศึกษา):** งานสัมมนาที่คณะ ICT มหาวิทยาลัยมหิดล มีช่วง Rust
  > "Modern Systems & AI Integration with Rust: Building the Future on Solana"
  > "13:10 - 14:30: Session Part 1: Modern Systems & Rust (by Katopz)"
  แหล่ง: Mahidol ICT events · https://www.ict.mahidol.ac.th/en/events/2026-01-28/ · วันงาน 28 ม.ค. 2026 · [แหล่งเดียว] (เป็นงานที่เน้น Solana ไม่ใช่งานชุมชน Rust ทั่วไป)
- **ไทย (meetup):** dev.events แสดงรายการ Rust meetup ที่ "เข้าถึงจากกรุงเทพได้" ทั้งหมดเป็นงานออนไลน์ ไม่มีงานแบบพบหน้าในกรุงเทพ
  แหล่ง: https://dev.events/meetups/AS/TH/Bangkok/rust · ดึง 8 ธ.ค. 2026 · (หน้าแสดง error ของเซิร์ฟเวอร์ ข้อมูลอาจไม่ครบ) [แหล่งเดียว]
- **ไทย (บทความภาษาไทย):** บทความ "ข้อได้เปรียบในการใช้ Rust ทำ web backend" โดย Vee Satayamas (วิศวกรซอฟต์แวร์ในเอเชียตะวันออกเฉียงใต้ ตามที่หน้าระบุ) เปรียบเทียบ Lemmy (Rust) กับ GotoSocial (Go) เรื่อง type checking ของ query และการล็อก · https://dev.to/veer66/khaidepriiybainkaaraich-rust-tham-web-backend-19cd · 1 ต.ค. 2023 · [แหล่งเดียว] ความเห็นส่วนตัว ไม่ใช่เคสบริษัท
- **อาเซียน:** Grab (ดูข้อ 3.9) และชุมชน Rust Malaysia จัด meetup สม่ำเสมอ
  > "Rust is in Malaysia! Rustaceans, happy rusting la! ^^"
  แหล่ง: https://rust-malaysia.github.io/meetup · รายการล่าสุดในหน้า: 10 ต.ค. 2026 · [แหล่งเดียว]

---

## 8. ข้อเสีย/คำวิจารณ์ (มีแหล่ง)

- **Compile time:** ปัญหาอันดับ 1 ในผลสำรวจภายใน Google 2022
  > "Slow build speeds were by far the #1 reported challenge"
  > "with only a little more than 40% of respondents finding the speed acceptable."
  แหล่ง: Google Open Source Blog · https://opensource.googleblog.com/2023/06/rust-fact-vs-fiction-5-insights-from-googles-rust-journey-2022.html · 27 มิ.ย. 2023 · [อาจล้าสมัย: ผลสำรวจปี 2022]

- Rust Survey 2024 (ผู้ใช้ Rust ทั่วโลก)
  > "Perhaps unsurprisingly, slow compilation was at the top of the list, as it seems to be a perennial concern of Rust users."
  > "struggles with async programming (an all-time favourite)"
  > Rust will become too complex (หนึ่งในความกังวลหลัก ตามที่ WebFetch สรุป ไม่ใช่ประโยคตรง)
  > For non-users, "cited the perception of difficulty as the primary reason for not using Rust" (ราว 31% ตามที่ WebFetch สรุป)
  แหล่ง: "2024 State of Rust Survey Results" (Rust Blog) · https://blog.rust-lang.org/2025/02/13/2024-State-Of-Rust-Survey-results/ · 13 ก.พ. 2025
  ตัวเลขผู้ใช้จากแหล่งเดียวกัน: ผู้ตอบ 92% เป็นผู้ใช้ Rust; ผู้ใช้ Rust ปี 2024 ใช้เป็นรายวัน 53%; "45% say their organisation makes non-trivial use of Rust" · [ผู้ตอบเป็นกลุ่มที่เลือกมาเอง (self-selected) ไม่ใช่ตัวแทนนักพัฒนาทั้งหมด]

- Rust Survey 2025 (ล่าสุด)
  > survey "collected 7156 responses, a slight decrease in responses compared to last year."
  > "resource usage (slow compile times and storage usage) is still up there."
  > "concerns persist about the language becoming more and more complex."
  > "We landed long-awaited features in 2025 (`let chains` and `async closures`)."
  แหล่ง: "2025 State of Rust Survey Results" (Rust Blog) · https://blog.rust-lang.org/2026/03/02/2025-State-Of-Rust-Survey-results · 2 มี.ค. 2026 (ท่อนที่ WebFetch ให้ ไม่ใช่ทุกประโยคเป็นข้อความตรง)

- **Async:** เป้าหมายโครงการของ Rust เองยอมรับว่ายาก
  > "Despite async Rust's popularity, using async I/O makes Rust significantly harder to use."
  > "Async Rust is Rust on hard mode."  (หน้าระบุเป็นคำพูดของ "one Rust user" ไม่ระบุชื่อ)
  แหล่ง: Rust Project Goals 2025H1 "Bring the Async Rust experience closer to parity with sync Rust" · https://goals.rust-lang.org/2025h1/async.html · ปี 2025 (เป้าหมาย H1 2025) · [อาจล้าสมัย: คุณสมบัติ async เพิ่มหลังจากนั้น เช่น async closures ปี 2025]

- **Learning curve:** npm รายงานเวลาเขียนบริการเดียวกัน Node.js 1 ชั่วโมง, Go 2 วัน, Rust 1 สัปดาห์ (ดูข้อ 3.7 · [แหล่งรอง]) และ Google ระบุว่า "Rust takes more than 6 months to learn" เป็นข่าวลือที่ "Debunked" (หัวข้อในบทความ Google ข้อ 4.1)

- **ข้อควรระวังของแหล่งที่ใช้ได้ไม่เต็มที่:** โพสต์ "What we heard about Rust's challenges" บน blog.rust-lang.org (20 มี.ค. 2026) ถูกผู้เขียนถอนทั้งโพสต์ (retracted) เพราะร่างด้วย LLM → **ไม่ใช้เป็นแหล่งอ้างอิง** https://blog.rust-lang.org/2026/03/20/rust-challenges

---

## ตารางสรุปเคสที่ใช้ได้ แยกตามธีม (เสนอให้ผู้เขียนเล่มเลือกจับคู่กับบท)

| เคส | ธีมที่ใช้สอน | ความน่าเชื่อถือแหล่ง |
|---|---|---|
| Microsoft 70% | ทำไมต้อง memory safety / ownership | ต้นฉบับ MSRC |
| Android 76%→24%→<20% | ผลวัดจริงของการเปลี่ยนภาษา | ต้นฉบับ Google (ผู้ขายรายงานเอง) |
| Android rollback 4x / review 25% | ผลต่อกระบวนการทำงานทีม | ต้นฉบับ Google, แหล่งเดียว |
| Discord Read States | ไม่มี GC, latency | ต้นฉบับ (2020) |
| Cloudflare Pingora | ประหยัด CPU/memory | ต้นฉบับ (2022) |
| Cloudflare outage 18 พ.ย. 2025 | `unwrap`, `Result`, `panic` | ต้นฉบับ postmortem |
| Linux kernel | Rust ในระบบปฏิบัติการ | LKML + LWN (ธ.ค. 2025) |
| Firecracker/Lambda | Rust ในคลาวด์ | ต้นฉบับ AWS |
| Dropbox / Figma | type system จับ invariant / latency | ต้นฉบับ (2018, 2020) |
| 1Password | shared core หลายแพลตฟอร์ม | ต้นฉบับ (2021) |
| npm | Rust เขียนช้ากว่า แต่... | แหล่งรอง (InfoQ) |
| Stylo | concurrency ไร้ data race | ต้นฉบับ Mozilla (2017) |
| ripgrep/uv/ruff/Deno/Zed/Tauri/Biome/Turbopack/Polars | เครื่องมือที่ผู้อ่านอาจใช้อยู่แล้ว | README/เอกสารทางการ |
| Ferrocene / Volvo | embedded, safety-critical | ferrocene.dev; Volvo เป็นแหล่งรอง |
| Grab | เคสอาเซียน + ข้อเสียที่บริษัทยอมรับเอง | ต้นฉบับ (2025) |
| ผลสำรวจ Google / Rust Survey | ข้อเสีย compile time/ความซับซ้อน | ต้นฉบับ |

---

## ข้อควรระวัง/ความเข้าใจผิดที่พบบ่อย

1. **"ทำเนียบขาวสั่งใช้ Rust"** — ไม่จริงตามหน้า ONCD/CISA ที่เปิดอ่านได้ ทั้งหมดพูดว่า "memory safe languages" โดยไม่ระบุชื่อ Rust ในหน้าเหล่านั้น (รายงาน PDF ฉบับเต็มเปิดไม่ได้) และเป็น "แนะนำ" ไม่ใช่สั่งบังคับ
2. **"Cloudflare ล่มเพราะ Rust"** — postmortem ระบุต้นเหตุเป็นการเปลี่ยนสิทธิ์ฐานข้อมูลที่ทำให้ไฟล์ config ใหญ่เกินกำหนด; Rust code panic เพราะ `unwrap()` กับ `Err` ที่ไม่ได้จัดการ → บทเรียนเรื่องจัดการ error ไม่ใช่ข้อเสียของภาษา
3. **"Rust ไม่มีช่องโหว่"** — 0.2 ต่อล้านบรรทัดของ Android คือ 1 รายการจาก ~5 ล้านบรรทัด และ Google บอกว่าโค้ดราว 4% อยู่ใน `unsafe{}`; Microsoft ยอมรับต้องเขียน unsafe จำนวนมากใน driver; Check Point พบบั๊กใน Rust code ใน kernel ของ Windows
4. **ตัวเลข "2x productivity" ของ Google** — มาจากการพูดของ Bergstrom ที่ The Register รายงาน ไม่ใช่การทดลองควบคุม และผู้ค้นคว้ายังไม่ได้เปิดต้นฉบับ
5. **Discord (2020)** — Go GC ปรับปรุงมาแล้วหลังปีนั้น ไม่ควรสรุปว่า Go ช้ากว่า Rust โดยทั่วไป
6. **Linux "Rust เลิกทดลองแล้ว"** — แหล่งที่เปิดคือ patch ที่ส่งเสนอ (12 ธ.ค. 2025) กับรายงาน LWN ของ Maintainers Summit ยังไม่ได้ยืนยันสถานะ merge ใน tree ปัจจุบัน และ LWN/ข่าวรองระบุว่าบางการตั้งค่า (เช่น GCC) ยังถือว่าทดลอง (ข้อนั้นมาจากผลค้นหา ไม่ได้เปิดอ่านต้นฉบับ)
7. **ตัวเลขประสิทธิภาพ "Rust เร็วกว่า X เท่า"** — ทุกตัวเลขในไฟล์นี้เป็นของบริษัทเอง วัดกับระบบเดิมของตัวเองที่ถูกเขียนใหม่ ไม่ใช่ benchmark ระหว่างภาษา (การ rewrite เองก็ทำให้ได้ดีขึ้นจากการออกแบบใหม่)
8. **Ferrocene SIL 3 vs SIL 4** — หน้าเว็บปัจจุบันระบุ SIL 3 (พร้อมรองรับการรับรองของลูกค้าไปสู่ SIL 4) ห้ามเขียนว่า "รับรอง SIL 4"
9. **Zed / Biome** — README บน GitHub ไม่ได้ระบุว่าเขียนด้วย Rust ในเนื้อหา ต้องใช้ zed.dev/llms.txt และ biomejs.dev เป็นแหล่ง
10. **ผลสำรวจ Rust Survey** — ผู้ตอบเป็นชุมชนที่ตอบเอง (self-selected) ตัวเลข 92% ที่เป็นผู้ใช้ Rust ไม่ได้แปลว่านักพัฒนาโดยทั่วไปใช้ Rust

## ยังหาไม่ได้

- บริษัทไทยที่ใช้ Rust ใน production พร้อมแหล่งยืนยัน (ค้น 3 ครั้ง ไม่พบ); กลุ่มชุมชน Rust ไทยที่ยืนยันได้ (Facebook/Discord/LINE)
- ข้อความตรงในรายงาน ONCD ฉบับเต็ม (PDF) ที่ระบุชื่อ Rust
- npm whitepaper ฉบับ PDF ต้นฉบับ (ใช้ InfoQ แทน)
- สไลด์/วิดีโอต้นฉบับของ Lars Bergstrom (Rust Nation UK 2024) ตัวเลข 2x มาจาก The Register เท่านั้น
- สถานะ Rust ใน Linux kernel ณ ธ.ค. 2026 (ว่า patch "conclude the experiment" ถูก merge แล้วในรุ่นใด และจำนวนโค้ด Rust ปัจจุบัน)
- บล็อกของ Agoda เรื่อง "Why We Bet on Rust to Supercharge Feature Store" (ต.ค. 2025) เปิดไม่ได้ (Medium บล็อก 403/ตรวจสอบความปลอดภัย) → ทิ้ง ไม่ใช้
- Microsoft Windows Insider post ต้นฉบับเรื่อง Rust ใน `win32kbase_rs.sys` (ผลค้นหาระบุแต่ไม่ได้เปิดอ่านต้นฉบับ → ไม่ใช้)
- ตัวเลขเปรียบเทียบอิสระ (ไม่ใช่ผู้ขายรายงานเอง) ของประสิทธิภาพ Rust เทียบภาษาอื่น
