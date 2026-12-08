// src/main.rs
fn main() {
    let button = 2;
    match button {
        1 => println!("น้ำเปล่า"),
        2 => println!("น้ำส้ม"),
        3 | 4 => println!("ชา"),
        _ => println!("ไม่มีปุ่มนี้"),
    }
}
