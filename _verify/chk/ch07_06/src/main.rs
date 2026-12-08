// src/main.rs
fn eat(food: String) -> String {
    println!("กิน {food}");
    food
}

fn main() {
    let lunch = String::from("ข้าวมันไก่");
    let lunch = eat(lunch);
    println!("{lunch} ยังอยู่");
}
