# 贡献指南 · Contributing

Thanks for considering a contribution! / 感谢你考虑为本项目做贡献！
This project is intentionally **zero-build, zero-framework** — if you can write HTML and JavaScript, you can add a tool in about 30 minutes.
（本项目刻意保持**零构建、零框架**——只要会写 HTML 和 JavaScript，约 30 分钟就能新增一个工具。）

## 本地运行 / Local dev

```bash
python -m http.server 8080   # or: npx serve
# open http://localhost:8080
```

必须通过 HTTP 访问（浏览器安全限制，`file://` 不行）。
Must be served over HTTP, not opened via `file://`.

## 新增一个工具 / Add a new tool (the most common PR)

1. **`tools/scripts/<your-tool>.js`** — tool logic. Use the helpers from `PPDF.util`
   (`makeDropzone`, `loadPdfLib`, `loadPdfJsDoc`, `renderPageToCanvas`, `zipFiles`, `progress`, `toast`…).
   Read any existing script (e.g. `tools/scripts/rotate.js`) as a template — they all share the same shape.
2. **`tools/fragments/<your-tool>.html`** — the tool's options UI (the part inside the card, below the dropzone).
3. **`tools/gen.mjs`** — add an entry to the `TOOLS` array (slug, title/desc for SEO, vendor libs, icon path data).
4. Run `node tools/gen.mjs` — your `<tool>/index.html` is generated.
5. Add i18n strings for both `zh` and `en` in `assets/js/i18n.js`.
6. Add the tool card to `index.html` and the footer links, then open a PR.

### 规则 / Ground rules

- **Everything stays client-side.** No fetch to third-party APIs, no analytics inside tool logic, no CDNs — vendor everything into `assets/vendor/`.
- Keep each tool self-contained in its own script; shared code goes into `assets/js/common.js`.
- UI text must go through the i18n dictionary (`data-i18n` attributes), never hard-coded.
- Test with a real browser before submitting (we do not have CI yet — describe your manual test steps in the PR).

## 报告 Bug / Bug reports

Open an issue with: browser + version, the tool page, steps to reproduce, and (if possible) the console output. Do **not** attach confidential documents — describe the file instead (page count, text-only or scanned, etc.).

## 路线图 / Roadmap ideas

Client-side encryption (qpdf-wasm) · local OCR (tesseract.js) · e-signature · Excel/Word → PDF · batch mode · `/en/` mirrors for SEO. Pick anything — or surprise us.

## License

By contributing you agree that your contributions will be licensed under the [MIT License](LICENSE).
（提交贡献即表示你同意其以 MIT 协议发布。）
