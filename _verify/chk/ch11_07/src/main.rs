// src/main.rs
use std::collections::HashMap;

#[allow(dead_code)]
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

#[allow(dead_code)]
#[derive(Debug, Clone)]
struct Expense {
    id: u32,
    title: String,
    amount: i64,
    category: Category,
}

// แบบที่ 1: ลูปธรรมดา
fn total_by_category(expenses: &[Expense]) -> HashMap<Category, i64> {
    let mut totals = HashMap::new();
    for e in expenses {
        *totals.entry(e.category).or_insert(0) += e.amount;
    }
    totals
}

// แบบที่ 2: iterator
fn total_by_category_iter(expenses: &[Expense]) -> HashMap<Category, i64> {
    expenses.iter().fold(HashMap::new(), |mut totals, e| {
        *totals.entry(e.category).or_insert(0) += e.amount;
        totals
    })
}

fn main() {
    let expenses = vec![
        Expense { id: 1, title: "ข้าวมันไก่".to_string(), amount: 50, category: Category::Food },
        Expense { id: 2, title: "รถไฟฟ้า".to_string(), amount: 42, category: Category::Transport },
        Expense { id: 3, title: "ค่าไฟ".to_string(), amount: 1250, category: Category::Bills },
        Expense { id: 4, title: "กาแฟ".to_string(), amount: 65, category: Category::Food },
    ];
    let totals = total_by_category(&expenses);
    let mut rows: Vec<(Category, i64)> = totals.into_iter().collect();
    rows.sort_by(|a, b| b.1.cmp(&a.1));
    for (category, total) in &rows {
        println!("{category:?} รวม {total} บาท");
    }

    let totals2 = total_by_category_iter(&expenses);
    println!("แบบที่ 2 หมวดอาหาร {}", totals2[&Category::Food]);
}
