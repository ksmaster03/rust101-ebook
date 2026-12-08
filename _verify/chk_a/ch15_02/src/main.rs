use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();

    for id in 1..=3 {
        let tx = tx.clone();
        thread::spawn(move || {
            let _ = tx.send(format!("พนักงานคนที่ {id} ทำออร์เดอร์เสร็จ"));
        });
    }
    drop(tx);

    for msg in rx {
        println!("{msg}");
    }
}
