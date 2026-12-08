# Rust 101 (Not 67)

**English** · [ภาษาไทย](README.th.md)

![A learner at a laptop with a friendly crab and a robot assistant](docs/rust101-hero.jpg)

A Thai-language ebook that teaches Rust from zero, with Claude as a study partner. It is written for two kinds of readers: people who have never programmed, and developers who want to see how far Rust and Claude go in real work. This repository holds the manuscript, the build pipeline, the scripts that compile every Rust example in the book, and the material used to publish and promote it.

The book is free. Download the PDF or EPUB at **https://myweekend.fun/ebooks/rust101**.

## What is in the book

- 20 chapters, 259 pages (A4 PDF) plus an EPUB edition
- 75 Rust code blocks, each compiled and run with Rust 1.100.1 (checked 8 Dec 2026); outputs and error messages in the text come from real runs
- 80 diagrams with Thai labels, drawn from code; 40 cartoon illustrations; a glossary at the end
- Claude as a tutor: example prompts to copy, and a habit of asking for hints instead of answers
- Projects built along the way: a number-guessing game, `tangnote` (a terminal expense tracker), a web API with axum, a Rust program that calls the Claude API, and an MCP server that lets Claude use your own tools

| Part | Chapters |
|---|---|
| Starting out | 1 What Rust is · 2 What a program is · 3 Install Rust, run the first program · 4 Claude as a personal tutor |
| Core language | 5 Variables, types, functions · 6 Control flow and a guessing game · 7 Ownership · 8 Borrowing · 9 struct and enum · 10 Error handling · 11 Collections and iterators · 12 Traits and generics |
| Real projects | 13 Modules, crates, tests · 14 A first CLI tool (tangnote) · 15 Threads and async · 16 A web API with axum |
| Rust with Claude | 17 Claude Code in a Rust project · 18 Calling the Claude API from Rust · 19 An MCP server in Rust · 20 Rust in the real world and a 90-day plan |

## Repository layout

| Path | What it is |
|---|---|
| `raw/ch01.md` … `raw/ch20.md`, `raw/glossary.md` | Manuscript, one Markdown file per chapter |
| `BRIEF.md`, `facts/`, `research/`, `_refs.md` | Book brief, verified fact sheets and sources |
| `build-book.mjs`, `epub.css`, `fonts/` | Build script (HTML, PDF, EPUB) and the Sarabun and Kanit fonts |
| `diagrams.mjs`, `check-diagrams.mjs`, `render-diagrams.mjs` | Renders the ```` ```diagram ```` blocks into Thai diagrams |
| `images/*.jpg`, `captions.json`, `prompts.json` | Cover and chapter illustrations, captions, image prompts |
| `_verify/` | Scripts and Cargo projects that compile every Rust block (`chk/`, `chk_a/`, `ws/`) |
| `_promo/` | Square social cards (`cards/`, `cards.html`) and Facebook posting scripts |

## Build

The build runs on the author's Windows machine. `build-book.mjs` has absolute `D:/Project/...` paths and prints the PDF with `print_pdf.mjs` from a separate local tool, so it will not run elsewhere without editing those paths. Requirements: Node.js, pandoc in `PATH`, and Playwright with Chromium.

```bash
node build-book.mjs          # writes dist/rust101.html, dist/rust101.pdf, dist/rust101.epub
```

After the build, the author's ebook toolkit (not in this repo) stamps running headers, makes the cover full-bleed, fills in table-of-contents page numbers, and checks for clipped lines, Thai word breaks, runts and half-empty pages. The last run on 8 Dec 2026 reported 0 clipped lines, 0 bad word breaks, 0 runts, and 2 mid-chapter pages below 72% full.

## Checking the Rust code

Every Rust block is pulled out of the manuscript into its own Cargo project under `_verify/chk` and `_verify/chk_a`, then built and run inside the official Rust image. Blocks that are meant to fail are checked to fail, and the script prints the error code so it can be compared with the text.

```bash
MSYS_NO_PATHCONV=1 docker run --rm \
  -v "D:/Project/rust101-ebook/_verify/chk:/c" \
  -v rust101-cargo:/usr/local/cargo/registry -v rust101-target:/t \
  -e USER=you rust:latest bash /c/run.sh
```

Each line of output is `OK` or `BAD` per block. `_verify/compose.py` and `compose2.py` stitch fragments that depend on earlier code into complete programs before they are compiled.

## Known limitations

- The build is not portable yet (absolute paths, external print tool).
- The text is Thai only.
- Prices and model details for the Claude API in chapter 18 are as of 8 Dec 2026 and will drift.
