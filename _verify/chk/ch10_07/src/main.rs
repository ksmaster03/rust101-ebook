// src/main.rs (main ใหม่ แทนที่ main เดิม)
fn main() {
    let inputs = [
        ("50", "อาหาร"),
        ("ห้าสิบ", "อาหาร"),
        ("65", "หวย"),
        ("-5", "bills"),
    ];
    for (amount, category) in inputs {
        match parse_input(amount, category) {
            Ok((a, c)) => println!("จด {a} บาท หมวด {c:?}"),
            Err(msg) => println!("ข้ามรายการนี้: {msg}"),
        }
    }
}
