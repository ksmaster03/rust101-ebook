// src/main.rs
use std::io;

fn main() {
    println!("พิมพ์ตัวเลข:");
    let mut text = String::new();
    io::stdin().read_line(&mut text).expect("อ่านคีย์บอร์ดไม่ได้");
    let number: u32 = match text.trim().parse() {
        Ok(n) => n,
        Err(_) => {
            println!("ต้องเป็นตัวเลขนะ");
            return;
        }
    };
    println!("คุณพิมพ์ {number}");
}
