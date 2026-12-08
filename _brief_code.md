## 6.0 โค้ดต้นแบบที่ตรวจแล้ว (คอมไพล์และรันจริงใน Docker `rust:latest` = rustc 1.100.1, cargo 1.100.1, edition 2024 เมื่อ 8 ธ.ค. 2569)

ทดสอบบน Linux (Docker) เท่านั้น ยังไม่ได้ทดสอบบน Windows/macOS จริง

รุ่น crate ที่ Cargo เลือกจริง: rand 0.10.4 · clap 4.6.10 · serde 1.0.229 · serde_json 1.0.157 · anyhow 1.0.105 · tokio 1.54.1 · reqwest 0.13.5 · axum 0.8.9 · rmcp 3.12.1 · schemars 1.2.3

โค้ดผ่าน `cargo fmt` และ `cargo clippy` แล้ว · เทสต์ของ tangnote ผ่าน 3 จาก 3


### 6.0.1 ผลจริงของคำสั่ง cargo พื้นฐาน (บทที่ 3, 13)

```text
# cargo new
    Creating binary (application) `hello_rust` package
note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
[package]
name = "hello_rust"
version = "0.1.0"
edition = "2024"

[dependencies]
fn main() {
    println!("Hello, world!");
}
# cargo run
   Compiling hello_rust v0.1.0 (/tmp/hello_rust)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.09s
     Running `target/debug/hello_rust`
Hello, world!
# cargo check
    Checking hello_rust v0.1.0 (/tmp/hello_rust)
    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.02s
# cargo test (empty)
     Running unittests src/main.rs (target/debug/build/hello_rust/f440181ba91dc99d/out/hello_rust-f440181ba91dc99d)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

# cargo build --release
   Compiling hello_rust v0.1.0 (/tmp/hello_rust)
    Finished `release` profile [optimized] target(s) in 0.04s
445032
# rustup comps
cargo-x86_64-unknown-linux-gnu
rust-std-x86_64-unknown-linux-gnu
rustc-x86_64-unknown-linux-gnu

```

หมายเหตุ: บรรทัด `Running unittests ...` มีพาธยาวที่ต่างกันในแต่ละเครื่อง ในเล่มให้ย่อเป็น `Running unittests src/main.rs (...)` · ไฟล์ release ของ hello_rust บน Linux ขนาด 445,032 ไบต์ (ใช้เป็นตัวอย่างได้ แต่ต้องบอกว่าวัดบน Linux และต่างกันตามระบบ)


### 6.0.2 ข้อความ error ของคอมไพเลอร์ (ของจริงทั้งหมด ใช้ได้ทุกบท)

ไฟล์ต้นทางอยู่ใน `_verify/errs/` คอมไพล์ด้วย `rustc --edition 2024` ในเล่มให้เขียนเหมือนรันผ่าน `cargo run` **ในเล่มให้ยกเฉพาะตั้งแต่บรรทัด `error[Exxxx]` จนจบบล็อก help ตัดบรรทัด `error: aborting ...` และ `For more information ...` ท้ายออก** (เพราะ cargo พิมพ์บรรทัดท้ายต่างจาก rustc) ส่วน warning ที่ไม่เกี่ยวตัดได้ (คอมไพล์ในชื่อ src/main.rs และนับบรรทัดคอมเมนต์ "ตั้งใจ" แล้ว เลขบรรทัดจึงตรงกับโค้ดที่ยกมา ถ้าตัดหรือเพิ่มบรรทัดต้องแก้เลขในข้อความ error ให้ตรง)


**e0382** (บทที่ 7: ย้ายค่า String แล้วใช้ตัวเดิม)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let s1 = String::from("ข้าวมันไก่");
    let s2 = s1;
    println!("{s1}");
}
```

```text
error[E0382]: borrow of moved value: `s1`
 --> src/main.rs:5:16
  |
3 |     let s1 = String::from("ข้าวมันไก่");
  |         -- move occurs because `s1` has type `String`, which does not implement the `Copy` trait
4 |     let s2 = s1;
  |              -- value moved here
5 |     println!("{s1}");
  |                ^^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
4 |     let s2 = s1.clone();
  |                ++++++++

warning: unused variable: `s2`
 --> src/main.rs:4:9
  |
4 |     let s2 = s1;
  |         ^^ help: if this is intentional, prefix it with an underscore: `_s2`
  |
  = note: `#[warn(unused_variables)]` (part of `#[warn(unused)]`) on by default

error: aborting due to 1 previous error; 1 warning emitted

For more information about this error, try `rustc --explain E0382`.
```


**e0382_fn** (บทที่ 7: ส่ง String เข้าฟังก์ชันแล้วใช้ต่อ)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn eat(food: String) {
    println!("กิน {food}");
}

fn main() {
    let lunch = String::from("ข้าวมันไก่");
    eat(lunch);
    println!("{lunch}");
}
```

```text
error[E0382]: borrow of moved value: `lunch`
 --> src/main.rs:9:16
  |
7 |     let lunch = String::from("ข้าวมันไก่");
  |         ----- move occurs because `lunch` has type `String`, which does not implement the `Copy` trait
8 |     eat(lunch);
  |         ----- value moved here
9 |     println!("{lunch}");
  |                ^^^^^ value borrowed here after move
  |
note: consider changing this parameter type in function `eat` to borrow instead if owning the value isn't necessary
 --> src/main.rs:2:14
  |
2 | fn eat(food: String) {
  |    ---       ^^^^^^ this parameter takes ownership of the value
  |    |
  |    in this function
help: consider cloning the value if the performance cost is acceptable
  |
8 |     eat(lunch.clone());
  |              ++++++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0382`.
