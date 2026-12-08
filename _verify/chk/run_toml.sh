cd /c; export CARGO_TARGET_DIR=/t2
for d in ch13_c ch14_c ch19_c; do out=$(cd $d && cargo build 2>&1); if [ $? -eq 0 ]; then echo "OK  $d"; else echo "BAD $d"; echo "$out" | grep -E "^error" -A6 | head -20; fi; done
cd ch14_c && /t2/debug/ch14_c --help | head -12
cd /c/ch19_c && printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"t","version":"0"}}}' '{"jsonrpc":"2.0","method":"notifications/initialized"}' '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | timeout 5 /t2/debug/ch19_c 2>/dev/null | cut -c1-400
