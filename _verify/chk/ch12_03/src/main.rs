// src/main.rs
#[derive(Debug, Default)]
struct Draft {
    title: String,
    amount: i64,
    done: bool,
}

fn main() {
    let d = Draft { title: "กาแฟ".to_string(), ..Default::default() };
    println!("{} {} {}", d.title, d.amount, d.done);
}
