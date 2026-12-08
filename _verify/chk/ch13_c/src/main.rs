// src/main.rs
mod expense;
mod store;

use std::path::Path;

use expense::{Category, Expense, parse_category, total_by_category};

fn main() -> anyhow::Result<()> {
    let path = Path::new("tangnote.json");
    let mut expenses = store::load_expenses(path)?;

    let category = match parse_category("อาหาร") {
        Ok(category) => category,
        Err(message) => anyhow::bail!(message),
    };
    let id = expenses.iter().map(|e| e.id).max().unwrap_or(0) + 1;
    expenses.push(Expense {
        id,
        title: "ข้าวมันไก่".to_string(),
        amount: 50,
        category,
    });
    store::save_expenses(path, &expenses)?;
    println!("บันทึกรายการที่ {id} แล้ว");

    for e in &expenses {
        println!("{}. {} {} บาท ({})", e.id, e.title, e.amount, e.category);
    }
    let totals = total_by_category(&expenses);
    let food = totals.get(&Category::Food).copied().unwrap_or(0);
    println!("หมวดอาหารรวม {food} บาท");
    Ok(())
}
