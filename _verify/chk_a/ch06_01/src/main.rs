// src/main.rs
fn main() {
    let guess = 42;
    let secret = 57;
    if guess < secret {
        println!("น้อยไป");
    } else if guess > secret {
        println!("มากไป");
    } else {
        println!("ถูกต้อง");
    }
}
