// src/main.rs
fn add_expense(amounts: &mut Vec<i64>, amount: i64) {
    amounts.push(amount);
}

fn main() {
    let mut amounts = vec![50, 42];
    add_expense(&mut amounts, 1250);
    add_expense(&mut amounts, 65);
    println!("{amounts:?}");
}
