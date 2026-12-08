// src/main.rs (ส่วนที่ 1 ของโปรแกรมเต็ม)
#[derive(Debug)]
enum Category {
    Food,
    Transport,
    Shopping,
    Bills,
    Other,
}

fn parse_category(s: &str) -> Result<Category, String> {
    match s.trim().to_lowercase().as_str() {
        "food" | "อาหาร" => Ok(Category::Food),
        "transport" | "เดินทาง" => Ok(Category::Transport),
        "shopping" | "ช้อปปิ้ง" => Ok(Category::Shopping),
        "bills" | "บิล" => Ok(Category::Bills),
        "other" | "อื่น" => Ok(Category::Other),
        other => Err(format!("ไม่รู้จักหมวด '{other}'")),
    }
}
// src/main.rs (ส่วนที่ 2 ต่อท้ายส่วนที่ 1)
fn parse_amount(s: &str) -> Result<i64, String> {
    match s.trim().parse::<i64>() {
        Ok(n) if n > 0 => Ok(n),
        Ok(_) => Err(format!("จำนวนเงินต้องมากกว่าศูนย์ แต่ได้ '{}'", s.trim())),
        Err(_) => Err(format!("อ่านจำนวนเงินไม่ได้: '{}'", s.trim())),
    }
}
// src/main.rs (ส่วนที่ 3 ต่อท้ายส่วนที่ 2)
fn parse_input(amount: &str, category: &str) -> Result<(i64, Category), String> {
    let amount = parse_amount(amount)?;
    let category = parse_category(category)?;
    Ok((amount, category))
}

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
