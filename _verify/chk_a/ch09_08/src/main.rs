// src/main.rs
use std::mem::size_of;

fn main() {
    println!("{}", size_of::<Option<&i32>>() == size_of::<&i32>());
}
