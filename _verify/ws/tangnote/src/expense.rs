// src/expense.rs
use std::collections::HashMap;
use std::fmt;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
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

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Expense {
    pub id: u32,
    pub title: String,
    pub amount: i64,
    pub category: Category,
}

pub fn parse_category(s: &str) -> Result<Category, String> {
    match s.trim().to_lowercase().as_str() {
        "food" | "อาหาร" => Ok(Category::Food),
        "transport" | "เดินทาง" => Ok(Category::Transport),
        "shopping" | "ช้อปปิ้ง" => Ok(Category::Shopping),
        "bills" | "บิล" => Ok(Category::Bills),
        "other" | "อื่น" => Ok(Category::Other),
        other => Err(format!("ไม่รู้จักหมวด '{other}'")),
    }
}

pub fn total_by_category(expenses: &[Expense]) -> HashMap<Category, i64> {
    let mut totals = HashMap::new();
    for e in expenses {
        *totals.entry(e.category).or_insert(0) += e.amount;
    }
    totals
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample() -> Vec<Expense> {
        vec![
            Expense {
                id: 1,
                title: "ข้าวมันไก่".to_string(),
                amount: 50,
                category: Category::Food,
            },
            Expense {
                id: 2,
                title: "รถไฟฟ้า".to_string(),
                amount: 42,
                category: Category::Transport,
            },
            Expense {
                id: 3,
                title: "กาแฟ".to_string(),
                amount: 65,
                category: Category::Food,
            },
        ]
    }

    #[test]
    fn parse_known_category() {
        assert_eq!(parse_category("food"), Ok(Category::Food));
        assert_eq!(parse_category(" อาหาร "), Ok(Category::Food));
    }

    #[test]
    fn parse_unknown_category() {
        assert!(parse_category("หวย").is_err());
    }

    #[test]
    fn total_food() {
        let totals = total_by_category(&sample());
        assert_eq!(totals.get(&Category::Food), Some(&115));
        assert_eq!(totals.get(&Category::Bills), None);
    }
}
