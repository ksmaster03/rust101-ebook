// src/main.rs
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}

fn main() {
    let a = String::from("ข้าวมันไก่");
    let b = "กาแฟ";
    let result = longest(&a, b);
    println!("ชื่อที่ยาวกว่าคือ {result}");
}