```


**e0499** (บทที่ 8: ยืมแบบแก้ไขได้สองครั้งพร้อมกัน)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let mut s = String::from("ชาไทย");
    let r1 = &mut s;
    let r2 = &mut s;
    println!("{r1}, {r2}");
}
```

```text
error[E0499]: cannot borrow `s` as mutable more than once at a time
 --> src/main.rs:5:14
  |
4 |     let r1 = &mut s;
  |              ------ first mutable borrow occurs here
5 |     let r2 = &mut s;
  |              ^^^^^^ second mutable borrow occurs here
6 |     println!("{r1}, {r2}");
  |                -- first borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0499`.
```


**e0502** (บทที่ 8: ถือ reference ไว้แล้ว push เข้า Vec)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let mut menu = vec![String::from("กาแฟ")];
    let first = &menu[0];
    menu.push(String::from("ชาเย็น"));
    println!("{first}");
}
```

```text
error[E0502]: cannot borrow `menu` as mutable because it is also borrowed as immutable
 --> src/main.rs:5:5
  |
4 |     let first = &menu[0];
  |                  ---- immutable borrow occurs here
5 |     menu.push(String::from("ชาเย็น"));
  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
6 |     println!("{first}");
  |                ----- immutable borrow later used here

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0502`.
```


**e0106** (บทที่ 8: คืน reference ของค่าที่ตายไปแล้ว (dangling))

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn dangle() -> &String {
    let s = String::from("ค่าไฟ");
    &s
}

fn main() {
    let r = dangle();
    println!("{r}");
}
```

```text
error[E0106]: missing lifetime specifier
 --> src/main.rs:2:16
  |
2 | fn dangle() -> &String {
  |                ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from
help: consider using the `'static` lifetime, but this is uncommon unless you're returning a borrowed value from a `const` or a `static`
  |
2 | fn dangle() -> &'static String {
  |                 +++++++
help: instead, you are more likely to want to return an owned value
  |
2 - fn dangle() -> &String {
2 + fn dangle() -> String {
  |

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0106`.
```


**e0384** (บทที่ 5: แก้ค่าตัวแปรที่ไม่มี mut)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let price = 50;
    println!("{price}");
    price = 60;
    println!("{price}");
}
```

```text
error[E0384]: cannot assign twice to immutable variable `price`
 --> src/main.rs:5:5
  |
3 |     let price = 50;
  |         ----- first assignment to `price`
4 |     println!("{price}");
5 |     price = 60;
  |     ^^^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
3 |     let mut price = 50;
  |         +++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0384`.
```


**e0308** (บทที่ 5: ชนิดไม่ตรง)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let amount: i64 = "50";
    println!("{amount}");
}
```

```text
error[E0308]: mismatched types
 --> src/main.rs:3:23
  |
3 |     let amount: i64 = "50";
  |                 ---   ^^^^ expected `i64`, found `&str`
  |                 |
  |                 expected due to this

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0308`.
```


**e0004** (บทที่ 9: match ไม่ครบทุกกรณี)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
enum Category {
    Food,
    Transport,
    Bills,
}

fn label(c: Category) -> &'static str {
    match c {
        Category::Food => "อาหาร",
        Category::Transport => "เดินทาง",
    }
}

