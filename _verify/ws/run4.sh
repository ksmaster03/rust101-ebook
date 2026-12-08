cd /w
rustup component add clippy rustfmt >/dev/null 2>&1
cargo fmt --all && echo "fmt done"
cargo clippy -q --workspace --all-targets 2>&1 | grep -E "^(warning|error)" | sort | uniq -c
cargo test -q -p tangnote 2>&1 | grep "test result"
