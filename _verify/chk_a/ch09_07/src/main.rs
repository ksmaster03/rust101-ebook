// src/main.rs
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

impl Category {
    fn label(&self) -> &'static str {
        match self {
            Category::Food => "อาหาร",
            Category::Transport => "เดินทาง",
            Category::Shopping => "ช้อปปิ้ง",
            Category::Bills => "บิล",
            Category::Other => "อื่น ๆ",
        }
    }
}

struct Expense {
    id: u32,
    title: String,
    amount: i64,
    category: Category,
}

impl Expense {
    fn new(id: u32, title: &str, amount: i64, category: Category) -> Expense {
        Expense {
            id,
            title: String::from(title),
            amount,
            category,
        }
    }

    fn describe(&self) -> String {
        format!(
            "#{} {} {} บาท ({})",
            self.id,
            self.title,
            self.amount,
            self.category.label()
        )
    }
}

fn most_expensive(expenses: &[Expense]) -> Option<&Expense> {
    let mut best: Option<&Expense> = None;
    for e in expenses {
        let is_bigger = match best {
            Some(b) => e.amount > b.amount,
            None => true,
        };
        if is_bigger {
            best = Some(e);
        }
    }
    best
}

fn main() {
    let expenses = [
        Expense::new(1, "ข้าวมันไก่", 50, Category::Food),
        Expense::new(2, "รถไฟฟ้า", 42, Category::Transport),
        Expense::new(3, "ค่าไฟ", 1250, Category::Bills),
        Expense::new(4, "กาแฟ", 65, Category::Food),
    ];
    for e in &expenses {
        println!("{}", e.describe());
    }
    match most_expensive(&expenses) {
        Some(e) => println!("แพงที่สุด: {}", e.title),
        None => println!("ยังไม่มีรายการ"),
    }
    match most_expensive(&[]) {
        Some(e) => println!("แพงที่สุด: {}", e.title),
        None => println!("ยังไม่มีรายการ"),
    }
}
