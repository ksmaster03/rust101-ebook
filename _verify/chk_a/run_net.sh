cd /c; export CARGO_TARGET_DIR=/t
for d in ch15_02 ch15_03 ch15_04 ch15_05_c; do echo "##### $d"; (cd $d && timeout 60 cargo run -q 2>&1 | grep -v "^warning\|^ *|\|^ *-->\|^$\|^ *= " | head -20); done
echo "##### ch18_01 no key"; (cd ch18_01 && env -u ANTHROPIC_API_KEY cargo run -q 2>&1 | tail -5)
echo "##### ch18_01 fake key"; (cd ch18_01 && ANTHROPIC_API_KEY=sk-ant-fake cargo run -q 2>&1 | tail -3)
echo "##### ch18_02_c fake key"; (cd ch18_02_c && ANTHROPIC_API_KEY=sk-ant-fake cargo run -q 2>&1 | tail -3)
echo "##### ch18_02_c no file"; (cd ch18_01 && ANTHROPIC_API_KEY=sk-ant-fake /t/debug/ch18_02_c 2>&1 | tail -4)
