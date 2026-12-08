// src/main.rs
fn main() {
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 3 {
            break count * 10;
        }
    };
    println!("loop ได้ {result}");

    let mut n = 3;
    while n > 0 {
        println!("นับถอยหลัง {n}");
        n -= 1;
    }

    for i in 1..=5 {
        if i % 2 == 0 {
            continue;
        }
        println!("เลขคี่ {i}");
    }
}
