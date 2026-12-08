cd /tmp
echo "== cargo new"; cargo new hello_rust 2>&1; cd hello_rust; cat Cargo.toml; cat src/main.rs
echo "== cargo run"; cargo run 2>&1
echo "== cargo check"; cargo check 2>&1
echo "== cargo test (empty)"; cargo test 2>&1 | tail -6
echo "== cargo build --release"; cargo build --release 2>&1; ls -la target/release/hello_rust | awk '{print $5}'
echo "== rustup comps"; rustup component list --installed 2>&1
cd /w
echo "== clippy tangnote"; rustup component add clippy rustfmt >/dev/null 2>&1; cargo clippy -q -p tangnote 2>&1 | head -30
echo "== fmt check"; cargo fmt -p tangnote --check 2>&1 | head -20
echo "== test output full"; cargo test -p tangnote 2>&1 | tail -12
