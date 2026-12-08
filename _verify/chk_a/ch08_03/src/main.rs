// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let mut s = String::from("ชาไทย");
    let r1 = &mut s;
    let r2 = &mut s;
    println!("{r1}, {r2}");
}
