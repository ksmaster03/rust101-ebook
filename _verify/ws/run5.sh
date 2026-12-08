mkdir -p /tmp/p/src
cd /e
for f in e0382 e0382_fn e0499 e0502 e0106 e0384 e0308 e0373 e0004; do echo "----- $f"; cp $f.rs /tmp/p/src/main.rs; cd /tmp/p; rustc --edition 2024 -o /tmp/x src/main.rs 2>&1; cd /e; done
for f in panic_unwrap panic_index threads_ok; do echo "----- $f"; cp $f.rs /tmp/p/src/main.rs; cd /tmp/p; rustc --edition 2024 -o /tmp/$f src/main.rs 2>&1 && /tmp/$f 2>&1; echo "exit=$?"; cd /e; done
