// src/main.rs
trait Describe {
    fn describe(&self) -> String;
}

struct Coffee {
    size: String,
}

struct Receipt {
    title: String,
    amount: i64,
}

impl Describe for Coffee {
    fn describe(&self) -> String {
        format!("กาแฟแก้ว{}", self.size)
    }
}

impl Describe for Receipt {
    fn describe(&self) -> String {
        format!("ใบเสร็จ {} ยอด {} บาท", self.title, self.amount)
    }
}

fn show(item: &impl Describe) {
    println!("{}", item.describe());
}

fn print_all<T: Describe>(items: &[T]) {
    for item in items {
        println!("- {}", item.describe());
    }
}

// ต่อท้าย trait Describe, Coffee, Receipt จากหัวข้อแรก (ใช้แทน main เดิมของไฟล์นั้น)
fn describe_all(items: &[Box<dyn Describe>]) {
    for item in items {
        println!("- {}", item.describe());
    }
}

fn main() {
    let items: Vec<Box<dyn Describe>> = vec![
        Box::new(Coffee { size: "ใหญ่".to_string() }),
        Box::new(Receipt { title: "ค่าไฟ".to_string(), amount: 1250 }),
    ];
    describe_all(&items);
}
