// src/main.rs
fn main() {
    let mut menu = vec![String::from("กาแฟ")];
    let first = &menu[0];
    println!("{first}");
    menu.push(String::from("ชาเย็น"));
    println!("{}", menu.len());
}
