use std::collections::HashMap;

fn main() {
    let mut menu: HashMap<&str, i64> = HashMap::new();
    menu.insert("ข้าวมันไก่", 50);
    menu.insert("กาแฟ", 65);
    menu.insert("กาแฟ", 70);
    match menu.get("กาแฟ") {
        Some(price) => println!("กาแฟราคา {price}"),
        None => println!("ไม่มีในเมนู"),
    }

    let words = "กิน ข้าว กิน น้ำ".split(' ');
    let mut counts = HashMap::new();
    for w in words {
        *counts.entry(w).or_insert(0) += 1;
    }
    println!("กิน {} ครั้ง", counts["กิน"]);
}
