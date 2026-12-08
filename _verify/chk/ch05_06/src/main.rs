// src/main.rs
const RATE_PER_HOUR: i64 = 300;

// คิดค่าซ่อม: ค่าอะไหล่ บวก ชั่วโมงงาน คูณ ค่าแรงต่อชั่วโมง
fn repair_bill(parts: i64, hours: i64) -> i64 {
    parts + hours * RATE_PER_HOUR
}

fn main() {
    let shop = "ร้านภูผาคอม";
    let parts = 450;
    let hours = 2;
    let total = repair_bill(parts, hours);

    println!("{shop}");
    println!("ค่าอะไหล่ {parts} บาท");
    println!("ค่าแรง {hours} ชั่วโมง ชั่วโมงละ {RATE_PER_HOUR} บาท");
    println!("ค่าซ่อมรวม {total} บาท");
}
