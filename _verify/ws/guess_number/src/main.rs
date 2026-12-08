// src/main.rs
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("ทายเลข 1 ถึง 100");
    let secret = rand::random_range(1..=100);
    let mut tries = 0;

    loop {
        println!("พิมพ์ตัวเลขที่ทาย:");
        let mut guess = String::new();
        if io::stdin().read_line(&mut guess).is_err() {
            println!("อ่านคีย์บอร์ดไม่ได้");
            continue;
        }
        if guess.is_empty() {
            println!("ไม่มีข้อมูลเข้ามาแล้ว เลิกเล่น");
            break;
        }

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => {
                println!("ต้องเป็นตัวเลขนะ");
                continue;
            }
        };
        tries += 1;

        match guess.cmp(&secret) {
            Ordering::Less => println!("น้อยไป"),
            Ordering::Greater => println!("มากไป"),
            Ordering::Equal => {
                println!("ถูกต้อง! ใช้ไป {tries} ครั้ง");
                break;
            }
        }
    }
}

// ทดสอบอีกแบบ: ใช้ trait ของ rand 0.10
#[allow(dead_code)]
fn alt() -> u32 {
    use rand::RngExt;
    rand::rng().random_range(1..=100)
}
