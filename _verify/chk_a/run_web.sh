cd /c; export CARGO_TARGET_DIR=/t
(cd ch16_01 && cargo build -q 2>/dev/null); /t/debug/ch16_01 & P=$!; sleep 2
echo "##### hello"; curl -s http://127.0.0.1:3000/; echo; kill $P; sleep 1
(cd ch16_02_c && cargo build -q 2>/dev/null); /t/debug/ch16_02_c & P=$!; sleep 2
cd web
curl -s -X POST http://127.0.0.1:3000/expenses -H "content-type: application/json" -d "@food.json" -w "\n[%{http_code}]\n"
curl -s -X POST http://127.0.0.1:3000/expenses -H "content-type: application/json" -d "@train.json" -w "\n[%{http_code}]\n"
curl -s -X POST http://127.0.0.1:3000/expenses -H "content-type: application/json" -d "@coffee.json" -w "\n[%{http_code}]\n"
curl -s -X POST http://127.0.0.1:3000/expenses -H "content-type: application/json" -d "@bad.json" -w "\n[%{http_code}]\n"
curl -s http://127.0.0.1:3000/expenses; echo
curl -s http://127.0.0.1:3000/summary; echo
kill $P
