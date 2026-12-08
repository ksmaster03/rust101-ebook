use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let orders = vec!["ผัดไทย", "ต้มยำ"];
    let handle = thread::spawn(move || {
        println!("{orders:?}");
    });
    let _ = handle.join();

    let counter = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();
    for _ in 0..10 {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            if let Ok(mut n) = counter.lock() {
                *n += 1;
            }
        }));
    }
    for h in handles {
        let _ = h.join();
    }
    if let Ok(n) = counter.lock() {
        println!("นับได้ {n}");
    }
}
