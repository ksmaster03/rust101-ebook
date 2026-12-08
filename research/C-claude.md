# C. Claude กับ Rust — ผลวิจัยสำหรับ ebook "Rust 101 (Not 67)"

วันที่ดึงข้อมูลทั้งหมด: 8 ธันวาคม 2026 (หน้าเอกสาร docs ของ Anthropic/MCP ไม่แสดงวันที่เผยแพร่ ใช้ "ดึง 2026-12-08" แทน)

หมายเหตุวิธีเปิดแหล่ง: หน้าส่วนใหญ่เปิดด้วย WebFetch ตรง ๆ แต่หน้า docs ขนาดใหญ่ (code.claude.com: memory, permission-modes, mcp, headless, sub-agents, skills, commands, vs-code, jetbrains, plugins-reference; platform.claude.com: get-api-key, api-keys, messages/create; modelcontextprotocol.io stdio; README และ Cargo.toml ของ rust-sdk) ผมดึง URL เดียวกันนั้น (เติม .md หรือ raw.githubusercontent.com) ด้วย curl ลงไฟล์แล้วอ่านบรรทัดที่อ้าง เพราะ WebFetch ไม่ยอมคัดโค้ด/ข้อความยาวตรงตัว ทุกประโยคที่อ้างด้านล่างคัดจากไฟล์ที่ดึงมานั้นจริง · ไม่มี Rust toolchain บนเครื่องนี้ จึง **ไม่ได้คอมไพล์** โค้ดใด ๆ ในไฟล์นี้

---

## 1. Claude Code — ติดตั้ง แผนที่ใช้ได้ การใช้งานพื้นฐาน

- วิธีติดตั้งที่เอกสารแนะนำ (Native Install) บน macOS/Linux/WSL
  > "curl -fsSL https://claude.ai/install.sh | bash"
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- ติดตั้งบน Windows PowerShell และ CMD
  > "irm https://claude.ai/install.ps1 | iex"
  > "curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd"
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- Windows: แนะนำให้ลง Git for Windows ถ้าไม่ลงจะใช้ PowerShell เป็น shell tool แทน; Sandboxing บน native Windows "Not supported" (WSL 2 รองรับ)
  > "Git for Windows is recommended on native Windows so Claude Code can use the Bash tool. If Git for Windows is not installed, Claude Code uses PowerShell as the shell tool instead."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- ทางเลือกอื่น: Homebrew, WinGet, npm (npm ต้อง Node.js 22+ แต่ binary ที่ได้ไม่ใช้ Node ตอนรัน) และ apt/dnf/apk
  > "brew install --cask claude-code"
  > "winget install Anthropic.ClaudeCode"
  > "npm install -g @anthropic-ai/claude-code@latest"
  > "The npm package requires Node.js 22 or later."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- Native install อัปเดตตัวเองอัตโนมัติ; Homebrew/WinGet/apt/dnf/apk ไม่อัปเดตเอง
  > "Native installations automatically update in the background to keep you on the latest version."
  > "Homebrew installations do not auto-update."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- ตรวจการติดตั้ง `claude --version` และ `claude doctor`
  > "`claude doctor` prints read-only installation and settings diagnostics without starting a session"
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- ความต้องการระบบ
  > "macOS 13.0+", "Windows 10 1809+ or Windows Server 2019+", "Ubuntu 20.04+", "Debian 10+", "Alpine Linux 3.19+", "4 GB+ RAM, x64 or ARM64 processor"
  > "Network: internet connection required."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- เวอร์ชันล่าสุดของ npm package `@anthropic-ai/claude-code` ณ วันดึง = 2.1.337 (engines node >=22.0.0)
  > "version": "2.1.337"
  แหล่ง: npm registry · https://registry.npmjs.org/@anthropic-ai/claude-code/latest · ดึง 2026-12-08 · [อาจล้าสมัยเร็วมาก: ออกเวอร์ชันถี่]

- แผนที่ใช้ Claude Code ได้: Pro, Max, Ultra, Team, Enterprise หรือ Console (API) — แผน Free ไม่รวม; ใช้ผ่าน Bedrock/Google Cloud/Foundry ได้ด้วย
  > "Claude Code requires a Pro, Max, Ultra, Team, Enterprise, or Console account. The free claude.ai plan does not include Claude Code access."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- หน้า pricing ผู้บริโภค: Free $0, Pro $17/เดือน (จ่ายรายปี) หรือ $20 (รายเดือน), Max $100, Ultra $200, Team $20/seat (รายปี) หรือ $25 (รายเดือน), Enterprise "US$20/seat/month + tax, billed annually, 20 seat minimum"; แผนที่รวม Claude Code คือ Pro, Max, Ultra, Team, Enterprise (ไม่รวม Free)
  > "$20 if billed monthly."  (Pro)
  > "US$20/seat/month + tax, billed annually, 20 seat minimum."  (Enterprise)
  แหล่ง: Claude pricing · https://claude.com/pricing · ดึง 2026-12-08 (หน้าไม่ระบุวันที่; ข้อความ WebFetch สรุปตัวเลขให้ ไม่ได้เห็นข้อความดิบทั้งหน้า) · [อาจล้าสมัย: ราคาเปลี่ยนได้ ก่อนพิมพ์ให้เปิดหน้าเองอีกรอบ]

- ถ้าตั้ง `ANTHROPIC_API_KEY` และกดอนุมัติ key ตอน Claude Code ถาม จะข้ามหน้า login
  > "If you've set the `ANTHROPIC_API_KEY` environment variable and you approve the key when Claude Code asks whether to use it, Claude Code skips the login prompt."
  แหล่ง: Advanced setup · https://code.claude.com/docs/en/setup.md · ดึง 2026-12-08

- Claude Code ใช้ได้หลายพื้นผิว (terminal, IDE, desktop, web)
  > "Claude Code runs on several surfaces: the terminal, IDE extensions, a desktop app, and the web."
  แหล่ง: Overview · https://code.claude.com/docs/en/overview.md · ดึง 2026-12-08

## 2. CLAUDE.md, memory, slash commands

- CLAUDE.md คือไฟล์คำสั่งถาวรที่เขียนเอง; auto memory คือโน้ตที่ Claude เขียนเอง
  > "CLAUDE.md files: instructions you write to give Claude persistent context."
  > "Auto memory: notes Claude writes itself based on your corrections and preferences"
  แหล่ง: How Claude remembers your project · https://code.claude.com/docs/en/memory.md · ดึง 2026-12-08

- ที่วาง CLAUDE.md: user `~/.claude/CLAUDE.md`, project `./CLAUDE.md` หรือ `./.claude/CLAUDE.md`, local `./CLAUDE.local.md` (ใส่ .gitignore), managed policy (Windows: `C:\Program Files\ClaudeCode\CLAUDE.md`)
  > "**User instructions** | `~/.claude/CLAUDE.md` | Personal preferences for all projects"
  > "For private per-project preferences that shouldn't be checked into version control, create a `CLAUDE.local.md` at the project root."
  แหล่ง: How Claude remembers your project · https://code.claude.com/docs/en/memory.md · ดึง 2026-12-08

- ขนาดแนะนำ และ `/init` สร้างให้อัตโนมัติ
  > "target under 200 lines per CLAUDE.md file."
  > "Run `/init` to generate a starting CLAUDE.md automatically."
  แหล่ง: How Claude remembers your project · https://code.claude.com/docs/en/memory.md · ดึง 2026-12-08

- CLAUDE.md ไม่ใช่การบังคับ ถ้าต้องการบล็อกจริงให้ใช้ hook
  > "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration."
  > "To block an action regardless of what Claude decides, use a PreToolUse hook instead."
  แหล่ง: How Claude remembers your project · https://code.claude.com/docs/en/memory.md · ดึง 2026-12-08

- auto memory โหลด MEMORY.md ส่วนต้นทุกเซสชัน
  > "up to the first 200 lines or 25KB of `MEMORY.md`"
  แหล่ง: How Claude remembers your project · https://code.claude.com/docs/en/memory.md · ดึง 2026-12-08

- ควรใส่อะไรใน CLAUDE.md (ใช้กับโปรเจกต์ Rust ได้: คำสั่ง `cargo test`, `cargo clippy`, วิธีรันเทสต์ไฟล์เดียว)
  > "How to confirm work in this repo: the exact test, typecheck, and lint commands, and how to run a single test file"
  > "Anything you've had to correct twice already"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- ตัวอย่าง CLAUDE.md สั้น ๆ ของเอกสาร (เป็น pnpm/TypeScript ไม่ใช่ Rust — ebook ต้องดัดแปลงเป็น cargo เอง)
  > "# Commands\n- Install: pnpm install\n- Run one test file: pnpm vitest run path/to/file.test.ts\n- Typecheck: pnpm tsc --noEmit"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- slash commands ที่เกี่ยวข้อง: `/init`, `/memory`, `/hooks`, `/plan`, `/mcp`, `/compact`, `/clear`, `/skills`, `/permissions`, `/model`
  > "`/init` | Initialize project with a `CLAUDE.md` guide."
  > "`/plan [description]` | Enter plan mode directly from the prompt."
  > "`/compact [instructions]` | Free up context by summarizing the conversation so far."
  > "`/hooks` | View hook configurations"
  แหล่ง: Commands · https://code.claude.com/docs/en/commands.md · ดึง 2026-12-08

