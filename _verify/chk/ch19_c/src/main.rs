// src/main.rs
mod expense;
mod store;

use std::path::PathBuf;

use rmcp::{
    ServiceExt, handler::server::wrapper::Parameters, schemars, tool, tool_router, transport::stdio,
};
use serde::Deserialize;

use expense::{Expense, parse_category, total_by_category};

#[derive(Debug, Deserialize, schemars::JsonSchema)]
struct AddExpenseParams {
    /// ชื่อรายการ เช่น ข้าวมันไก่
    title: String,
    /// จำนวนเงินเป็นบาท ต้องมากกว่า 0
    amount: i64,
    /// หมวด: food, transport, shopping, bills, other
    category: String,
}

#[derive(Clone)]
struct Tangnote {
    path: PathBuf,
}

#[tool_router(server_handler)]
impl Tangnote {
    #[tool(description = "เพิ่มรายจ่ายใหม่ลงไฟล์ tangnote.json")]
    fn add_expense(&self, Parameters(p): Parameters<AddExpenseParams>) -> Result<String, String> {
        if p.amount <= 0 {
            return Err("จำนวนเงินต้องมากกว่า 0".to_string());
        }
        let category = parse_category(&p.category)?;
        let mut expenses = store::load_expenses(&self.path).map_err(|e| e.to_string())?;
        let id = expenses.iter().map(|e| e.id).max().unwrap_or(0) + 1;
        expenses.push(Expense {
            id,
            title: p.title,
            amount: p.amount,
            category,
        });
        store::save_expenses(&self.path, &expenses).map_err(|e| e.to_string())?;
        Ok(format!("บันทึกรายการที่ {id} แล้ว"))
    }

    #[tool(description = "สรุปยอดรายจ่ายแยกตามหมวด")]
    fn summary(&self) -> Result<String, String> {
        let expenses = store::load_expenses(&self.path).map_err(|e| e.to_string())?;
        let mut lines = Vec::new();
        for (category, total) in total_by_category(&expenses) {
            lines.push(format!("{category}: {total}"));
        }
        if lines.is_empty() {
            return Ok("ยังไม่มีรายการ".to_string());
        }
        Ok(lines.join("\n"))
    }
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // ห้าม println! ในโปรแกรมนี้ เพราะ stdout เป็นช่องคุยกับ Claude
    let dir = std::env::var("CLAUDE_PROJECT_DIR").unwrap_or_else(|_| ".".to_string());
    let path = PathBuf::from(dir).join("tangnote.json");
    eprintln!("tangnote_mcp ใช้ไฟล์ {}", path.display());

    let service = Tangnote { path }.serve(stdio()).await?;
    service.waiting().await?;
    Ok(())
}
