fn main() {
    let amounts = vec![50, 42, 1250, 65];

    let limit = 60;
    let big: Vec<i64> = amounts.iter().copied().filter(|a| *a > limit).collect();
    let sum: i64 = amounts.iter().sum();
    let doubled: Vec<i64> = amounts.iter().map(|a| a * 2).collect();
    println!("{big:?} {sum} {doubled:?}");
}
