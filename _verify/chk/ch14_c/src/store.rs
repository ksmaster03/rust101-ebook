// src/store.rs
use std::fs;
use std::path::Path;

use anyhow::Context;

use crate::expense::Expense;

pub fn load_expenses(path: &Path) -> anyhow::Result<Vec<Expense>> {
    if !path.exists() {
        return Ok(Vec::new());
    }
    let text =
        fs::read_to_string(path).with_context(|| format!("อ่านไฟล์ {} ไม่ได้", path.display()))?;
    let expenses = serde_json::from_str(&text)
        .with_context(|| format!("ไฟล์ {} ไม่ใช่ JSON ที่ถูกต้อง", path.display()))?;
    Ok(expenses)
}

pub fn save_expenses(path: &Path, expenses: &[Expense]) -> anyhow::Result<()> {
    let text = serde_json::to_string_pretty(expenses)?;
    fs::write(path, text).with_context(|| format!("เขียนไฟล์ {} ไม่ได้", path.display()))?;
    Ok(())
}
