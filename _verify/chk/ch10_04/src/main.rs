#![allow(dead_code, unused)]
// src/main.rs (ส่วนที่ 1 ของโปรแกรมเต็ม)
#[derive(Debug)]
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

fn parse_category(s: &str) -> Result<Category, String> {
    match s.trim().to_lowercase().as_str() {
        "food" | "อาหาร" => Ok(Category::Food),
        "transport" | "เดินทาง" => Ok(Category::Transport),
        "shopping" | "ช้อปปิ้ง" => Ok(Category::Shopping),
        "bills" | "บิล" => Ok(Category::Bills),
        "other" | "อื่น" => Ok(Category::Other),
        other => Err(format!("ไม่รู้จักหมวด '{other}'")),
    }
}


fn main() {}
