// src/main.rs
fn main() {
    let text = "ห้าสิบ";
    match text.parse::<i64>() {
        Ok(n) => println!("ได้เลข {n}"),
        Err(_) => println!("'{text}' ไม่ใช่ตัวเลข ลองพิมพ์เป็นเลขอารบิก เช่น 50"),
    }
}
