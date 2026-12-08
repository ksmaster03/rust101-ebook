// โค้ดนี้คอมไพล์ไม่ผ่าน (ตั้งใจ)
use std::thread;

fn main() {
    let orders = vec!["ผัดไทย", "ต้มยำ"];
    let handle = thread::spawn(|| {
        println!("{orders:?}");
    });
    let _ = handle.join();
}
