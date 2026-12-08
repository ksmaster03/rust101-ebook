// src/main.rs (ส่วนที่ 3 ต่อท้ายส่วนที่ 2)
fn parse_input(amount: &str, category: &str) -> Result<(i64, Category), String> {
    let amount = parse_amount(amount)?;
    let category = parse_category(category)?;
    Ok((amount, category))
}

fn main() -> Result<(), String> {
    let (amount, category) = parse_input("50", "อาหาร")?;
    println!("จด {amount} บาท หมวด {category:?}");
    Ok(())
}
