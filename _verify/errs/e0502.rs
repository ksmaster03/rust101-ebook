// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
fn main() {
    let mut menu = vec![String::from("กาแฟ")];
    let first = &menu[0];
    menu.push(String::from("ชาเย็น"));
    println!("{first}");
}
