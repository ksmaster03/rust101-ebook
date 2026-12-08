// src/main.rs
#[derive(Debug)]
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

#[derive(Debug)]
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
        format!("#{} {} {} บาท", self.id, self.title, self.amount)
    }
}

fn main() {
    let coffee = Expense::new(4, "Coffee", 65, Category::Food);
    println!("{:?}", coffee);
}
