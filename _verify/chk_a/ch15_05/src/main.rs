#![allow(dead_code, unused)]
fn main() {
    for url in urls {
        match fetch_size(client.clone(), url.to_string()).await {
            Ok((url, size)) => println!("{url} ขนาด {size} ไบต์"),
            Err(e) => println!("ดึงไม่สำเร็จ: {e}"),
        }
    }

}
