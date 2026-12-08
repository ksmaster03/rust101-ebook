set -e
cd /w
echo "== test"; cargo test -q -p tangnote 2>&1 | tail -5
echo "== basics"; cargo run -q -p basics
echo "== guess"; printf 'abc\n50\n25\n75\n' | cargo run -q -p guess_number | head -20
echo "== tangnote"; mkdir -p /tmp/tn && cd /tmp/tn
B=/w/target/debug/tangnote
$B add "ข้าวมันไก่" 50 --category food
$B add "รถไฟฟ้า" 42 --category transport
$B add "ค่าไฟ" 1250 --category bills
$B add "กาแฟ" 65 --category อาหาร
$B list; $B summary
$B add "หวย" 80 --category lotto || true
$B --help; $B add --help
cat tangnote.json | head -8
echo "== fetch"; /w/target/debug/fetch_many || true
echo "== ask (no key)"; /w/target/debug/ask_claude || true
echo "== ask (bad key)"; ANTHROPIC_API_KEY=sk-invalid /w/target/debug/ask_claude || true
