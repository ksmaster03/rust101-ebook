// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn eat(food: String) {
    println!("กิน {food}");
}

fn main() {
    let lunch = String::from("ข้าวมันไก่");
    eat(lunch);
    println!("{lunch}");
}
