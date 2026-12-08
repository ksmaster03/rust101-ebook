// src/main.rs
use std::fmt;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Default)]
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    #[default]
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

#[derive(Debug, Clone)]
struct Expense {
    id: u32,
    title: String,
    amount: i64,
    category: Category,
}

impl fmt::Display for Expense {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "#{} {} ({}) {} บาท", self.id, self.title, self.category, self.amount)
    }
}

fn main() {
    let lunch = Expense {
        id: 1,
        title: "ข้าวมันไก่".to_string(),
        amount: 50,
        category: Category::Food,
    };
    println!("{lunch}");
    for c in [Category::Food, Category::Transport, Category::Shopping, Category::Bills, Category::Other] {
        println!("{c}");
    }
    println!("{:?} {}", Category::default(), Category::Food == Category::Food);
    let copy = lunch.clone();
    println!("{}", copy.amount);
}
