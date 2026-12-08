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
