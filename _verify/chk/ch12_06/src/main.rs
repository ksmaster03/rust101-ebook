// ต่อท้าย trait Describe, Coffee, Receipt จากหัวข้อแรก (ใช้แทน main เดิมของไฟล์นั้น)
fn describe_all(items: &[Box<dyn Describe>]) {
    for item in items {
        println!("- {}", item.describe());
    }
}

fn main() {
    let items: Vec<Box<dyn Describe>> = vec![
        Box::new(Coffee { size: "ใหญ่".to_string() }),
        Box::new(Receipt { title: "ค่าไฟ".to_string(), amount: 1250 }),
    ];
    describe_all(&items);
}
