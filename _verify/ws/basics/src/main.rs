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
