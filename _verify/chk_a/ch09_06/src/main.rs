// src/main.rs
fn find_price(menu: &[(&str, i64)], name: &str) -> Option<i64> {
    for (item, price) in menu {
        if *item == name {
            return Some(*price);
        }
    }
    None
}

fn main() {
    let menu = [("ข้าวมันไก่", 50), ("กาแฟ", 65)];
    match find_price(&menu, "กาแฟ") {
        Some(p) => println!("กาแฟราคา {p}"),
        None => println!("ไม่มีในเมนู"),
    }
    if let Some(p) = find_price(&menu, "ชาไทย") {
        println!("ชาไทย {p}");
    } else {
        println!("ไม่มีชาไทย");
    }
}
