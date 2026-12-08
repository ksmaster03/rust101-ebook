// src/main.rs
fn main() {
    let mut s = String::from("ชาไทย");

    let r1 = &mut s;
    r1.push_str(" เย็น");
    println!("{r1}");

    let r2 = &mut s;
    r2.push_str(" ไม่หวาน");
    println!("{r2}");
}
