fn main() {
    let amounts = vec![50, 42, 1250, 65];

    let belt = amounts.iter().map(|a| {
        println!("กำลังคูณ {a}");
        a * 2
    });
    println!("สร้างสายพานแล้ว แต่ยังไม่ได้เดิน");
    let result: Vec<i64> = belt.collect();
    println!("{result:?}");
}