## 3. Hooks (รัน cargo fmt/clippy อัตโนมัติ), subagents, skills

- Hooks คือคำสั่ง shell ที่ผู้ใช้กำหนด ทำงานที่จุดต่าง ๆ ของ lifecycle เพื่อให้เกิดผลแน่นอน
  > "Hooks are user-defined shell commands. Claude Code runs them at specific points in its lifecycle, which gives you deterministic control: certain actions always happen rather than relying on the LLM to choose to run them."
  แหล่ง: Automate actions with hooks · https://code.claude.com/docs/en/hooks-guide.md · ดึง 2026-12-08

- เหตุการณ์ (events) ที่เกี่ยวข้อง
  > "`PreToolUse` | Before a tool call executes. Can block it"
  > "`PostToolUse` | After a tool call succeeds"
  > "`Stop` | When Claude finishes responding"
  > "`SessionStart` | When a session begins or resumes"
  แหล่ง: Automate actions with hooks · https://code.claude.com/docs/en/hooks-guide.md · ดึง 2026-12-08

- ตัวอย่างทางการ: PostToolUse + matcher `Edit|Write` รัน formatter (ตัวอย่างเป็น Prettier) — นี่คือรูปแบบที่ ebook ใช้ดัดแปลงเป็น `cargo fmt`
  ```json
  {
    "hooks": {
      "PostToolUse": [
        {
          "matcher": "Edit|Write",
          "hooks": [
            {
              "type": "command",
              "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\""
            }
          ]
        }
      ]
    }
  }
  ```
  > "Add this to `.claude/settings.json` in your project root"
  แหล่ง: Automate actions with hooks · https://code.claude.com/docs/en/hooks-guide.md · ดึง 2026-12-08

- ตัวอย่าง Stop hook ทางการ: exit code 2 บล็อกการหยุด และ stderr ถูกส่งกลับให้ Claude (ตัวอย่างใช้ `tsc` — ดัดแปลงเป็น `cargo check` ได้ตามหลักเดียวกัน)
  ```json
  { "hooks": { "Stop": [ { "hooks": [
    { "type": "command", "command": "pnpm tsc --noEmit 1>&2 || exit 2" }
  ] } ] } }
  ```
  > "Exit code 2 is what blocks the stop. Whatever the command prints to stderr goes back to Claude as the reason it can't finish yet"
  > "If the hook blocks eight stops in a row with no tool call between them, Claude Code overrides the next block and ends the turn."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- **ดัดแปลงเป็น Rust (ผู้เขียนไฟล์นี้ดัดแปลงเอง ไม่ใช่ข้อความจากแหล่ง และยังไม่ได้ทดสอบ เพราะไม่มี cargo บนเครื่อง)**: เปลี่ยน command เป็น `cargo fmt` สำหรับ PostToolUse และ `cargo clippy --all-targets 1>&2 || exit 2` หรือ `cargo check 1>&2 || exit 2` สำหรับ Stop — ก่อนใส่ในหนังสือต้องรันจริง [ยังไม่ได้ทดสอบ]

- Hook ใน CLAUDE.md "เตือน" กับ hook "บังคับ" ต่างกัน
  > "A line like `Always typecheck before you finish` in this file works most of the time, not every time."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- Subagents: ผู้ช่วยเฉพาะทางที่รันใน context ของตัวเอง คืนเฉพาะสรุป; ไฟล์นิยามอยู่ที่ `~/.claude/agents/` (ทุกโปรเจกต์) หรือ `.claude/agents/` (เฉพาะโปรเจกต์)
  > "Subagents are specialized AI assistants that handle specific types of tasks."
  > "Each subagent runs in its own context window with a custom system prompt, specific tool access, and your permission rules."
  ตัวอย่างไฟล์ (คัดจากเอกสาร):
  ```markdown
  ---
  name: code-improver
  description: Scans files and suggests improvements for readability, performance, and best practices. Use after writing or modifying code.
  tools: Read, Grep, Glob
  model: sonnet
  ---
  ```
  แหล่ง: Create custom subagents · https://code.claude.com/docs/en/sub-agents.md · ดึง 2026-12-08

- Skills: โฟลเดอร์ + ไฟล์ `SKILL.md` (frontmatter + คำสั่ง) เรียกด้วย `/skill-name` หรือ Claude เรียกเองเมื่อเกี่ยวข้อง; เนื้อหา skill โหลดเมื่อใช้เท่านั้น
  > "Create a `SKILL.md` file with instructions, and Claude adds it to its toolkit. Claude uses skills when relevant, or you can invoke one directly with `/skill-name`."
  > "Unlike CLAUDE.md content, a skill's body loads only when it's used"
  แหล่ง: Extend Claude with skills · https://code.claude.com/docs/en/skills.md · ดึง 2026-12-08

- Plugin รวม skills/agents/hooks/MCP และ **LSP server** ได้ (จึงต่อ language server เช่น rust-analyzer ได้ในหลักการ — เอกสารไม่ได้ระบุชื่อ plugin Rust ใด ๆ [ไม่พบ plugin Rust ทางการ])
  > "`lspServers` takes a `.json` file path, an inline map of server name to config, or an array of either."
  > "`command` | Yes | Language server binary."
  แหล่ง: Plugins reference · https://code.claude.com/docs/en/plugins-reference.md · ดึง 2026-12-08

## 4. Plan mode, permission modes, IDE, headless

- Plan mode: วิจัย+เสนอแผนโดยไม่แก้ source จนกว่าจะอนุมัติ
  > "Plan mode tells Claude to research and propose changes without making them. Claude reads files, runs shell commands to explore, and writes a plan, but does not edit your source."
  แหล่ง: Choose a permission mode · https://code.claude.com/docs/en/permission-modes.md · ดึง 2026-12-08

- Permission modes ทั้งหมด: `default`, `acceptEdits`, `plan`, `auto`, `dontAsk`, `bypassPermissions`; สลับด้วย Shift+Tab ใน CLI
  > "Switch permission modes with Shift+Tab in the CLI, the mode indicator in VS Code, or the mode selector in Desktop."
  > "`bypassPermissions` | Everything | Isolated containers and VMs only"
  > "`dontAsk` | ... | Locked-down CI and scripts"
  แหล่ง: Choose a permission mode · https://code.claude.com/docs/en/permission-modes.md · ดึง 2026-12-08

- เวอร์ชันใหม่ เริ่มเซสชัน terminal/VS Code ใน auto mode (classifier ตรวจแทนผู้ใช้)
  > "With Claude Code v2.1.283 or later, auto mode is the built-in starting permission mode for interactive terminal and VS Code sessions."
  แหล่ง: Choose a permission mode · https://code.claude.com/docs/en/permission-modes.md · ดึง 2026-12-08 · [เปลี่ยนจากความเข้าใจเดิมที่ว่าเริ่มด้วย default ถามทุกครั้ง]

- VS Code: ต้อง VS Code 1.94.0+; ติดตั้ง extension "Claude Code" (id `anthropic.claude-code`); ใช้ได้กับแผน Pro/Max/Ultra/Team/Enterprise หรือ Console โดยไม่ต้องมี API key
  > "VS Code 1.94.0 or later"
  > "any paid Claude subscription (Pro, Max, Ultra, Team, or Enterprise) or a Claude Console account works, and no API key is required."
  > "Install for VS Code](vscode:extension/anthropic.claude-code)"
  แหล่ง: Use Claude Code in VS Code · https://code.claude.com/docs/en/vs-code.md · ดึง 2026-12-08

- JetBrains: ปลั๊กอินรองรับ IDE ของ JetBrains ส่วนใหญ่ — รายชื่อในเอกสารมี IntelliJ IDEA, PyCharm, Android Studio, WebStorm, PhpStorm, GoLand **ไม่ได้ระบุชื่อ RustRover** (คำว่า "including" แปลว่ารายชื่อไม่ครบ ต้องตรวจใน Marketplace ก่อนเขียนว่ารองรับ RustRover)
  > "The Claude Code plugin works with most JetBrains IDEs, including:"
  > "Quick launch: use `Cmd+Esc` (Mac) or `Ctrl+Esc` (Windows/Linux) to open Claude Code directly from your editor"
  แหล่ง: JetBrains IDEs · https://code.claude.com/docs/en/jetbrains.md · ดึง 2026-12-08 · [RustRover ไม่ยืนยัน]

- โหมด headless: `claude -p`
  > "To run Claude Code in non-interactive mode, pass `-p` with your prompt and the CLI options you need:"
  ```bash
  claude -p "Find and fix the bug in auth.py" --allowedTools "Read,Edit,Bash"
  ```
  แหล่ง: Run Claude Code programmatically · https://code.claude.com/docs/en/headless.md · ดึง 2026-12-08

- `--bare` สำหรับสคริปต์: ข้าม hooks/skills/MCP/CLAUDE.md; ไม่ใช้ login claude.ai ต้องมี ANTHROPIC_API_KEY
  > "`--bare` skips your hooks, skills, MCP servers, and `CLAUDE.md` files from the repo and your home directory. Set `ANTHROPIC_API_KEY`, pass an `apiKeyHelper` ... because bare mode doesn't use your claude.ai login."
  > "`--bare` is the recommended mode for scripted and SDK calls that don't need hooks, and will become the default for `-p` in a future release."
  แหล่ง: Best practices · https://code.claude.com/docs/en/best-practices.md และ Headless · https://code.claude.com/docs/en/headless.md · ดึง 2026-12-08

