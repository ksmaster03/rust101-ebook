// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn dangle() -> &String {
    let s = String::from("ค่าไฟ");
    &s
}

fn main() {
    let r = dangle();
    println!("{r}");
}
