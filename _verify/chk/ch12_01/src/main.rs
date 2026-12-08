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

fn main() {
    let coffee = Coffee { size: "เล็ก".to_string() };
    let receipt = Receipt { title: "ค่าไฟ".to_string(), amount: 1250 };
    show(&coffee);
    show(&receipt);
    print_all(&[
        Coffee { size: "เล็ก".to_string() },
        Coffee { size: "ใหญ่".to_string() },
    ]);
}
