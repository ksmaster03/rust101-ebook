// src/main.rs
use axum::{Router, routing::get};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let app = Router::new().route("/", get(|| async { "สวัสดีจาก axum" }));

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await?;
    println!("เปิดเซิร์ฟเวอร์ที่ http://127.0.0.1:3000");
    axum::serve(listener, app).await?;
    Ok(())
}
