// src/main.rs
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

struct Expense {
    id: u32,
    title: String,
    amount: i64,
    category: Category,
}

fn main() {
    let mut coffee = Expense {
        id: 4,
        title: String::from("กาแฟ"),
        amount: 65,
        category: Category::Food,
    };
    println!("{} {} บาท", coffee.title, coffee.amount);
    coffee.amount = 70;
    println!("ราคาใหม่ {} บาท", coffee.amount);
}
