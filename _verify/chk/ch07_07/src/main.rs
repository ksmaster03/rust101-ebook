// src/main.rs
fn main() {
    let shop = "ร้านข้าวแกง";
    let mut order = String::from("ข้าวมันไก่");
    order.push_str(" ไข่ดาว");
    println!("{shop}: {order}");
}
