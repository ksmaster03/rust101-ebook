// src/main.rs
use anyhow::{Context, bail};
use serde::Deserialize;
use serde_json::json;

const API_URL: &str = "https://api.anthropic.com/v1/messages";
const MODEL: &str = "claude-sonnet-5-5";

#[derive(Deserialize)]
struct ApiResponse {
    content: Vec<ContentBlock>,
}

#[derive(Deserialize)]
struct ContentBlock {
    #[serde(rename = "type")]
    kind: String,
    text: Option<String>,
}

async fn ask(client: &reqwest::Client, api_key: &str, prompt: &str) -> anyhow::Result<String> {
    let body = json!({
        "model": MODEL,
        "max_tokens": 1024,
        "messages": [
            { "role": "user", "content": prompt }
        ]
    });

    let resp = client
        .post(API_URL)
        .header("x-api-key", api_key)
        .header("anthropic-version", "2026-10-21")
        .json(&body)
        .send()
        .await
        .context("ส่งคำขอไปที่ API ไม่สำเร็จ")?;

    let status = resp.status();
    if !status.is_success() {
        let detail = resp.text().await.unwrap_or_default();
        bail!("API ตอบกลับ {status}: {detail}");
    }

    let data: ApiResponse = resp.json().await.context("อ่านคำตอบจาก API ไม่ได้")?;
    let answer: String = data
        .content
        .into_iter()
        .filter(|block| block.kind == "text")
        .filter_map(|block| block.text)
        .collect();
    Ok(answer)
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let api_key = std::env::var("ANTHROPIC_API_KEY").context("ยังไม่ได้ตั้งตัวแปร ANTHROPIC_API_KEY")?;
    let client = reqwest::Client::new();
    let answer = ask(&client, &api_key, "อธิบาย ownership ของ Rust ใน 3 ประโยค").await?;
    println!("{answer}");
    Ok(())
}
