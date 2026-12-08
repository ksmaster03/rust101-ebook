cd /c; export CARGO_TARGET_DIR=/t
echo "##### ch09_03_c"; (cd ch09_03_c && cargo run -q 2>/dev/null)
echo "##### ch06_05 abc"; (cd ch06_05 && printf 'abc\n' | timeout 10 cargo run -q 2>/dev/null | head -5)
for d in ch08_03 ch08_05 ch08_07 ch09_05; do echo "##### $d"; (cd $d && cargo build -q 2>&1 | sed -n '1,/^$/p;/^note/,/^$/p;/^help/,/^$/p' | head -40); done
