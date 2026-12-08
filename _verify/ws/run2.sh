cd /w
cargo build -q -p tangnote -p tangnote_web -p tangnote_mcp 2>&1 | grep -v dead_code | head -3
echo "== tangnote list"; mkdir -p /tmp/tn && cd /tmp/tn
/w/target/debug/tangnote add "ข้าวมันไก่" 50 --category food >/dev/null; /w/target/debug/tangnote list
echo "== web"; /w/target/debug/tangnote_web & sleep 1
curl -s -X POST localhost:3000/expenses -H 'content-type: application/json' -d @/w/web1.json -w ' [%{http_code}]\n'
curl -s -X POST localhost:3000/expenses -H 'content-type: application/json' -d @/w/web2.json -w ' [%{http_code}]\n'
curl -s -X POST localhost:3000/expenses -H 'content-type: application/json' -d @/w/web3.json -w ' [%{http_code}]\n'
curl -s -X POST localhost:3000/expenses -H 'content-type: application/json' -d '{"title":"x","amount":-1,"category":"Food"}' -w ' [%{http_code}]\n'
curl -s localhost:3000/expenses -w ' [%{http_code}]\n'
curl -s localhost:3000/summary -w ' [%{http_code}]\n'
kill %1
echo "== mcp"; mkdir -p /tmp/mcp && cd /tmp/mcp
(cat /w/mcp_in.jsonl; sleep 2) | CLAUDE_PROJECT_DIR=/tmp/mcp /w/target/debug/tangnote_mcp
echo; cat /tmp/mcp/tangnote.json
echo "== errors"
cd /e
for f in e0382 e0382_fn e0499 e0502 e0106 e0384 e0308 e0373 e0004; do echo "----- $f"; rustc --edition 2024 -o /tmp/x $f.rs 2>&1; done
for f in panic_unwrap panic_index threads_ok; do echo "----- $f"; rustc --edition 2024 -o /tmp/$f $f.rs 2>&1 && /tmp/$f 2>&1; echo "exit=$?"; done
