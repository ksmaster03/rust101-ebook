fn main() {
    let word = "สวัสดี";
    println!("นับไบต์ได้ {}", word.len());
    println!("นับตัวอักษรได้ {}", word.chars().count());
    let first = &word[0..3];
    println!("ตัดสามไบต์แรกได้ {first}");
}
