// src/main.rs
mod expense;

use std::collections::HashMap;
use std::sync::{Arc, Mutex};

use axum::{Json, Router, extract::State, http::StatusCode, routing::get};
use serde::Deserialize;

use expense::{Category, Expense, total_by_category};

type Db = Arc<Mutex<Vec<Expense>>>;

#[derive(Deserialize)]
struct NewExpense {
    title: String,
    amount: i64,
    category: Category,
}

async fn list_expenses(State(db): State<Db>) -> Result<Json<Vec<Expense>>, StatusCode> {
    let list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(list.clone()))
}

async fn add_expense(
    State(db): State<Db>,
    Json(input): Json<NewExpense>,
) -> Result<(StatusCode, Json<Expense>), StatusCode> {
    if input.amount <= 0 {
        return Err(StatusCode::BAD_REQUEST);
    }
    let mut list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let id = list.iter().map(|e| e.id).max().unwrap_or(0) + 1;
    let expense = Expense {
        id,
        title: input.title,
        amount: input.amount,
        category: input.category,
    };
    list.push(expense.clone());
    Ok((StatusCode::CREATED, Json(expense)))
}

async fn summary(State(db): State<Db>) -> Result<Json<HashMap<String, i64>>, StatusCode> {
    let list = db.lock().map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let totals = total_by_category(&list)
        .into_iter()
        .map(|(category, total)| (category.to_string(), total))
        .collect();
    Ok(Json(totals))
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let db: Db = Arc::new(Mutex::new(Vec::new()));

    let app = Router::new()
        .route("/expenses", get(list_expenses).post(add_expense))
        .route("/summary", get(summary))
        .with_state(db);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
    println!("เปิดเซิร์ฟเวอร์ที่ http://127.0.0.1:3000");
    axum::serve(listener, app).await?;
    Ok(())
}
