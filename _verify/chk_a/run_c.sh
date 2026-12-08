cd /c
export CARGO_TARGET_DIR=/t
out=$(cd ch09_02_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch09_02_c"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD ch09_02_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch09_03_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch09_03_c"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD ch09_03_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch15_05_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch15_05_c"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD ch15_05_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch16_02_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch16_02_c"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD ch16_02_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch18_02_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch18_02_c"; echo "$out" | grep -E "^warning" -A4 | head -12 | sed "s/^/    /"; else echo "BAD ch18_02_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
