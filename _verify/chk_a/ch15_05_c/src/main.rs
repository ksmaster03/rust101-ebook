// src/main.rs
use std::time::Instant;

use tokio::task::JoinSet;

async fn fetch_size(client: reqwest::Client, url: String) -> anyhow::Result<(String, usize)> {
    let body = client.get(&url).send().await?.text().await?;
    Ok((url, body.len()))
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let urls = [
        "https://www.rust-lang.org",
        "https://crates.io",
        "https://doc.rust-lang.org/book/",
    ];
    let client = reqwest::Client::new();
    let start = Instant::now();

    for url in urls {
        match fetch_size(client.clone(), url.to_string()).await {
            Ok((url, size)) => println!("{url} ขนาด {size} ไบต์"),
            Err(e) => println!("ดึงไม่สำเร็จ: {e}"),
        }
    }
    println!("ใช้เวลารวม {:?}", start.elapsed());
    Ok(())
}