fn main() {
    println!("{}", label(Category::Bills));
}
```

```text
error[E0004]: non-exhaustive patterns: `Category::Bills` not covered
  --> src/main.rs:9:11
   |
 9 |     match c {
   |           ^ pattern `Category::Bills` not covered
   |
note: `Category` defined here
  --> src/main.rs:2:6
   |
 2 | enum Category {
   |      ^^^^^^^^
...
 5 |     Bills,
   |     ----- not covered
   = note: the matched value is of type `Category`
help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
   |
11 ~         Category::Transport => "เดินทาง",
12 ~         Category::Bills => todo!(),
   |

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0004`.
```


**e0373** (บทที่ 15: thread::spawn โดยไม่มี move)

```rust
// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
use std::thread;

fn main() {
    let orders = vec!["ผัดไทย", "ต้มยำ"];
    let handle = thread::spawn(|| {
        println!("{orders:?}");
    });
    let _ = handle.join();
}
```

```text
error[E0373]: closure may outlive the current function, but it borrows `orders`, which is owned by the current function
 --> src/main.rs:6:32
  |
6 |     let handle = thread::spawn(|| {
  |                                ^^ may outlive borrowed value `orders`
7 |         println!("{orders:?}");
  |                    ------ `orders` is borrowed here
  |
note: function requires argument type to outlive `'static`
 --> src/main.rs:6:18
  |
6 |       let handle = thread::spawn(|| {
  |  __________________^
7 | |         println!("{orders:?}");
8 | |     });
  | |______^
help: to force the closure to take ownership of `orders` (and any other referenced variables), use the `move` keyword
  |
6 |     let handle = thread::spawn(move || {
  |                                ++++

error: aborting due to 1 previous error

For more information about this error, try `rustc --explain E0373`.
```


**panic_unwrap** (บทที่ 10: unwrap กับ Err ทำให้โปรแกรมล้ม (exit code 101))

```rust
fn main() {
    let text = "ห้าสิบ";
    let n: i64 = text.parse().unwrap();
    println!("{n}");
}
```

```text

thread 'main' (149) panicked at src/main.rs:3:31:
called `Result::unwrap()` on an `Err` value: ParseIntError { kind: InvalidDigit }
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
exit=101
```


**panic_index** (บทที่ 11: index เกินขนาด Vec (exit code 101))

```rust
fn main() {
    let prices = vec![50, 42, 65];
    let i = prices.len() + 7;
    println!("{}", prices[i]);
}
```

```text

thread 'main' (184) panicked at src/main.rs:4:26:
index out of bounds: the len is 3 but the index is 10
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
exit=101
```


**threads_ok** (บทที่ 15: แก้ด้วย move และนับร่วมกันด้วย Arc + Mutex)

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let orders = vec!["ผัดไทย", "ต้มยำ"];
    let handle = thread::spawn(move || {
        println!("{orders:?}");
    });
    let _ = handle.join();

    let counter = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();
    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            if let Ok(mut n) = counter.lock() {
                *n += 1;
            }
        }));
    }
    for h in handles {
        let _ = h.join();
    }
    if let Ok(n) = counter.lock() {
        println!("นับได้ {n}");
    }
}
```

```text
["ผ\u{e31}ดไทย", "ต\u{e49}มยำ"]
นับได้ 10
exit=0
```

**สังเกต (ใช้ในมุมนักพัฒนาได้):** `{:?}` พิมพ์ข้อความไทยแล้วสระบนและวรรณยุกต์กลายเป็นรหัส เช่น `ผ\u{e31}ดไทย` เพราะ Debug หนีอักขระที่เป็นเครื่องหมายประกอบ จะแสดงข้อความไทยให้คนอ่านต้องใช้ `{}` หรือวนพิมพ์ทีละตัว

**สังเกตเรื่องจัดคอลัมน์:** `{:<12}` นับเป็นจำนวนอักขระ ข้อความไทยที่มีสระบนล่างจึงดูไม่ตรงคอลัมน์ โค้ด tangnote จึงไม่จัดคอลัมน์ชื่อรายการ


### 6.0.3 โค้ดย่อยของบทที่ 5, 9, 11, 12 (โปรเจกต์ basics) และผลรัน

```rust
// โค้ดย่อยของบทที่ 5, 9, 11, 12 รวมไว้ทดสอบ
use std::fmt;

// บทที่ 5: repair_bill
fn repair_bill(parts: i64, hours: i64) -> i64 {
    let rate_per_hour = 300;
    parts + hours * rate_per_hour
}

// บทที่ 9: Option
fn find_price(menu: &[(&str, i64)], name: &str) -> Option<i64> {
    for (item, price) in menu {
        if *item == name {
            return Some(*price);
        }
    }
    None
}

// บทที่ 12: trait
trait Describe {
    fn describe(&self) -> String;
}

struct Coffee {
    size: String,
}

impl Describe for Coffee {
    fn describe(&self) -> String {
        format!("กาแฟแก้ว{}", self.size)
    }
}

fn print_all<T: Describe>(items: &[T]) {
    for item in items {
        println!("- {}", item.describe());
    }
}

fn largest<T: PartialOrd + Copy>(list: &[T]) -> Option<T> {
    let mut iter = list.iter();
    let mut max = *iter.next()?;
    for &x in iter {
        if x > max {
            max = x;
        }
    }
    Some(max)
}

struct Baht(i64);

impl fmt::Display for Baht {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} บาท", self.0)
    }
}

fn main() {
    // บทที่ 5
    let total = repair_bill(450, 2);
    println!("ค่าซ่อมรวม {total}");
    let x = 5;
    let x = x + 1;
    {
        let x = x * 2;
        println!("x ข้างใน {x}");
    }
    println!("x ข้างนอก {x}");
    let tup: (i32, f64, char) = (500, 6.4, 'ก');
    let (a, b, c) = tup;
    println!("{a} {b} {c}");

    // บทที่ 9
    let menu = [("ข้าวมันไก่", 50), ("กาแฟ", 65)];
    match find_price(&menu, "กาแฟ") {
        Some(p) => println!("กาแฟราคา {p}"),
        None => println!("ไม่มีในเมนู"),
    }
    if let Some(p) = find_price(&menu, "ชาไทย") {
        println!("ชาไทย {p}");
    } else {
        println!("ไม่มีชาไทย");
    }

    // บทที่ 11
    let amounts = vec![50, 42, 1250, 65];
    let big: Vec<i64> = amounts.iter().filter(|&&a| a > 60).copied().collect();
    let sum: i64 = amounts.iter().sum();
    let doubled: Vec<i64> = amounts.iter().map(|a| a * 2).collect();
    println!("{big:?} {sum} {doubled:?}");
    let words = "กิน ข้าว กิน น้ำ".split(' ');
    let mut counts = std::collections::HashMap::new();
    for w in words {
        *counts.entry(w).or_insert(0) += 1;
    }
    println!("{}", counts["กิน"]);

    // บทที่ 12
    print_all(&[
        Coffee {
            size: "เล็ก".to_string(),
        },
        Coffee {
            size: "ใหญ่".to_string(),
        },
    ]);
    println!("{:?} {:?}", largest(&[3, 9, 2]), largest::<i32>(&[]));
    println!("{}", Baht(1250));
}
```

```text
ค่าซ่อมรวม 1050
x ข้างใน 12
x ข้างนอก 6
500 6.4 ก
กาแฟราคา 65
ไม่มีชาไทย
[1250, 65] 1407 [100, 84, 2500, 130]
2
- กาแฟแก้วเล็ก
- กาแฟแก้วใหญ่
Some(9) None
1250 บาท
```

clippy เตือน `useless use of vec!` ที่ `let amounts = vec![...]` (ไม่ได้แก้ค่าทีหลัง ใช้ array ก็พอ) ในบทที่ 11 ใช้ Vec ได้เพราะกำลังสอน Vec


### 6.0.4 guess_number (บทที่ 6)

```toml
[package]
name = "guess_number"
version = "0.1.0"
edition = "2024"

[dependencies]
rand = "0.10"
```

```rust
// src/main.rs
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("ทายเลข 1 ถึง 100");
    let secret = rand::random_range(1..=100);
    let mut tries = 0;

    loop {
        println!("พิมพ์ตัวเลขที่ทาย:");
        let mut guess = String::new();
        if io::stdin().read_line(&mut guess).is_err() {
            println!("อ่านคีย์บอร์ดไม่ได้");
            continue;
        }
        if guess.is_empty() {
            println!("ไม่มีข้อมูลเข้ามาแล้ว เลิกเล่น");
            break;
        }

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => {
                println!("ต้องเป็นตัวเลขนะ");
                continue;
            }
        };
        tries += 1;

        match guess.cmp(&secret) {
            Ordering::Less => println!("น้อยไป"),
            Ordering::Greater => println!("มากไป"),
            Ordering::Equal => {
                println!("ถูกต้อง! ใช้ไป {tries} ครั้ง");
                break;
            }
        }
    }
}

// ทดสอบอีกแบบ: ใช้ trait ของ rand 0.10
#[allow(dead_code)]
fn alt() -> u32 {
    use rand::RngExt;
    rand::rng().random_range(1..=100)
}
```

ผลรันจริงเมื่อป้อน abc, 50, 25, 75 (เลขลับสุ่มทุกครั้ง):

```text
ทายเลข 1 ถึง 100
พิมพ์ตัวเลขที่ทาย:
ต้องเป็นตัวเลขนะ
พิมพ์ตัวเลขที่ทาย:
มากไป
พิมพ์ตัวเลขที่ทาย:
น้อยไป
พิมพ์ตัวเลขที่ทาย:
มากไป
```

- rand 0.10: ฟังก์ชัน `rand::random_range(1..=100)` ไม่ต้อง use trait ใด (ง่ายสุดสำหรับมือใหม่) · แบบที่ตำรา Rust ทางการใช้คือ `rand::rng().random_range(1..=100)` ต้องมี `use rand::RngExt;` (หรือ `use rand::prelude::*;`) ทั้งสองแบบคอมไพล์ผ่าน
- **ชื่อเก่าที่ AI มักเขียนผิด:** `rand::thread_rng()` และ `gen_range` ใช้ไม่ได้แล้วใน rand 0.9 ขึ้นไป · trait `Rng` เปลี่ยนชื่อเป็น `RngExt` ใน 0.10
- ฟังก์ชัน `alt()` ท้ายไฟล์มีไว้ทดสอบเท่านั้น ไม่ต้องใส่ในเล่ม · บรรทัด `if guess.is_empty()` กันลูปไม่จบเมื่อ stdin ปิด ใส่ในเล่มได้หรือตัดได้


### 6.0.5 tangnote (บทที่ 13 และ 14) ไฟล์เต็ม

```toml
[package]
name = "tangnote"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
clap = { version = "4", features = ["derive"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
```

```rust
// src/expense.rs
use std::collections::HashMap;
use std::fmt;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

impl fmt::Display for Category {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let name = match self {
            Category::Food => "อาหาร",
            Category::Transport => "เดินทาง",
            Category::Shopping => "ช้อปปิ้ง",
            Category::Bills => "บิล",
            Category::Other => "อื่น ๆ",
        };
        write!(f, "{name}")
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Expense {
    pub id: u32,
    pub title: String,
    pub amount: i64,
    pub category: Category,
}

pub fn parse_category(s: &str) -> Result<Category, String> {
    match s.trim().to_lowercase().as_str() {
        "food" | "อาหาร" => Ok(Category::Food),
        "transport" | "เดินทาง" => Ok(Category::Transport),
        "shopping" | "ช้อปปิ้ง" => Ok(Category::Shopping),
        "bills" | "บิล" => Ok(Category::Bills),
        "other" | "อื่น" => Ok(Category::Other),
        other => Err(format!("ไม่รู้จักหมวด '{other}'")),
    }
}

pub fn total_by_category(expenses: &[Expense]) -> HashMap<Category, i64> {
    let mut totals = HashMap::new();
    for e in expenses {
        *totals.entry(e.category).or_insert(0) += e.amount;
    }
    totals
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample() -> Vec<Expense> {
        vec![
            Expense {
                id: 1,
                title: "ข้าวมันไก่".to_string(),
                amount: 50,
                category: Category::Food,
            },
            Expense {
                id: 2,
                title: "รถไฟฟ้า".to_string(),
                amount: 42,
                category: Category::Transport,
            },
            Expense {
                id: 3,
                title: "กาแฟ".to_string(),
                amount: 65,
                category: Category::Food,
            },
        ]
    }

    #[test]
    fn parse_known_category() {
        assert_eq!(parse_category("food"), Ok(Category::Food));
        assert_eq!(parse_category(" อาหาร "), Ok(Category::Food));
    }

    #[test]
    fn parse_unknown_category() {
        assert!(parse_category("หวย").is_err());
    }

    #[test]
    fn total_food() {
        let totals = total_by_category(&sample());
        assert_eq!(totals.get(&Category::Food), Some(&115));
        assert_eq!(totals.get(&Category::Bills), None);
    }
}
```

```rust
// src/store.rs
use std::fs;
use std::path::Path;

use anyhow::Context;

use crate::expense::Expense;

pub fn load_expenses(path: &Path) -> anyhow::Result<Vec<Expense>> {
    if !path.exists() {
        return Ok(Vec::new());
    }
    let text =
        fs::read_to_string(path).with_context(|| format!("อ่านไฟล์ {} ไม่ได้", path.display()))?;
    let expenses = serde_json::from_str(&text)
        .with_context(|| format!("ไฟล์ {} ไม่ใช่ JSON ที่ถูกต้อง", path.display()))?;
    Ok(expenses)
}

pub fn save_expenses(path: &Path, expenses: &[Expense]) -> anyhow::Result<()> {
    let text = serde_json::to_string_pretty(expenses)?;
    fs::write(path, text).with_context(|| format!("เขียนไฟล์ {} ไม่ได้", path.display()))?;
    Ok(())
}
```

```rust
// src/main.rs
mod expense;
mod store;

use std::path::Path;

use clap::{Parser, Subcommand};

use expense::{Category, Expense, parse_category, total_by_category};

/// tangnote: จดรายจ่ายประจำวันจากหน้าจอ terminal
#[derive(Parser)]
#[command(version, about)]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Subcommand)]
enum Command {
    /// เพิ่มรายจ่ายใหม่
    Add {
        /// ชื่อรายการ เช่น ข้าวมันไก่
        title: String,
        /// จำนวนเงิน (บาท)
        amount: i64,
        /// หมวด: food, transport, shopping, bills, other
        #[arg(long, value_parser = parse_category, default_value = "other")]
        category: Category,
    },
    /// แสดงรายการทั้งหมด
    List,
    /// สรุปยอดตามหมวด
    Summary,
}

fn main() -> anyhow::Result<()> {
    let cli = Cli::parse();
    let path = Path::new("tangnote.json");
    let mut expenses = store::load_expenses(path)?;

    match cli.command {
        Command::Add {
            title,
            amount,
            category,
        } => {
            let id = expenses.iter().map(|e| e.id).max().unwrap_or(0) + 1;
            expenses.push(Expense {
                id,
                title,
                amount,
                category,
            });
            store::save_expenses(path, &expenses)?;
            println!("บันทึกรายการที่ {id} แล้ว");
        }
        Command::List => {
            for e in &expenses {
                println!("{}. {} {} บาท ({})", e.id, e.title, e.amount, e.category);
            }
        }
        Command::Summary => {
            let mut rows: Vec<(Category, i64)> = total_by_category(&expenses).into_iter().collect();
            rows.sort_by_key(|row| std::cmp::Reverse(row.1));
            for (category, total) in rows {
                println!("{category}: {total}");
            }
        }
    }
    Ok(())
}
```

บทที่ 13 ใช้ expense.rs + store.rs + main.rs แบบที่ยังไม่มี clap (เขียน main ทดลองเพิ่มรายการแล้วบันทึก) · บทที่ 14 ใส่ clap ตามไฟล์ main.rs ข้างบน

ผลรันจริง:

```text
$ tangnote add "ข้าวมันไก่" 50 --category food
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
  -h, --help                 Print help
```

ไฟล์ tangnote.json ที่ได้ (ต้นไฟล์):

```json
[
  {
    "id": 1,
    "title": "ข้าวมันไก่",
    "amount": 50,
    "category": "Food"
  },
```

- ในเล่มให้รันผ่าน `cargo run -- add ...` ก่อน แล้วค่อยสอน `cargo install --path .` เพื่อเรียกด้วยชื่อ `tangnote` ตรง ๆ (ทั้งสองคำสั่งเป็นของ cargo มาตรฐาน)
- ลำดับบรรทัดของ summary เรียงตามยอดมากไปน้อย (`sort_by_key` + `Reverse`) เพราะ HashMap ไม่มีลำดับ
- clippy เคยเตือนโค้ดเวอร์ชันแรก `rows.sort_by(|a, b| b.1.cmp(&a.1));` ว่า `consider using sort_by_key` (lint `clippy::unnecessary_sort_by`) และเสนอ `rows.sort_by_key(|a| std::cmp::Reverse(a.1));` ใช้เป็นตัวอย่างในบทที่ 17 ได้ (hook รัน clippy แล้ว Claude แก้ตาม)
- `cargo fmt` จะจัด struct literal ยาวให้ขึ้นบรรทัดละฟิลด์ (เห็นในไฟล์ข้างบน)

ผลเทสต์จริง:

```text
running 3 tests
test expense::tests::parse_unknown_category ... ok
test expense::tests::parse_known_category ... ok
test expense::tests::total_food ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
```


### 6.0.6 fetch_many (บทที่ 15)

```toml
[package]
name = "fetch_many"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
reqwest = "0.13"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

```rust
// src/main.rs
use std::time::Instant;

use tokio::task::JoinSet;

async fn fetch_size(client: reqwest::Client, url: String) -> anyhow::Result<(String, usize)> {
    let body = client.get(&url).send().await?.text().await?;
    Ok((url, body.len()))
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let urls = [
        "https://www.rust-lang.org",
        "https://crates.io",
        "https://doc.rust-lang.org/book/",
    ];
    let client = reqwest::Client::new();
    let start = Instant::now();

    let mut tasks = JoinSet::new();
    for url in urls {
        tasks.spawn(fetch_size(client.clone(), url.to_string()));
    }

    while let Some(joined) = tasks.join_next().await {
        match joined? {
            Ok((url, size)) => println!("{url} ขนาด {size} ไบต์"),
            Err(e) => println!("ดึงไม่สำเร็จ: {e}"),
        }
    }
    println!("ใช้เวลารวม {:?}", start.elapsed());
    Ok(())
}
```

ผลรันจริง (ลำดับและเวลาเปลี่ยนทุกครั้ง เพราะงานไหนเสร็จก่อนพิมพ์ก่อน):

```text
https://doc.rust-lang.org/book/ ขนาด 22496 ไบต์
https://www.rust-lang.org ขนาด 18595 ไบต์
https://crates.io ขนาด 667 ไบต์
ใช้เวลารวม 1.046840163s
```

- reqwest 0.13 ไม่เปิด feature อะไรเพิ่มก็ใช้ `.text()` ได้ · `.json()` ต้องเปิด feature `json` (ใช้ในบทที่ 18)
- reqwest 0.13 ใช้ rustls + aws-lc เป็นค่าเริ่มต้น บน Windows ต้องมี C compiler (MSVC Build Tools ที่ติดตั้งในบทที่ 3 อยู่แล้ว) ส่วน NASM เอกสาร aws-lc-rs บอกว่ามีไฟล์สำเร็จรูปสำรองไว้ ยังไม่ได้ทดสอบบน Windows จริง ห้ามเขียนว่า "ต้องติดตั้ง NASM" เป็นข้อบังคับ ให้เขียนเป็นทางแก้ถ้า build ล้ม


### 6.0.7 tangnote_web (บทที่ 16)

```toml
[package]
name = "tangnote_web"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
axum = "0.8"
serde = { version = "1", features = ["derive"] }
tokio = { version = "1", features = ["full"] }
```

```rust
// src/main.rs
mod expense;

use std::collections::HashMap;
use std::sync::{Arc, Mutex};

use axum::{Json, Router, extract::State, http::StatusCode, routing::get};
use serde::Deserialize;

use expense::{Category, Expense, total_by_category};

type Db = Arc<Mutex<Vec<Expense>>>;

#[derive(Deserialize)]
struct NewExpense {
    title: String,
    amount: i64,
    category: Category,
}

async fn list_expenses(State(db): State<Db>) -> Result<Json<Vec<Expense>>, StatusCode> {
    let list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(list.clone()))
}

async fn add_expense(
    State(db): State<Db>,
    Json(input): Json<NewExpense>,
) -> Result<(StatusCode, Json<Expense>), StatusCode> {
    if input.amount <= 0 {
        return Err(StatusCode::BAD_REQUEST);
    }
    let mut list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let id = list.iter().map(|e| e.id).max().unwrap_or(0) + 1;
    let expense = Expense {
        id,
        title: input.title,
        amount: input.amount,
        category: input.category,
    };
    list.push(expense.clone());
    Ok((StatusCode::CREATED, Json(expense)))
}

async fn summary(State(db): State<Db>) -> Result<Json<HashMap<String, i64>>, StatusCode> {
    let list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let totals = total_by_category(&list)
        .into_iter()
        .map(|(category, total)| (category.to_string(), total))
        .collect();
    Ok(Json(totals))
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let db: Db = Arc::new(Mutex::new(Vec::new()));

    let app = Router::new()
        .route("/expenses", get(list_expenses).post(add_expense))
        .route("/summary", get(summary))
        .with_state(db);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
    println!("เปิดเซิร์ฟเวอร์ที่ http://127.0.0.1:3000");
    axum::serve(listener, app).await?;
    Ok(())
}
```

`src/expense.rs` คัดลอกจาก tangnote (ถ้าไม่ได้ใช้ `parse_category` คอมไพเลอร์จะเตือน `function parse_category is never used` เป็น warning ไม่ใช่ error)

ผลทดสอบจริงด้วย curl:

```text
$ curl -X POST localhost:3000/expenses -H 'content-type: application/json' -d '{"title":"ข้าวมันไก่","amount":50,"category":"Food"}'
{"id":1,"title":"ข้าวมันไก่","amount":50,"category":"Food"}            (สถานะ 201)
$ curl -X POST ... -d '{"title":"x","amount":-1,"category":"Food"}'
(ไม่มีเนื้อหา สถานะ 400)
$ curl localhost:3000/expenses
[{"id":1,"title":"ข้าวมันไก่","amount":50,"category":"Food"},{"id":2,"title":"รถไฟฟ้า","amount":42,"category":"Transport"},{"id":3,"title":"กาแฟ","amount":65,"category":"Food"}]
$ curl localhost:3000/summary
{"เดินทาง":42,"อาหาร":115}
```

- axum 0.8: path parameter เขียน `/{id}` ไม่ใช่ `/:id` (แบบเก่า panic ตอนเริ่มโปรแกรม) · โค้ดต้นแบบยังไม่มี path parameter ถ้าบทจะสอน `GET /expenses/{id}` ให้ใช้ `axum::extract::Path` และวงเล็บปีกกา
- `axum::serve(listener, app).await?` ใช้ `?` ได้เพราะ 0.8 คืน `io::Result` · ห้ามคัด README จาก branch main ของ axum (เป็น 0.9 ที่ยังไม่ออก)
- บน Windows PowerShell `curl` เป็น alias ของ Invoke-WebRequest ในบางรุ่น ให้แนะนำ `curl.exe` (ข้อนี้เป็นความรู้ทั่วไป ไม่ได้ทดสอบในรอบนี้ ถ้าจะเขียนให้เขียนแบบมีเงื่อนไข)


### 6.0.8 ask_claude (บทที่ 18)

```toml
[package]
name = "ask_claude"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
reqwest = { version = "0.13", features = ["json"] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

```rust
// src/main.rs
use anyhow::{Context, bail};
use serde::Deserialize;
use serde_json::json;

const API_URL: &str = "https://api.anthropic.com/v1/messages";
const MODEL: &str = "claude-sonnet-5-5";

#[derive(Deserialize)]
struct ApiResponse {
    content: Vec<ContentBlock>,
}

#[derive(Deserialize)]
struct ContentBlock {
    #[serde(rename = "type")]
    kind: String,
    text: Option<String>,
}

async fn ask(client: &reqwest::Client, api_key: &str, prompt: &str) -> anyhow::Result<String> {
    let body = json!({
        "model": MODEL,
        "max_tokens": 1024,
        "messages": [
            { "role": "user", "content": prompt }
        ]
    });

    let resp = client
        .post(API_URL)
        .header("x-api-key", api_key)
        .header("anthropic-version", "2026-10-21")
        .json(&body)
        .send()
        .await
        .context("ส่งคำขอไปที่ API ไม่สำเร็จ")?;

    let status = resp.status();
    if !status.is_success() {
        let detail = resp.text().await.unwrap_or_default();
        bail!("API ตอบกลับ {status}: {detail}");
    }

    let data: ApiResponse = resp.json().await.context("อ่านคำตอบจาก API ไม่ได้")?;
    let answer: String = data
        .content
        .into_iter()
        .filter(|block| block.kind == "text")
        .filter_map(|block| block.text)
        .collect();
    Ok(answer)
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let api_key = std::env::var("ANTHROPIC_API_KEY").context("ยังไม่ได้ตั้งตัวแปร ANTHROPIC_API_KEY")?;
    let client = reqwest::Client::new();
    let answer = ask(&client, &api_key, "อธิบาย ownership ของ Rust ใน 3 ประโยค").await?;
    println!("{answer}");
    Ok(())
}
```

ผลรันจริง (ไม่ได้ใช้คีย์จริง จึงไม่มีคำตอบจากโมเดล ห้ามแต่งคำตอบของ Claude เป็นผลลัพธ์ในเล่ม ให้บอกเป็นคำว่าจะได้คำอธิบายกลับมา):

```text
$ cargo run
Error: ยังไม่ได้ตั้งตัวแปร ANTHROPIC_API_KEY

Caused by:
    environment variable not found
$ ANTHROPIC_API_KEY=sk-invalid cargo run
Error: API ตอบกลับ 401 Unauthorized: {"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"},"request_id":"req_..."}
```

- ไม่มี temperature / top_p / top_k ใน body เพราะ API version 2026-10-21 ลบออกแล้ว (ส่งไปจะได้ 400)
- ตั้งคีย์บน Windows PowerShell: `$env:ANTHROPIC_API_KEY = "..."` (มีผลเฉพาะหน้าต่างนั้น) บน macOS/Linux: `export ANTHROPIC_API_KEY=...` ห้ามพิมพ์คีย์จริงในเล่ม ใช้ `sk-ant-...` แทน
- `unwrap_or_default()` ใช้ได้ (ไม่ใช่ `.unwrap()`) เพราะไม่ล้มโปรแกรม


### 6.0.9 tangnote_mcp (บทที่ 19)

```toml
[package]
name = "tangnote_mcp"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
rmcp = { version = "3.12", features = ["server", "macros", "transport-io"] }
schemars = "1"
serde = { version = "1", features = ["derive"] }
serde_json = "1"
tokio = { version = "1", features = ["macros", "rt-multi-thread", "io-std"] }
```

```rust
// src/main.rs
mod expense;
mod store;

use std::path::PathBuf;

use rmcp::{
    ServiceExt, handler::server::wrapper::Parameters, schemars, tool, tool_router, transport::stdio,
};
use serde::Deserialize;

use expense::{Expense, parse_category, total_by_category};

#[derive(Debug, Deserialize, schemars::JsonSchema)]
struct AddExpenseParams {
    /// ชื่อรายการ เช่น ข้าวมันไก่
    title: String,
    /// จำนวนเงินเป็นบาท ต้องมากกว่า 0
    amount: i64,
    /// หมวด: food, transport, shopping, bills, other
    category: String,
}

#[derive(Clone)]
struct Tangnote {
    path: PathBuf,
}

#[tool_router(server_handler)]
impl Tangnote {
    #[tool(description = "เพิ่มรายจ่ายใหม่ลงไฟล์ tangnote.json")]
    fn add_expense(&self, Parameters(p): Parameters<AddExpenseParams>) -> Result<String, String> {
        if p.amount <= 0 {
            return Err("จำนวนเงินต้องมากกว่า 0".to_string());
        }
        let category = parse_category(&p.category)?;
        let mut expenses = store::load_expenses(&self.path).map_err(|e| e.to_string())?;
        let id = expenses.iter().map(|e| e.id).max().unwrap_or(0) + 1;
        expenses.push(Expense {
            id,
            title: p.title,
            amount: p.amount,
            category,
        });
        store::save_expenses(&self.path, &expenses).map_err(|e| e.to_string())?;
        Ok(format!("บันทึกรายการที่ {id} แล้ว"))
    }

    #[tool(description = "สรุปยอดรายจ่ายแยกตามหมวด")]
    fn summary(&self) -> Result<String, String> {
        let expenses = store::load_expenses(&self.path).map_err(|e| e.to_string())?;
        let mut lines = Vec::new();
        for (category, total) in total_by_category(&expenses) {
            lines.push(format!("{category}: {total}"));
        }
        if lines.is_empty() {
            return Ok("ยังไม่มีรายการ".to_string());
        }
        Ok(lines.join("\n"))
    }
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // ห้าม println! ในโปรแกรมนี้ เพราะ stdout เป็นช่องคุยกับ Claude
    let dir = std::env::var("CLAUDE_PROJECT_DIR").unwrap_or_else(|_| ".".to_string());
    let path = PathBuf::from(dir).join("tangnote.json");
    eprintln!("tangnote_mcp ใช้ไฟล์ {}", path.display());

    let service = Tangnote { path }.serve(stdio()).await?;
    service.waiting().await?;
    Ok(())
}
```

`src/expense.rs` และ `src/store.rs` คัดลอกจาก tangnote ทั้งไฟล์

ผลทดสอบจริง (ส่ง JSON-RPC ทาง stdin เหมือนที่ Claude Code ทำ):

```text
(stderr) tangnote_mcp ใช้ไฟล์ /tmp/mcp/tangnote.json
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"rmcp","version":"3.12.1"}}}
{"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"add_expense","description":"เพิ่มรายจ่ายใหม่ลงไฟล์ tangnote.json","inputSchema":{...,"properties":{"amount":{"description":"จำนวนเงินเป็นบาท ต้องมากกว่า 0","format":"int64","type":"integer"},"category":{...},"title":{...}},"required":["title","amount","category"],"type":"object"}},{"name":"summary","description":"สรุปยอดรายจ่ายแยกตามหมวด","inputSchema":{"properties":{},"type":"object"}}]}}
{"jsonrpc":"2.0","id":5,"result":{"content":[{"type":"text","text":"จำนวนเงินต้องมากกว่า 0"}],"isError":true}}
{"jsonrpc":"2.0","id":4,"result":{"content":[{"type":"text","text":"ยังไม่มีรายการ"}],"isError":false}}
{"jsonrpc":"2.0","id":3,"result":{"content":[{"type":"text","text":"บันทึกรายการที่ 1 แล้ว"}],"isError":false}}
```

- คอมเมนต์ `///` บนฟิลด์ของ `AddExpenseParams` กลายเป็น `description` ใน inputSchema ที่ Claude เห็น (ยืนยันจากผลข้างบน) จึงควรเขียนให้ชัด
- เครื่องมือที่คืน `Err(...)` จะส่ง `isError: true` กลับไปให้ Claude อ่านเหตุผลได้ ไม่ทำให้ server ล้ม
- **คำขอถูกประมวลผลพร้อมกัน:** ในการทดสอบส่ง add (id 3) แล้วตามด้วย summary (id 4) ทันที คำตอบของ summary กลับมาก่อนและยังไม่เห็นรายการใหม่ ใช้ในมุมนักพัฒนาได้: ถ้าให้ Claude เรียกหลายเครื่องมือติดกัน ข้อมูลในไฟล์อาจยังไม่อัปเดต งานจริงควรใช้ Mutex หรือฐานข้อมูล
- การทดสอบนี้ส่ง `initialize` แบบ protocolVersion 2025-06-18 ซึ่ง rmcp 3.12.1 ยังรองรับ (spec ใหม่ 2026-07-28 เลิก handshake นี้แล้ว) ในเล่มจึงไม่ควรสอน JSON-RPC ทีละบรรทัด ให้ยกแค่ผล tools/list และ tools/call เพื่อให้เห็นภาพ
- server ใช้ `eprintln!` เท่านั้น ห้าม `println!` (stdout เป็นช่องคุย MCP)
- serverInfo name เป็น "rmcp" ค่าเริ่มต้นของ crate (ไม่ต้องอธิบายในเล่มก็ได้)
- เพิ่มเข้า Claude Code (รูปแบบคำสั่งจากเอกสารทางการ ปรับเป็นของเรา ยังไม่ได้รันกับ Claude Code จริง): `cargo build --release` แล้ว `claude mcp add --transport stdio tangnote -- /พาธเต็ม/target/release/tangnote_mcp` (Windows ไฟล์ลงท้าย .exe)
