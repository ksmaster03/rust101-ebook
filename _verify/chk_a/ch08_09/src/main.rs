// src/main.rs
fn total(amounts: &[i64]) -> i64 {
    let mut sum = 0;
    for a in amounts {
        sum += a;
    }
    sum
}

fn main() {
    let amounts = vec![50, 42, 1250, 65];
    let all = total(&amounts);
    let first_two = total(&amounts[0..2]);
    println!("ทั้งหมด {all} บาท สองรายการแรก {first_two} บาท");
}