- เปิด `-p` โดยไม่ใส่ `--bare` จะรัน hooks/MCP ของโปรเจกต์โดยไม่ถามความไว้ใจ (ข้อควรระวังเมื่อ clone repo แปลกหน้า)
  > "If you omit `--bare`, `claude -p` runs the hooks in a project's `.claude/settings.json` and connects the MCP servers in its `.mcp.json`, even in a folder you've never trusted."
  แหล่ง: Headless · https://code.claude.com/docs/en/headless.md · ดึง 2026-12-08

- Agent SDK (เอา Claude Code เป็นไลบรารี) มีเฉพาะ Python และ TypeScript; ภาษาอื่น (รวม Rust) ให้เรียก CLI เป็น subprocess
  > "programmable in Python and TypeScript."
  > "To drive the same agent loop from a language other than Python or TypeScript, run the CLI as a subprocess with the `-p` flag and `--output-format json`."
  แหล่ง: Agent SDK overview · https://code.claude.com/docs/en/agent-sdk/overview.md · ดึง 2026-12-08

## 5. รุ่นโมเดลและราคา API (ณ 2026-12-08)

- ตระกูลปัจจุบันตรงกับที่คาด: Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 (หน้าทางการ) พร้อม API ID
  > "| Claude API ID | `claude-fable-5-2` | `claude-opus-5-5` | `claude-sonnet-5-5` | `claude-haiku-5-5` |"
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- ราคาต่อล้าน token (Base input / output)
  > "| Pricing | $8 / input MTok, $40 / output MTok | $4 / input MTok, $20 / output MTok | $2 / input MTok, $10 / output MTok | From $0.10 / input MTok, From $0.50 / output MTok |"  (เรียงคอลัมน์: Fable 5.2 · Opus 5.5 · Sonnet 5.5 · Haiku 5.5)
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- Haiku 5.5 ราคาขึ้นตามความยาว prompt: ≤100,000 token = input $0.10 / output $0.50; >100,000 = input $0.50 / output $2.50
  > "| Claude Haiku 5.5 (for prompts up to 100,000 tokens) | $0.10 / MTok | $0.125 / MTok | $0.20 / MTok | $0.01 / MTok | $0.50 / MTok |"
  > "| Claude Haiku 5.5 (for prompts over 100,000 tokens) | $0.50 / MTok | $0.625 / MTok | $1 / MTok | $0.05 / MTok | $2.50 / MTok |"
  แหล่ง: Pricing · https://platform.claude.com/docs/en/about-claude/pricing.md · ดึง 2026-12-08

- สเปกของทั้ง 4 รุ่น: context 1M token, max output 128K, knowledge cutoff Jun 2026, Opus 5.5 default effort `medium`, Sonnet 5.5/Fable 5.2 `high`; thinking แบบ adaptive
  > "| Context window | 1M tokens | 1M tokens | 1M tokens | 1M tokens |"
  > "| Max output | 128K tokens | 128K tokens | 128K tokens | 128K tokens |"
  > "| Reliable knowledge cutoff | Jun 2026 | Jun 2026 | Jun 2026 | Jun 2026 |"
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- คำแนะนำของเอกสารเรื่องเลือกรุ่น
  > "If you’re unsure which model to use, start with Claude Opus 5.5 for most workloads. Use Claude Fable 5.2 for demanding reasoning and long-horizon agentic work"
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- วันเลิกให้บริการ (ไม่เร็วกว่า): Fable 5.2 = 9 พ.ย. 2027, Opus 5.5 = 22 ก.ย. 2027, Sonnet 5.5 = 28 ก.ย. 2027, Haiku 5.5 = 7 ต.ค. 2027
  > "| Retirement | Not sooner than November 9, 2027 | Not sooner than September 22, 2027 | Not sooner than September 28, 2027 | Not sooner than October 7, 2027 |"
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- รุ่นที่มีแต่เข้าถึงจำกัด: Claude Mythos 5.2 ($8/$40) ต้องผ่านโปรแกรมตรวจสอบองค์กร ไม่ใช่รุ่นทั่วไป
  > "Claude Mythos 5.2 (limited availability) | 1M tokens | 128K tokens | $8 / MTok | $40 / MTok"
  > "Available only to organizations verified through Anthropic’s verification programs"
  แหล่ง: Models overview · https://platform.claude.com/docs/en/about-claude/models/overview.md · ดึง 2026-12-08

- ราคา Batch API ลด 50%; cache read ถูกลงมาก
  > "The Batch API allows asynchronous processing of large volumes of requests with a 50 percent discount on both input and output tokens."
  > "| Claude Opus 5.5 | $4 / MTok | $5 / MTok | $8 / MTok | $0.20 / MTok<sup>2</sup> | $20 / MTok |"  (Base input · cache write 5m · cache write 1h · cache hit · output)
  > "| Claude Sonnet 5.5 | $2 / MTok | $2.50 / MTok | $4 / MTok | $0.10 / MTok<sup>2</sup> | $10 / MTok |"
  แหล่ง: Pricing · https://platform.claude.com/docs/en/about-claude/pricing.md · ดึง 2026-12-08

- tokenizer ใหม่ (Claude 4.7 ขึ้นไป) ให้ token มากขึ้นราว 30% สำหรับข้อความเดียวกัน — มีผลกับการประมาณค่าใช้จ่าย (รวมภาษาไทย ยังไม่มีตัวเลขเฉพาะภาษาไทยในแหล่ง)
  > "Claude 4.7 and later models and Claude Mythos Preview use a newer tokenizer that produces approximately 30% more tokens for the same text."
  แหล่ง: Pricing · https://platform.claude.com/docs/en/about-claude/pricing.md · ดึง 2026-12-08

- API ไม่มี free tier; ซื้อเครดิตขั้นต่ำ $5
  > "The Claude API has no free tier or self-serve trial, and new accounts don’t include free credits."
  > "The minimum purchase is $5 USD."
  แหล่ง: Pricing · https://platform.claude.com/docs/en/about-claude/pricing.md · ดึง 2026-12-08

## 6. Messages API (endpoint, header, JSON, streaming, tools, caching, errors)

- endpoint และ request ขั้นต่ำ (ตัวอย่างทางการ ใช้ `x-api-key`)
  ```bash
  curl https://api.anthropic.com/v1/messages \
    -H "content-type: application/json" \
    -H "x-api-key: $ANTHROPIC_API_KEY" \
    -H "anthropic-version: 2026-10-21" \
    -d '{
      "model": "claude-opus-5-5",
      "max_tokens": 1000,
      "messages": [
        { "role": "user", "content": "What should I search for to find the latest developments in renewable energy?" }
      ]
    }'
  ```
  แหล่ง: Get started with Claude · https://platform.claude.com/docs/en/get-started.md · ดึง 2026-12-08

- รูปแบบ response ขั้นต่ำ
  ```json
  {
    "model": "claude-opus-5-5",
    "id": "msg_013mHbppMPd2PrVJzGMZPt2D",
    "type": "message",
    "role": "assistant",
    "content": [ { "type": "text", "text": "Here are some effective search strategies ..." } ],
    "stop_reason": "end_turn",
    "stop_sequence": null,
    "stop_details": null,
    "usage": { "input_tokens": 21, "output_tokens": 305 }
  }
  ```
  แหล่ง: Get started with Claude · https://platform.claude.com/docs/en/get-started.md · ดึง 2026-12-08 (ตัวอย่างเอกสาร: ข้อความย่อด้วย "..." โดยแหล่งเอง)

