#![allow(dead_code, unused)]
// src/main.rs (ส่วนที่ 2 ต่อท้ายส่วนที่ 1)
fn parse_amount(s: &str) -> Result<i64, String> {
    match s.trim().parse::<i64>() {
        Ok(n) if n > 0 => Ok(n),
        Ok(_) => Err(format!("จำนวนเงินต้องมากกว่าศูนย์ แต่ได้ '{}'", s.trim())),
        Err(_) => Err(format!("อ่านจำนวนเงินไม่ได้: '{}'", s.trim())),
    }
}


fn main() {}
