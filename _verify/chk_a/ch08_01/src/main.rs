// src/main.rs
fn total(amounts: &Vec<i64>) -> i64 {
    let mut sum = 0;
    for a in amounts {
        sum += a;
    }
    sum
}

fn main() {
    let amounts = vec![50, 42, 1250, 65];
    let sum = total(&amounts);
    println!("รวม {sum} บาท จาก {} รายการ", amounts.len());
}
