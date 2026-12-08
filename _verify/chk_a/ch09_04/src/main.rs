// src/main.rs
enum Payment {
    Cash,
    Card(u16),
    Transfer { bank: String },
}

fn main() {
    let p = Payment::Card(1234);
    if let Payment::Card(last4) = p {
        println!("บัตรเลขท้าย {last4}");
    }
}
