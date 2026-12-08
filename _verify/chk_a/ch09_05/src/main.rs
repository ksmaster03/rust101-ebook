// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
enum Category {
    Food,
    Transport,
    Bills,
}

fn label(c: Category) -> &'static str {
    match c {
        Category::Food => "อาหาร",
        Category::Transport => "เดินทาง",
    }
}

fn main() {
    println!("{}", label(Category::Bills));
}
