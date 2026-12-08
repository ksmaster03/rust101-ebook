cd /c
export CARGO_TARGET_DIR=/t
out=$(cd ch05_05_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch05_05_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch05_05_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch10_06_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch10_06_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch10_06_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch10_07_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch10_07_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch10_07_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch12_06_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch12_06_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch12_06_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch13_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch13_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch13_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch14_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch14_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch14_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
out=$(cd ch19_c && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  ch19_c"; echo "$out" | grep -E "^warning" | head -4 | sed "s/^/    /"; else echo "BAD ch19_c"; echo "$out" | grep -E "^error" -A8 | head -40 | sed "s/^/    /"; fi
echo "##### ch05_05_c run"; /t/debug/ch05_05_c
echo "##### ch10_06_c run"; /t/debug/ch10_06_c
echo "##### ch10_07_c run"; /t/debug/ch10_07_c
echo "##### ch12_06_c run"; /t/debug/ch12_06_c
echo "##### ch13 test"; (cd ch13_c && cargo test -q 2>&1 | grep -E "test result|panicked|FAILED|failures" )
