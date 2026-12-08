const RATE_PER_HOUR: i64 = 300;

fn repair_bill(parts: i64, hours: i64) -> i64 {
    parts + hours * RATE_PER_HOUR
}

fn main() {
    println!("{}", repair_bill(1200, 2));
}
