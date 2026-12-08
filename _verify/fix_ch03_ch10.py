# ใส่ข้อความ error จริงในบท 3 และผล Debug จริงของ main ที่คืน Err ในบท 10 (ผลจาก _verify/spot/run.sh)
import io

P = "D:/Project/rust101-ebook/"


def rep(p, a, b):
    s = io.open(P + p, encoding="utf-8").read()
    assert s.count(a) == 1, (p, a[:40])
    io.open(P + p, "w", encoding="utf-8").write(s.replace(a, b))
    print("ok", p)


err3 = """```text
$ cargo check
    Checking hello_rust v0.1.0 (/home/you/hello_rust)
error: expected `;`, found `println`
 --> src/main.rs:3:30
  |
3 |     println!("Hello, world!")
  |                              ^ help: add `;` here
4 |     println!("นี่คือโปรแกรม Rust โปรแกรมแรกของฉัน");
  |     ------- unexpected token

error: could not compile `hello_rust` (bin "hello_rust") due to 1 previous error
```

"""

rep("raw/ch03.md",
    "เราลืม `;` ท้ายบรรทัดแรกในปีกกา พอสั่ง `cargo check` compiler จะไม่ยอมแปล ข้อความขึ้นต้นด้วยคำว่า error และบอกว่าคาดหวังเครื่องหมาย `;` แต่เจอบรรทัด println ถัดไปก่อน",
    "เราลืม `;` ท้ายบรรทัดแรกในปีกกา พอสั่ง `cargo check` compiler จะไม่ยอมแปล และตอบกลับแบบนี้ (path ในวงเล็บบรรทัดที่สองจะเป็นโฟลเดอร์บนเครื่องคุณ)\n\n"
    + err3
    + "ข้อความขึ้นต้นด้วยคำว่า error และบอกว่าคาดหวังเครื่องหมาย `;` แต่เจอบรรทัด println ถัดไปก่อน ตำแหน่ง `3:30` ชี้ท้ายบรรทัดที่ 3 พอดี และบรรทัด help ก็บอกตรง ๆ ว่าให้เติม `;` ตรงนั้น")

dbg = "Error: \"อ\\u{e48}านจำนวนเง\\u{e34}นไม\\u{e48}ได\\u{e49}: 'ห\\u{e49}าส\\u{e34}บ'\""
rep("raw/ch10.md",
    "ข้อความนั้นพิมพ์แบบ Debug (ตัวเดียวกับ `{:?}`) ซึ่งตัวอักษรไทยจะกลายเป็นรหัสอ่านยาก อยากให้ผู้ใช้เห็นไทยสวย ให้ match ใน `main` เองแล้วพิมพ์ด้วย `{}`",
    "ข้อความนั้นพิมพ์แบบ Debug (ตัวเดียวกับ `{:?}`) ซึ่งสระบน สระล่าง และวรรณยุกต์จะกลายเป็นรหัสอ่านยาก แบบนี้\n\n```text\n"
    + dbg
    + "\n```\n\nอยากให้ผู้ใช้เห็นไทยสวย ให้ match ใน `main` เองแล้วพิมพ์ด้วย `{}`")
