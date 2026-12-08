# ข้อที่ main session เปิดตรวจเอง (8 ธ.ค. 2569)

## Stack Overflow Developer Survey 2026 (ตารางจริง ดึงผ่าน r.jina.ai จาก https://survey.stackoverflow.co/2026/technology/data)
- หัวตาราง Admired and Desired: "26% want to use Rust, 67% of Rust users want to continue using Rust"
- แถว Rust: Desired 26.3% · Admired 67.4% · ฐาน "All Respondents · n = 14,099" · นิยาม: Desired = "Want to use" / Admired = "Have used" & "Want to use"
- ภาษาที่ admired สูงกว่า Rust ในตาราง: Odin 82.4% (desired 0.5%), Elm 94.1% (desired 0.1%) ทั้งสองมีผู้ใช้น้อยมาก · Elixir 62.1%
- ตารางภาษาที่ใช้: Rust 2,542 คน = 18.0% ของผู้ตอบ (n = 14,099)
- วิธีเขียนในเล่ม: "ผลสำรวจ Stack Overflow ปี 2026 (ข้อมูลที่เผยแพร่ ณ ธ.ค. 2569) คนที่ใช้ Rust อยู่ 67.4% อยากใช้ต่อ ลดจาก 72% ของปี 2025
  แต่ผู้ตอบปี 2026 น้อยกว่าปีก่อนมาก จึงเทียบข้ามปีตรง ๆ ไม่ได้" ห้ามเขียนว่า Rust ยังเป็นอันดับหนึ่งในปี 2026 (ตารางมีภาษาเล็กที่สูงกว่า)

## Docker image rust:latest (ทดสอบในเครื่อง)
- rustc 1.100.1 (20ddd0171 2026-11-25) · cargo 1.100.1 (3acc79c0c 2026-11-05)
- โปรเจกต์ edition 2024 + serde/serde_json คอมไพล์และรันผ่าน พิมพ์ภาษาไทยถูกต้อง
