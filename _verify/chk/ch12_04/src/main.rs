// src/main.rs
fn largest<T: PartialOrd + Copy>(list: &[T]) -> Option<T> {
    let mut iter = list.iter();
    let mut max = *iter.next()?;
    for &x in iter {
        if x > max {
            max = x;
        }
    }
    Some(max)
}

fn main() {
    println!("{:?} {:?}", largest(&[3, 9, 2]), largest::<i32>(&[]));
    println!("{:?}", largest(&[1.5, 0.2]));
    println!("{:?}", largest(&['k', 'z', 'a']));
}