- `anthropic-version` ปัจจุบันคือ `2026-10-21`; เอกสารบอกว่าต้องส่ง header นี้
  > "When making API requests, you must send an `anthropic-version` request header. For example, `anthropic-version: 2026-10-21`."
  > "Anthropic recommends using the latest API version whenever possible."
  แหล่ง: API versions · https://platform.claude.com/docs/en/api/versioning.md · ดึง 2026-12-08
  [ขัดกัน: หน้า API reference "Create a Message" (https://platform.claude.com/docs/en/api/messages/create.md) ระบุ `"anthropic-version": optional string` — ใน ebook ให้ส่งเสมอเพื่อความชัวร์]

- **ข้อควรระวังต่อ struct ใน Rust**: ใน API version 2026-10-21 พารามิเตอร์ `temperature`, `top_p`, `top_k` ถูกลบ ส่งแล้วได้ 400 ทุกรุ่น
  > "The `temperature`, `top_p`, and `top_k` request parameters are removed. A request that sends any of them returns a 400 error on every model."
  แหล่ง: API versions · https://platform.claude.com/docs/en/api/versioning.md · ดึง 2026-12-08

- การส่ง key: เอกสาร API keys ปัจจุบันบอกว่าส่งผ่าน `Authorization: Bearer` และ `x-api-key` เป็น header "legacy" (ส่งอย่างใดอย่างหนึ่งเท่านั้น)
  > "A direct HTTP request sends the key in the `Authorization` header after `Bearer`. It can send it in the legacy `x-api-key` header instead. Send only one."
  แหล่ง: Developer API keys · https://platform.claude.com/docs/en/manage-claude/api-keys.md · ดึง 2026-12-08
  [ขัดกัน (เล็กน้อย): ตัวอย่าง cURL ในหน้า Get started ยังใช้ `x-api-key` — ทั้งสองแบบใช้ได้ตามเอกสาร แต่อย่าส่งทั้งสองพร้อมกัน; ก่อนพิมพ์ควรทดสอบกับ key จริงของผู้เขียน]

- Streaming: ตั้ง `"stream": true`; ลำดับ event
  > "When creating a Message, you can set `"stream": true` to incrementally stream the response using server-sent events (SSE)."
  > "1. `message_start`: contains a `Message` object with empty `content`."
  > "2. A series of content blocks, each of which has a `content_block_start`, any number of `content_block_delta` events, and a `content_block_stop` event."
  > "3. One or more `message_delta` events, indicating top-level changes to the final `Message` object."
  > "4. A final `message_stop` event."
  แหล่ง: Streaming messages · https://platform.claude.com/docs/en/build-with-claude/streaming.md · ดึง 2026-12-08

- event อื่น: `ping` ปนมาได้ทุกจุด; `error` ระหว่าง stream (เช่น overloaded_error) มาเป็น event ไม่ใช่ HTTP status; ชนิด delta เช่น `text_delta`, `input_json_delta`
  > "Event streams might also include any number of `ping` events."
  > `event: error` / `data: {"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}`
  > `data: {"type": "content_block_delta","index": 0,"delta": {"type": "text_delta", "text": "ello frien"}}`
  > `"delta": {"type": "input_json_delta","partial_json": "{\"location\": \"San Fra"}`
  แหล่ง: Streaming messages · https://platform.claude.com/docs/en/build-with-claude/streaming.md · ดึง 2026-12-08

- โครงสร้างข้อมูล SSE: ทุก event มีชื่อ (`event: message_stop`) และ JSON ที่มี `type` ตรงกัน; เอกสารเตือนว่าอาจมี event type ใหม่ → enum ใน Rust ควรมี variant "unknown"
  > "Each server-sent event includes a named event type and associated JSON data."
  > "Add new variants to enum-like output values (for example, streaming event types)"  (รายการที่ Anthropic "may do" ตามนโยบาย versioning)
  แหล่ง: Streaming · https://platform.claude.com/docs/en/build-with-claude/streaming.md และ API versions · https://platform.claude.com/docs/en/api/versioning.md · ดึง 2026-12-08

- ตัวเลข usage ใน `message_delta` สะสม (cumulative)
  > "The token counts shown in the `usage` field of the `message_delta` event are *cumulative*."
  แหล่ง: Streaming messages · https://platform.claude.com/docs/en/build-with-claude/streaming.md · ดึง 2026-12-08

- Tool use: ส่ง `tools` เป็น array ของ `{name, description, input_schema}`; Claude ตอบ `stop_reason: "tool_use"` พร้อม block `tool_use`; โค้ดเราเรียกฟังก์ชันแล้วส่ง `tool_result` กลับใน user message
  > "Claude responds with `stop_reason: "tool_use"` and one or more `tool_use` blocks. Your code runs the operation and sends back a `tool_result`."
  ตัวอย่างรูปแบบ JSON จากเอกสาร:
  ```json
  { "name": "get_weather",
    "description": "Get the current weather for a given location.",
    "input_schema": { "type": "object",
      "properties": { "location": { "type": "string", "description": "City and state, e.g. San Francisco, CA" } },
      "required": ["location"] } }
  ```
  ```json
  { "type": "tool_use", "id": "toolu_01A09q90qw90lq917835lq9", "name": "get_weather", "input": { "location": "New York, NY", "unit": "fahrenheit" } }
  ```
  `{"role": "user", "content": [{"type": "tool_result", "tool_use_id": tool_use.id, "content": weather}]}` (รูปแบบจาก Python ตัวอย่าง)
  แหล่ง: Tool use with Claude · https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview.md · ดึง 2026-12-08

- ต้องส่ง assistant message ที่มี `tool_use` block เดิมกลับไปก่อน `tool_result` (ตามลำดับในตัวอย่าง: `{"role": "assistant", "content": response.content}` แล้วตามด้วย user ที่มี tool_result)
  แหล่ง: Tool use with Claude · https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview.md · ดึง 2026-12-08

- Prompt caching: นิยามและวิธีใช้ `cache_control`
  > "Prompt caching optimizes your API usage by letting the API resume from specific prefixes in your prompts."
  > "By default, the cache has a 5-minute lifetime."
  > `"cache_control": {"type": "ephemeral"}` และแบบ 1 ชม. `"cache_control": {"type": "ephemeral", "ttl": "1h"}`
  > "Cache write tokens with a 5-minute TTL are 1.25 times the base input tokens price."
  > "Cache write tokens with a 1-hour TTL are 2 times the base input tokens price."
  แหล่ง: Prompt caching · https://platform.claude.com/docs/en/build-with-claude/prompt-caching.md · ดึง 2026-12-08 (WebFetch สรุปให้ ข้อความบางส่วนเป็นการคัดของตัวสรุป)

- ความยาว prompt ขั้นต่ำที่ cache ได้ 512 token สำหรับ Opus 5.5 / Sonnet 5.5 / Haiku 5.5 / Fable 5.2
  > "512 tokens for Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, Claude Mythos 5.1, Claude Opus 5.5, Claude Opus 5, Claude Sonnet 5.5, Claude Fable 5, Claude Mythos 5, and Claude Haiku 5.5"
  แหล่ง: Prompt caching · https://platform.claude.com/docs/en/build-with-claude/prompt-caching.md · ดึง 2026-12-08

- รหัส error: 400 invalid_request_error, 401 authentication_error, 402 billing_error, 403 permission_error, 404 not_found_error, 413 request_too_large, **429 rate_limit_error**, 500 api_error, 504 timeout_error, **529 overloaded_error**
  > "429 - `rate_limit_error`: Your organization has hit a rate limit, reached its usage tier’s monthly spend cap, or reached a spend limit on the Claude Code workspace."
  > "529 - `overloaded_error`: The API is temporarily overloaded."
  แหล่ง: Claude API errors · https://platform.claude.com/docs/en/api/errors.md · ดึง 2026-12-08

- รูปแบบ error JSON และ request-id
  ```json
  { "type": "error",
    "error": { "type": "not_found_error", "message": "The requested resource could not be found." },
    "request_id": "req_011CSHoEeqs5C35K2UUqR7Fy" }
  ```
  > "Every API response includes a unique `request-id` header."
  แหล่ง: Claude API errors · https://platform.claude.com/docs/en/api/errors.md · ดึง 2026-12-08

- กติกา retry ที่ SDK ทางการใช้ (ใช้เป็นแบบอย่างเมื่อเขียน retry เองด้วย reqwest)
  > "By default, the SDK retries a failed request up to two times (three attempts in all)."
  > "If the response has an `x-should-retry` header (`true` or `false`), the SDK follows it. Otherwise, the SDK retries connection errors, timeouts, and the statuses 408, 409, 429, and 500 and above."
  > "If the response has a `retry-after` header, the SDK waits as long as the header says. Otherwise, it uses exponential backoff from 0.5 to 8 seconds."
  > "Without the SDK, follow `x-should-retry` and `retry-after` in your own code and use backoff and a retry limit."
  แหล่ง: Claude API errors · https://platform.claude.com/docs/en/api/errors.md · ดึง 2026-12-08

- 429 จากเพดานเงินของ tier ไม่มี `retry-after` และไม่หายจนกว่าจะกลับมาใช้ได้
  > "A tier spend-cap 429 has no `retry-after` header and keeps failing until access resumes"
  แหล่ง: Claude API errors · https://platform.claude.com/docs/en/api/errors.md · ดึง 2026-12-08

- stream ยาว ๆ ควรใช้ streaming เพื่อเลี่ยง timeout
  > "For long-running Messages API requests, use the streaming Messages API."
  แหล่ง: Claude API errors · https://platform.claude.com/docs/en/api/errors.md · ดึง 2026-12-08

## 7. มี Anthropic SDK ภาษา Rust ทางการหรือไม่

- **ไม่มี** — รายชื่อ client SDK ทางการมี 7 ภาษา: Python, TypeScript, C#, Go, Java, PHP, Ruby (ไม่มี Rust)
  > "Client SDKs: General-purpose Messages API clients for Python, TypeScript, C#, Go, Java, PHP, and Ruby."
  แหล่ง: SDKs, CLI, and libraries · https://platform.claude.com/docs/en/api/client-sdks.md (redirect ไป /docs/en/cli-sdks-libraries/overview) · ดึง 2026-12-08

- เวอร์ชัน SDK ทางการล่าสุดในหน้านั้น (ตัวอย่าง) — Python 2.18.0, TypeScript 1.18.0, Go 2.19.0, Java 3.18.0, ant CLI 2.17.0
  > "| Python | `2.18.0` | `anthropic` on PyPI |"
  แหล่ง: SDKs, CLI, and libraries · URL เดิม · ดึง 2026-12-08

- repo ภาษา Rust ใน org `anthropics` บน GitHub มี 4 ตัว ไม่มีตัวไหนเป็น API client SDK (claudes-c-compiler, buffa, cargo-nix-plugin, honeytokens)
  > "total_count": 4  (ผลค้นหา `org:anthropics language:rust`)
  แหล่ง: GitHub Search API · https://api.github.com/search/repositories?q=org:anthropics+language:rust&per_page=20 · ดึง 2026-12-08 · [ผลจาก API ณ วันดึง; repo ที่ไม่ได้ติด language rust อาจหลุด]

- crate ชุมชน (ไม่ใช่ทางการ) ตามข้อมูล crates.io API ณ 2026-12-08:
  - `anthropic-ai-sdk` 0.2.27 · ดาวน์โหลดรวม 50,926 · 6,320 ล่าสุด · อัปเดตล่าสุด 2026-01-11 · MIT · "An unofficial Rust SDK for Anthropic's Claude AI API" · repo katsuhirohonda/anthropic-sdk-rs
  - `anthropic-sdk-rust` 0.1.1 · 16,989 · อัปเดต 2025-06-11 · repo dimichgh/anthropic-sdk-rust
  - `clust` 0.9.0 · 15,239 · อัปเดต 2024-06-30
  - `misanthropy` 0.0.8 · 13,039 · อัปเดต 2025-06-08
  - `anthropic-api` 0.0.5 · 5,278 · อัปเดต 2025-03-25
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/<ชื่อ crate> · ดึง 2026-12-08 · [ผลค้นหา crate เปิดทีละตัวจากรายชื่อที่ WebSearch เจอ ไม่ได้ไล่ครบทุก crate; ไม่ได้ตรวจว่ารองรับ Claude 5 / API version 2026-10-21 หรือไม่ — ตัวที่ดาวน์โหลดสูงสุดก็ยังอัปเดตล่าสุดเมื่อ ม.ค. 2026 ก่อนรุ่น Claude 5.5 และ API version ใหม่]

- crate หลายผู้ให้บริการ (multi-provider) ที่รองรับ Anthropic: `genai` (jeremychone) 0.8.0-alpha.1 (stable 0.7.7) ดาวน์โหลด 737,215 อัปเดต 2026-12-03 และ `rig-core` 0.47.2 ดาวน์โหลด 5,219,685 อัปเดต 2026-12-02
  > "`genai` provides a single, ergonomic Rust API for **native-protocol** multi-AI provider access, including Anthropic, OpenAI, Gemini, xAI, Ollama, Groq, and more."  (README ของ genai)
  > "`Anthropic::from_env()?.completion(anthropic::CLAUDE_SONNET_5_5)`"  (README ของ rig)
  แหล่ง: crates.io search · https://crates.io/api/v1/crates?q=anthropic&sort=downloads&per_page=12 ; README https://raw.githubusercontent.com/jeremychone/rust-genai/main/README.md และ https://raw.githubusercontent.com/0xPlaygrounds/rig/main/README.md · ดึง 2026-12-08 · [ดาวน์โหลดของ rig-core/genai รวมผู้ใช้ทุกผู้ให้บริการ ไม่ใช่เฉพาะ Anthropic]

- แนวทางเรียกด้วย reqwest ตรง ๆ: เอกสารไม่มีตัวอย่าง Rust; แต่ protocol ระบุชัด (POST https://api.anthropic.com/v1/messages + 3 header + JSON) จึงสร้าง `reqwest` client เองได้ — reqwest เวอร์ชันเสถียรล่าสุด 0.13.5 (2026-09-08)
  > "max_stable_version": "0.13.5"
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/reqwest · ดึง 2026-12-08
  **โครงโค้ดที่ผู้เขียนไฟล์นี้ออกแบบเอง (ไม่ใช่จากแหล่ง, ยังไม่ได้คอมไพล์):** อ่าน key ด้วย `std::env::var("ANTHROPIC_API_KEY")`, `reqwest::Client::new().post("https://api.anthropic.com/v1/messages").header("x-api-key", key).header("anthropic-version", "2026-10-21").json(&body)`; อย่าส่ง `temperature/top_p/top_k` เพราะ API version นี้ตอบ 400; ทำ enum ของ content block/stream event ให้มี variant ไม่รู้จัก [ยังไม่ได้ทดสอบ]

- ทางเลี่ยงที่เอกสารทางการเสนอเมื่อภาษาไม่มี SDK: ใช้ REST ตรง หรือ CLI `ant`
  > "`ant` command-line tool for shell scripting and interactive use."
  แหล่ง: SDKs, CLI, and libraries · https://platform.claude.com/docs/en/api/client-sdks.md · ดึง 2026-12-08

## 8. MCP (Model Context Protocol) กับ Rust

- Rust SDK ทางการ: repo `modelcontextprotocol/rust-sdk` crate `rmcp` (+ `rmcp-macros`)
  > "An official Rust Model Context Protocol SDK implementation with tokio async runtime."
  แหล่ง: README · https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/README.md · ดึง 2026-12-08

- `rmcp` เวอร์ชันล่าสุดบน crates.io: **3.12.1** (เผยแพร่ 2026-12-02T18:54:31Z), เวอร์ชันก่อนหน้า 3.12.0 (2026-11-26), 3.11.0 (2026-11-17), 3.10.0 (2026-11-12), 3.9.0 (2026-11-05); ดาวน์โหลดรวม 60,973,413, ล่าสุด 35,668,119; สร้างครั้งแรก 2025-03-16; ออกเวอร์ชันถี่ (เกือบรายสัปดาห์)
  > "max_version": "3.12.1" · "downloads": 60973413 · "created_at": "2025-03-16T09:32:51.839251Z"
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/rmcp · ดึง 2026-12-08 · [เลขดาวน์โหลดเป็นยอดสะสม ณ วันดึง]

- รายละเอียดเวอร์ชัน 3.12.1: MSRV `rust_version` = 1.88, license Apache-2.0, default features = `["base64","chrono","macros","server"]`
  > "default = ["base64", "chrono", "macros", "server"]"
  แหล่ง: crates.io API · https://crates.io/api/v1/crates/rmcp/3.12.1 และ Cargo.toml https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/crates/rmcp/Cargo.toml · ดึง 2026-12-08

- spec MCP ที่ rmcp 3.x รองรับ และ spec ปัจจุบัน
  > "This SDK implements the stable MCP **`2026-07-28`** specification while remaining fully compatible with the **`2025-11-25`** release and earlier versions."  (README rust-sdk)
  > "The **current** protocol version is **2026-07-28**."  (หน้า Versioning ของ MCP)
  แหล่ง: README rust-sdk · https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/README.md และ MCP Versioning · https://modelcontextprotocol.io/specification/versioning · ดึง 2026-12-08

- รูปแบบเวอร์ชันของ MCP คือวันที่ และไม่เปลี่ยนเลขเมื่อแก้ไขแบบเข้ากันได้ย้อนหลัง
  > "The Model Context Protocol uses string-based version identifiers following the format `YYYY-MM-DD`, to indicate the last date backwards incompatible changes were made."
  แหล่ง: MCP Versioning · https://modelcontextprotocol.io/specification/versioning · ดึง 2026-12-08

- spec 2026-07-28 เปลี่ยนจากแบบมี handshake `initialize` เป็นแบบ "ทุก request บอกเวอร์ชัน/ความสามารถใน `_meta`" และมี `server/discover`
  > "Every request declares the protocol version it is using via the `io.modelcontextprotocol/protocolVersion` key in its `_meta` field, and the server accepts or rejects each request independently."
  > "Earlier protocol revisions established a connection-scoped session with an `initialize` handshake and allowed servers to initiate JSON-RPC requests."  (หน้า Transports)
  แหล่ง: MCP Versioning · https://modelcontextprotocol.io/specification/versioning และ Transports · https://modelcontextprotocol.io/specification/2026-07-28/basic/transports · ดึง 2026-12-08

- transport มาตรฐาน 2 แบบ: stdio และ Streamable HTTP
  > "stdio: newline-delimited messages over the standard streams of a client-launched subprocess."
  > "Streamable HTTP: each message is an HTTP POST to a single MCP endpoint; replies arrive as a JSON object or a request-scoped SSE stream."
  แหล่ง: MCP Transports · https://modelcontextprotocol.io/specification/2026-07-28/basic/transports · ดึง 2026-12-08

- กฎ stdio ที่ผู้เขียน server Rust ต้องรู้: ห้ามพิมพ์อะไรที่ไม่ใช่ข้อความ MCP ลง stdout (ใช้ stderr สำหรับ log) — `println!` ผิดกฎนี้
  > "The server **MUST NOT** write anything to its `stdout` that is not a valid MCP message."
  > "The server **MAY** write UTF-8 strings to `stderr` for any logging purposes including informational, debug, and error messages."
  แหล่ง: MCP stdio transport · https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio.md · ดึง 2026-12-08

- ติดตั้ง rmcp ตาม README
  > "cargo add rmcp --features server"
  แหล่ง: README rust-sdk · https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/README.md · ดึง 2026-12-08

- ตัวอย่าง MCP server ขั้นต่ำ (stdio + `#[tool]`) คัดตรงตัวจาก README ของ rust-sdk (หัวข้อ Tools › Server-side):
  ```rust
  use rmcp::{handler::server::wrapper::Parameters, schemars, tool, tool_router, ServiceExt, transport::stdio};

  #[derive(Debug, serde::Deserialize, schemars::JsonSchema)]
  struct AddParams {
      a: i32,
      b: i32,
  }

  #[derive(Clone)]
  struct Calculator;

  #[tool_router(server_handler)]
  impl Calculator {
      #[tool(description = "Add two numbers")]
      fn add(&self, Parameters(AddParams { a, b }): Parameters<AddParams>) -> String {
          (a + b).to_string()
      }
  }

  #[tokio::main]
  async fn main() -> anyhow::Result<()> {
      let service = Calculator.serve(stdio()).await?;
      service.waiting().await?;
      Ok(())
  }
  ```
  > "The `#[tool]`, `#[tool_router]`, and `#[tool_handler]` macros handle all the wiring. For a tools-only server you can use `#[tool_router(server_handler)]` to skip the separate `ServerHandler` impl"
  แหล่ง: README rust-sdk · https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/README.md · ดึง 2026-12-08 · [ยังไม่ได้คอมไพล์ (ไม่มี cargo)]

- **ช่องว่างใน README ที่ต้องตรวจก่อนลงหนังสือ**: โค้ดข้างบนใช้ `transport::stdio` และ `anyhow` แต่ `cargo add rmcp --features server` อย่างเดียวอาจไม่พอ เพราะ
  - ฟังก์ชัน `stdio` ถูก gate ด้วย feature `transport-io` (ในซอร์ส transport.rs: `#[cfg(feature = "transport-io")] pub use io::{StdioReader, StdioWriter, stdio, stdio_pipes};`) ซึ่ง **ไม่อยู่ใน default features** (`base64, chrono, macros, server`) และตาราง Transports ใน README เองระบุว่า stdio ใช้ feature `transport-io`
  - README crate `rmcp` มีตัวอย่าง dependency ที่ระบุ `transport-io` ชัดเจน: `rmcp = { version = "3", default-features = false, features = ["base64", "macros", "server", "transport-io"] }`
  - ตัวอย่างต้องมี `tokio` (rt-multi-thread, macros), `serde` (derive), `schemars`, `anyhow` — README ลิสต์ tokio/serde/schemars แต่ตัวอย่างโค้ดใช้ `anyhow::Result` ซึ่งไม่ได้อยู่ในรายการ
  - ตัวอย่างอย่างเป็นทางการ `examples/servers/Cargo.toml` เปิด `rmcp` features `["server","macros","client","transport-io", ...]`, tokio features `["macros","rt","rt-multi-thread","io-std","signal"]`, anyhow "1.0"
  > "| **stdio** | `transport-io` (client + server) | Communicate over `stdin`/`stdout`; the standard way to launch local MCP servers as child processes. |"
  แหล่ง: README https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/README.md ; Cargo.toml https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/crates/rmcp/Cargo.toml ; transport.rs https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/crates/rmcp/src/transport.rs ; ตัวอย่าง https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/examples/servers/Cargo.toml · ดึง 2026-12-08 · [การสรุปว่า "ต้องเพิ่ม feature transport-io" มาจากการอ่านซอร์สเท่านั้น ยังไม่ได้ลอง cargo build จริง — ผู้เขียน ebook ต้องคอมไพล์ยืนยัน]

- ตัวอย่าง stdio server จริงใน repo ย้ำเรื่อง log ลง stderr
  > "// Write logs to stderr; stdout carries MCP protocol messages."
  > "let service = Counter::new().serve(stdio()).await.inspect_err(|e| {"
  แหล่ง: examples/servers/src/counter_stdio.rs · https://raw.githubusercontent.com/modelcontextprotocol/rust-sdk/main/examples/servers/src/counter_stdio.rs · ดึง 2026-12-08

- เพิ่ม MCP server เข้า Claude Code: `claude mcp add` แบบ stdio ใช้ `--` คั่นระหว่างตัวเลือกของ Claude กับคำสั่งที่รัน server
  > `claude mcp add [options] <name> -- <command> [args...]`
  > "For stdio servers, the `--` (double dash) separates Claude's own options, such as `--transport`, `--env`, and `--scope`, from the command and arguments that run the server."
  > `claude mcp add --env AIRTABLE_API_KEY=YOUR_KEY --transport stdio airtable -- npx -y airtable-mcp-server`
  แหล่ง: Connect Claude Code to tools via MCP · https://code.claude.com/docs/en/mcp.md · ดึง 2026-12-08
  **ดัดแปลงสำหรับ Rust (ผู้เขียนไฟล์นี้ดัดแปลงตามรูปแบบข้างบน ยังไม่ได้ทดสอบ):** `claude mcp add --transport stdio calculator -- ./target/release/<ชื่อ binary>` [ยังไม่ได้ทดสอบ]

- scope ของ MCP server ใน Claude Code: Local (ค่าเริ่มต้น, เก็บใน `~/.claude.json`), Project (`.mcp.json` ใน root แชร์ผ่าน git), User (ทุกโปรเจกต์)
  > "| Project | Current project only | Yes, via version control | `.mcp.json` in project root |"
  > "Each command writes to local scope unless you add `--scope project` or `--scope user`."
  แหล่ง: Connect Claude Code to tools via MCP · https://code.claude.com/docs/en/mcp.md · ดึง 2026-12-08

- Claude Code ใส่ตัวแปร `CLAUDE_PROJECT_DIR` ให้ server ที่ spawn (server Rust อ่านด้วย `std::env::var` ได้)
  > "Claude Code sets `CLAUDE_PROJECT_DIR` in the spawned server's environment to the project root"
  แหล่ง: Connect Claude Code to tools via MCP · https://code.claude.com/docs/en/mcp.md · ดึง 2026-12-08

- คำเตือนความปลอดภัยของ MCP ฝั่ง Claude Code
  > "Verify you trust each server before connecting it. Servers that fetch external content can expose you to prompt injection risk."
  แหล่ง: Connect Claude Code to tools via MCP · https://code.claude.com/docs/en/mcp.md · ดึง 2026-12-08

- MCP จาก Messages API ตรง ๆ: มี "MCP connector" เชื่อม remote MCP server โดยไม่ต้องเขียน MCP client เอง
  > "MCP connector: Connect to remote MCP servers from the Messages API without a separate MCP client."
  แหล่ง: Tool use with Claude · https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview.md · ดึง 2026-12-08

## 9. แนวปฏิบัติทางการของ Anthropic ที่ใช้กับ Rust ได้

- หลักใหญ่: ให้ Claude มี "การตรวจที่ผ่าน/ไม่ผ่าน" ให้รันเอง (เทสต์, exit code ของ build, linter)
  > "Give Claude something it can run that comes back pass or fail. Once it has that, it can keep going on its own and you don't have to watch."
  > "The check can be almost anything, as long as Claude can read the result: A test file, A build's exit code, A linter"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08  (Rust: `cargo test`, `cargo check`, `cargo clippy` — เป็นการประยุกต์ของผู้เขียน ไม่ใช่ข้อความต้นฉบับ)

- ถ้า repo มีตัวตรวจอยู่แล้ว บรรทัดสำคัญที่สุดใน CLAUDE.md คือคำสั่งรันมัน
  > "If your repo already has one of these, the single most useful line in your `CLAUDE.md` is the command that runs it."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- ขอ "หลักฐาน" ไม่ใช่แค่คำว่าผ่าน
  > "Whichever option you use, ask Claude for *evidence*: the command it ran and its output"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- เขียน prompt ให้เจาะจง และขอให้เขียน failing test ก่อนแก้ (แนวทาง TDD ตามตัวอย่างทางการ)
  > "users report login fails after the session times out. look at token refresh in src/auth/, write a failing test that reproduces it, then fix it"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08  (หน้า best practices ปัจจุบันไม่ได้ใช้คำว่า "TDD" ตรง ๆ — grep ไม่พบ; จึงอ้างได้เฉพาะตัวอย่าง "failing test" นี้)

- ให้ Claude สัมภาษณ์เพื่อเขียน spec แล้วเปิดเซสชันใหม่เพื่อสร้างจาก spec
  > "Interview me until you could write the spec, then write it to SPEC.md."
  > "Once `SPEC.md` exists, start a fresh session to build from it, so the build begins with a clean context and a written definition of done."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- แก้ซ้ำเกิน 2 รอบให้ `/clear` แล้วเขียน prompt ใหม่
  > "after two failed corrections run `/clear` and write a better prompt instead of a third."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- ให้คนอื่น (subagent ใหม่) รีวิวโค้ด ไม่ใช่ตัวที่เขียนเอง
  > "`/code-review` reviews the diff in a fresh subagent that never saw your conversation. It isn't swayed by the reasoning that produced the code."
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- ถ้า Claude ไม่ควรอ่านไฟล์/รันคำสั่งบางอย่าง ใช้ permission rules/sandbox/hook แทนการขอร้องใน CLAUDE.md
  > "a hook is for a rule with *zero* exceptions"
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

- รันเป็นสคริปต์/CI: ตัวอย่าง loop `claude --bare -p ... --allowedTools ... --permission-mode dontAsk --max-turns 20`
  > `claude --bare -p "Migrate $file to the new logger API and commit. Reply OK or FAIL." --allowedTools "Read,Edit,Bash(git add *),Bash(git commit *)" --permission-mode dontAsk --max-turns 20`
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

## 10. กรณีใช้ Claude / AI กับ Rust ที่มีแหล่งจริง

- **Claude เขียน C compiler ด้วย Rust (Anthropic engineering, 5 ก.พ. 2026, Nicholas Carlini)**: 16 agents, ~2,000 เซสชัน Claude Code, ต้นทุนราว $20,000, โค้ด ~100,000 บรรทัด คอมไพล์ Linux 6.9 บน x86/ARM/RISC-V ได้
  > "I tasked 16 agents with writing a Rust-based C compiler, from scratch, capable of compiling the Linux kernel."
  > "Over nearly 2,000 Claude Code sessions and $20,000 in API costs"
  > "the agent team produced a 100,000-line compiler that can build Linux 6.9 on x86, ARM, and RISC-V."
  แหล่ง: Building a C compiler with a team of parallel Claudes · https://www.anthropic.com/engineering/building-c-compiler · 2026-02-05 · [ผู้ขายรายงานเอง] (ตัวเลขข้างต้นมาจากการสกัดของ WebFetch ซึ่งคัดข้อความจากหน้าจริง)

- ข้อจำกัดที่บทความเองยอมรับ
  > "The Rust code quality is reasonable, but is nowhere near the quality of what an expert Rust programmer might produce."
  > "It's not yet a drop-in replacement for a real compiler."
  > "So it's important that the task verifier is nearly perfect, otherwise Claude will solve the wrong problem."
  แหล่ง: Building a C compiler ... · https://www.anthropic.com/engineering/building-c-compiler · 2026-02-05 · [ผู้ขายรายงานเอง]

- repo ของงานนั้น: เขียนด้วย Rust ทั้งหมด โดย Claude Opus 4.6; README เตือนไม่ให้นำไปใช้จริง
  > "100% of the code and documentation in this repository was written by Claude Opus 4.6."
  > "As a result, I do not recommend you use this code!"
  > "None of it has been validated for correctness."
  แหล่ง: anthropics/claudes-c-compiler · https://github.com/anthropics/claudes-c-compiler · ดึง 2026-12-08 (วันที่ push ล่าสุดตาม GitHub API: 2026-02-05) · [ผู้ขายรายงานเอง]

- **Anthropic ย้าย Messages API จาก Python ไป Rust (25 พ.ย. 2026)**: Claude เขียนเวอร์ชันแรกของ request path ใน ~1 สัปดาห์; CPU ต่อ request ลดราว 70%; median time to first token ลดราว 20%; memory ต่อ request ลด >80% (ตามคำบรรยายกราฟ)
  > "Claude wrote a first version of the API's core request path in about a week."
  > "uses about 70% less CPU per request"
  > "cuts median time to first token by about 20%"
  แหล่ง: Migrating our Messages API to Rust · https://www.anthropic.com/research/migrating-api-to-rust · 2026-11-25 · [ผู้ขายรายงานเอง]

- บทเรียนเรื่อง "การตรวจสอบ" (สำคัญมากกับหนังสือ Rust): เทสต์ผ่าน ~98% แต่ตรงกับ production แค่ ~หนึ่งในสี่ ต้อง shadow traffic; **บทความไม่ได้พูดถึงว่าคอมไพเลอร์/type system ของ Rust ช่วย**
  > "Our Rust API passed about 98% of its tests in April, yet only about a quarter of inputs matched on production traffic."
  > "Verification is the new bottleneck."
  > "Running requests through old and new code and comparing the results is often called _shadowing_."
  แหล่ง: Migrating our Messages API to Rust · https://www.anthropic.com/research/migrating-api-to-rust · 2026-11-25 · [ผู้ขายรายงานเอง]

- รายงานข่าวภายนอกยืนยัน 70% / 20% และเตือนเรื่องเทสต์เดิมไม่สมบูรณ์
  > "now uses about 70% less CPU per request"
  > "were incomplete and coupled with Python implementations, meaning some tests were incorrectly passed."
  แหล่ง: InfoWorld (Taryn Plumb) · https://infoworld.com/article/4253460/anthropic-says-it-moved-its-claude-api-from-python-to-rust-with-no-downtime.html · 2026-11-25 · [แหล่งรอง อ้างตัวเลขจาก Anthropic]

- **Bun ย้ายจาก Zig ไป Rust ด้วย Claude Code (บทความ "How Anthropic runs large-scale code migrations with Claude Code", 16 ก.ค. 2026)**
  > "A million lines of code were produced in less than two weeks"
  > "with 100% of Bun's existing test suite passing in CI before merge"
  > "Nineteen regressions surfaced after merge and have all been fixed."
  > "Let scripts — a compiler, a diff, a test suite — be the referee."
  > "Jarred banned the compiler from the loop entirely and deferred it to the next step, because cargo takes minutes."
  แหล่ง: How Anthropic runs large-scale code migrations with Claude Code · https://claude.com/blog/ai-code-migration · 2026-07-16 · [ผู้ขายรายงานเอง] (กรอบ 6 ขั้นของบทความ: "Step 1 — Create the rulebook, dependency map, and gap inventory", "Step 2 — Stress-test the rules", "Step 3 — Translate everything", "Steps 4, 5, 6 — Compile, run, and match behavior")

- **Ladybird แปลง LibJS (JavaScript engine) จาก C++ เป็น Rust ด้วย Claude Code + Codex (Andreas Kling, 23 ก.พ. 2026)**
  > "I used Claude Code and Codex for the translation."
  > "The result was about 25,000 lines of Rust, and the entire port took about two weeks."
  > "The requirement from the start was byte-for-byte identical output from both pipelines."
  > "This was human-directed, not autonomous code generation."
  แหล่ง: Ladybird adopts Rust, with help from AI · https://ladybird.org/posts/adopting-rust/ · 2026-02-23 · (ยืนยันซ้ำผ่าน https://simonwillison.net/2026/Feb/23/ladybird-adopts-rust/ ซึ่งคัดข้อความเดียวกัน)

- **DARPA TRACTOR** (Translating All C to Rust): โปรแกรมแปลง C เก่าเป็น Rust อัตโนมัติ ใช้เทคนิค ML รวม LLM; เป้าหมายคุณภาพเทียบนักพัฒนา Rust ฝีมือดี
  > "The TRACTOR program aims to automate the translation of legacy C code to Rust."
  > "achieve the same quality and style that a skilled Rust developer would produce."
  > "Translating All C to Rust (TRACTOR) program wants to seize this opportunity"
  แหล่ง: DARPA TRACTOR · https://www.darpa.mil/research/programs/translating-all-c-to-rust (ไม่มีวันที่บนหน้า) และ DARPA news "memory safety vulnerabilities" · https://www.darpa.mil/news/2024/memory-safety-vulnerabilities · 2024-07-31

- สถานะผลลัพธ์ของ TRACTOR ที่วัดได้: **ยังหาตัวเลขผลสำเร็จจากแหล่งหลักไม่ได้** (หน้า DARPA เป็นประกาศโครงการ ไม่ใช่รายงานผล) — ผลการค้นหาแจ้งว่า MIT Lincoln Laboratory ออก benchmark ทุก 6 เดือน (https://www.ll.mit.edu/tractor) แต่ผมยังไม่ได้เปิดหน้านั้น [เปิดไม่ได้/ยังไม่เปิด]

- **งานวิจัย RustAssistant (Microsoft Research, arXiv 2308.05177, ส่ง 9 ส.ค. 2023)**: ใช้ LLM แก้ compilation error ของ Rust แบบวนกับคอมไพเลอร์; ความแม่นยำสูงสุดราว 74% บน error จริงจาก repo โอเพนซอร์ส (ใช้ GPT ไม่ใช่ Claude)
  > "RustAssistant is able to achieve an impressive peak accuracy of roughly 74%"
  > "Submitted on 9 Aug 2023."
  แหล่ง: Fixing Rust Compilation Errors using LLMs (RustAssistant) · https://arxiv.org/abs/2308.05177 · 2023-08-09 · [อาจล้าสมัย: รุ่นโมเดลปี 2023; ตัวเลข 92.59%/72%/73.63% และ 75% บน Clippy มาจากสรุปผลค้นหา ไม่ได้เห็นในหน้า abstract ที่เปิด — ห้ามอ้างจนกว่าจะเปิด PDF]

- **"คอมไพเลอร์เข้มงวดทำให้ AI แก้โค้ดดีขึ้น" — มีแหล่ง แต่เป็นประสบการณ์ผู้เขียน ไม่ใช่การทดลองควบคุม**
  > "Rust's compiler acts as an automatic expert reviewer for each edit the AI makes."
  > "The feedback loop is measured in seconds, not debugging sessions."
  > "Logic errors still slip through: code review is still essential."
  > "An AI tool might need several iterations to get the borrowing and lifetimes right."
  แหล่ง: "Coding Rust with Claude Code and Codex" (Tigran Bayburtsyan) · https://dev.to/tigranbs/coding-rust-with-claude-code-and-codex-2c4j · 2025-12-29 · [แหล่งเดียว] [ประสบการณ์ส่วนตัว ไม่มี benchmark]
  (บทความอ้างคำพูดของ Julian Schrittwieser แห่ง Anthropic ว่า "Rust is great for Claude Code to work unsupervised on larger tasks." — เป็นการอ้างต่อทอดสอง ผมไม่ได้เปิดต้นทางของคำพูดนั้น [แหล่งเดียว][ยังไม่ยืนยันต้นทาง])

## 11. ความปลอดภัย: API key

- ห้ามเก็บ key ใน source control / client-side / prompt
  > "Keep keys out of source control, client-side code, and prompts."
  แหล่ง: Developer API keys · https://platform.claude.com/docs/en/manage-claude/api-keys.md · ดึง 2026-12-08

- ใช้ env var `ANTHROPIC_API_KEY` ที่ SDK/CLI อ่านเอง; Console แสดง key ครั้งเดียว
  > "The SDK and the CLI read a key from the `ANTHROPIC_API_KEY` environment variable."
  > "The Console shows the full key only once. Copy it and store it somewhere safe, such as a secrets manager. If you lose it, create a new key."
  แหล่ง: Developer API keys · https://platform.claude.com/docs/en/manage-claude/api-keys.md และ Get your Claude API key · https://platform.claude.com/docs/en/get-api-key.md · ดึง 2026-12-08

- เก็บใน secrets manager, หมุน key ตามรอบ, ปิด/ลบ key ที่สงสัยว่ารั่ว
  > "Store API keys in a secrets manager, rotate them on a schedule, and disable or delete any key you think has leaked."
  แหล่ง: Developer API keys · https://platform.claude.com/docs/en/manage-claude/api-keys.md · ดึง 2026-12-08

- ทางเลือกที่ไม่ต้องมี key ในเครื่อง: CLI sign-in (`ant auth login`) และ Workload Identity Federation สำหรับ CI/เซิร์ฟเวอร์
  > "CLI sign-in, Workload Identity Federation, and App Attest give your code a short-lived access token for one workspace in your organization. There’s no key to create, copy, or rotate."
  แหล่ง: Authentication · https://platform.claude.com/docs/en/manage-claude/authentication.md · ดึง 2026-12-08

- ตัวอย่างทางการแสดงการดึง key จาก secrets manager แล้วส่งเข้า client (ใน Rust ก็แนวเดียวกัน: ดึงตอนรัน ไม่ฝังในโค้ด)
  > "Or pass a key that you load from a secrets manager:"
  แหล่ง: Developer API keys · https://platform.claude.com/docs/en/manage-claude/api-keys.md · ดึง 2026-12-08

- Agent SDK: ห้ามให้ลูกค้า login claude.ai ผ่านแอปของบุคคลที่สาม ให้ใช้ API key
  > "Unless previously approved, Anthropic does not allow third party developers to offer claude.ai login or rate limits for their products, including agents built on the Claude Agent SDK."
  แหล่ง: Agent SDK overview · https://code.claude.com/docs/en/agent-sdk/overview.md · ดึง 2026-12-08

- Claude Code เองเตือนว่า CLAUDE.md/ memory ไม่ใช่กลไกความปลอดภัย; ใช้ permission rules + sandbox + hook เมื่อมีไฟล์ที่ห้ามอ่าน (เช่น `.env`)
  > "A file that must never be read"  (อยู่ในรายการสิ่งที่ "No default can know" ซึ่งต้องตั้งค่าเอง)
  แหล่ง: Best practices for Claude Code · https://code.claude.com/docs/en/best-practices.md · ดึง 2026-12-08

---

## ข้อควรระวัง / ความเข้าใจผิดที่พบบ่อย

1. **ไม่มี SDK Rust ทางการ** — อย่าเขียนว่า "Anthropic SDK for Rust" ใน ebook; crate ชุมชนตัวที่ดาวน์โหลดสูงสุด (`anthropic-ai-sdk`, ~51k) อัปเดตล่าสุด ม.ค. 2026 ก่อน Claude 5.5 และก่อน API version 2026-10-21 → ยังไม่รู้ว่ารองรับหรือไม่ การสอนเรียกด้วย `reqwest` + `serde` ตรง ๆ ปลอดภัยกว่าผูกกับ crate ชุมชน
2. **API version 2026-10-21 ลบ `temperature`/`top_p`/`top_k`** — บทความ/โค้ดเก่าที่ส่งพารามิเตอร์เหล่านี้จะได้ 400 ต้องไม่ใส่ใน struct request ตัวอย่าง
3. **`x-api-key` กับ `Authorization: Bearer`** — เอกสารสองหน้าพูดต่างกันเล็กน้อย (quickstart ใช้ `x-api-key`; หน้า API keys เรียก `x-api-key` ว่า legacy) ส่งอย่างเดียว ไม่ใช่ทั้งสอง; ควรลองรันกับ key จริงก่อนพิมพ์
4. **`anthropic-version`**: หน้า versioning บอก "must send" แต่หน้า reference ระบุ optional — ให้ส่งเสมอ
5. **`rmcp` README อาจทำให้คอมไพล์ไม่ผ่านถ้าทำตามตรง ๆ**: ต้องเพิ่ม feature `transport-io` (อ่านจากซอร์ส ยังไม่ได้ build) และ `anyhow`; รุ่น `rmcp` ออกถี่ (3.9→3.12.1 ใน ~4 สัปดาห์) → ตรึงเวอร์ชันใน Cargo.toml ของหนังสือและทดสอบก่อนพิมพ์
6. **ห้าม `println!` ใน MCP stdio server** — spec ห้ามเขียนอะไรลง stdout ที่ไม่ใช่ข้อความ MCP; ใช้ `eprintln!`/tracing ไป stderr
7. **auto mode เป็นค่าเริ่มต้นแล้ว** ใน Claude Code v2.1.283+ — ภาพประกอบ/คำอธิบายที่บอกว่า "ถามทุกครั้ง" ล้าสมัย
8. **CLAUDE.md ไม่ใช่การบังคับ** — ถ้าต้องการให้ `cargo fmt`/`cargo clippy` รันทุกครั้ง ต้องใช้ hook ไม่ใช่เขียนในไฟล์
9. **ตัวเลขจากบทความ Anthropic (C compiler, Messages API, Bun) เป็น "ผู้ขายรายงานเอง"** และบทความ Messages API เองยอมรับว่าเทสต์ผ่าน 98% แต่ production ตรงแค่ ~25% — จึงใช้เป็นบทเรียนเรื่อง verification ได้ แต่อย่าเขียนว่า "AI แปลง Rust ได้ถูกต้องอัตโนมัติ"
10. **เรื่อง "คอมไพเลอร์ Rust ช่วย AI"**: แหล่งที่หาได้คือบล็อกประสบการณ์ ไม่ใช่งานวัดผล; บทความ Anthropic เรื่อง Messages API ไม่ได้อ้างเรื่องนี้ (ตรวจแล้ว) — ถ้าเขียนในหนังสือต้องใส่ว่าเป็นความเห็น/ประสบการณ์
11. **ราคา**: Haiku 5.5 มีสองระดับตามความยาว prompt (≤100k / >100k) — ตารางหน้า overview เขียนแค่ "From $0.10 / $0.50"; Opus 5.5 ราคา $4/$20 ถูกกว่า Opus 5 ($5/$25) และรุ่น 4.x
12. **JetBrains**: ห้ามเขียนว่ารองรับ RustRover จนกว่าจะยืนยัน (เอกสารไม่ได้ระบุชื่อ)
13. **Agent SDK ไม่มีใน Rust** — ภาษาอื่นต้องเรียก `claude -p --output-format json` เป็น subprocess

## ยังหาไม่ได้ / ยังไม่ได้ทำ

- ตัวอย่าง Rust ที่ **คอมไพล์และรันจริง** (reqwest ยิง Messages API, rmcp server, hooks cargo) — เครื่องนี้ไม่มี `cargo`/`rustc` จึงยังไม่ได้ยืนยันสักตัวอย่าง
- ข้อมูลว่า crate ชุมชน (`anthropic-ai-sdk` ฯลฯ) รองรับ model id `claude-*-5-5` และ API version `2026-10-21` หรือไม่ (ไม่ได้เปิด README/ซอร์สของ crate เหล่านี้)
- Plugin/LSP ของ Rust (rust-analyzer) สำหรับ Claude Code โดยเฉพาะ — เอกสารมีกลไก `lspServers` แต่ไม่พบ plugin Rust ที่เอกสารระบุชื่อ
- การรองรับ RustRover ของปลั๊กอิน Claude Code (เอกสารไม่ระบุชื่อ)
- หน้า "AI for Rust development" ของ JetBrains (https://blog.jetbrains.com/rust/2026/11/04/ai-for-rust-development/) — WebFetch ได้ 403 [เปิดไม่ได้]; การลองผ่าน r.jina.ai ถูกระบบปฏิเสธสิทธิ์ จึงไม่ได้ใช้
- ผลวัดผลสำเร็จของ DARPA TRACTOR (benchmark ที่ ll.mit.edu/tractor ยังไม่ได้เปิด)
- ต้นทางของคำพูด Julian Schrittwieser ("Rust is great for Claude Code to work unsupervised on larger tasks") — มีแต่ที่อ้างต่อใน dev.to
- งานวิจัยแบบควบคุมที่พิสูจน์ว่า "ภาษาที่คอมไพเลอร์เข้มงวด → LLM แก้โค้ดได้ดีขึ้น" ยังหาไม่ได้ (RustAssistant วัดแค่ความสามารถแก้ error ของ Rust ไม่ได้เทียบกับภาษาอื่น)
- ตัวเลข token ของภาษาไทยต่อ tokenizer ใหม่ (แหล่งให้แค่ "~30% more tokens" โดยรวม)
- วันที่เผยแพร่ของหน้า docs ทางการ (ไม่มีบนหน้า) และราคาแผน claude.com/pricing ไม่มีวันที่ — ให้เปิดซ้ำก่อนส่งพิมพ์
