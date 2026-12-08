// src/main.rs
fn main() {
    let mut prices: Vec<i64> = Vec::new();
    prices.push(50);
    prices.push(42);
    prices.push(65);

    println!("ช่องแรกคือ {}", prices[0]);
    match prices.get(10) {
        Some(p) => println!("ช่องที่ 10 คือ {p}"),
        None => println!("ไม่มีช่องที่ 10"),
    }
    for p in &prices {
        println!("จ่ายไป {p} บาท");
    }
}
