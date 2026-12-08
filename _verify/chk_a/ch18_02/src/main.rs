#![allow(dead_code, unused)]
fn main() {
// ใน fn main แทนที่บรรทัดคำถามเดิมด้วยสองส่วนนี้
let data = std::fs::read_to_string("tangnote.json")
    .context("อ่านไฟล์ tangnote.json ไม่ได้ ลองรัน tangnote add ก่อน")?;
let prompt = format!(
    "ด้านล่างคือรายจ่ายของฉันในรูป JSON (amount หน่วยเป็นบาท)\n\
     สรุปเป็นภาษาไทย 3 ถึง 4 ประโยค บอกหมวดที่ใช้เยอะที่สุด \
     ห้ามเดาข้อมูลที่ไม่มีในรายการ\n\n{data}"
);
// แล้วเรียก ask(&client, &api_key, &prompt) แทนข้อความเดิม

}
