# 🔒 私密PDF工具箱 · PrivatePDF Tools

[English](#english) | [中文](#中文)

**Files never leave your device. 10 free PDF tools that run 100% in your browser — merge, split, compress, watermark, images⇄PDF and more. No upload, no sign-up, no size limits, works offline.**

**文件永不上传服务器的免费 PDF 工具箱：合并、拆分、压缩、水印、页码、图片互转、提取文字……全部在你的浏览器本地完成。**

🌐 **Live demo / 在线使用**: https://cchichi.github.io/privatepdf/ （自部署：推代码即发版）

![PrivatePDF screenshot](docs/screenshot-home.png)

<p align="center"><img src="docs/screenshot-organize.png" width="560" alt="organize pages — visual thumbnail editor"></p>
<p align="center"><i>整理页面：缩略图拖拽排序 / 旋转 / 删除，全程本地处理</i></p>

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)]()
[![No tracking](https://img.shields.io/badge/tracking-none-success.svg)]()
[![No build](https://img.shields.io/badge/build-none-orange.svg)]()

---

<a name="english"></a>
## English

### Why PrivatePDF?

Every popular online PDF tool uploads your file to their server first. For contracts, invoices, IDs and confidential documents, that is a real privacy risk. PrivatePDF takes the opposite approach: **all processing happens locally in your browser** using pdf-lib and PDF.js. You can even verify it yourself — open DevTools → Network, load a file, and watch: zero requests.

| | This project | Upload-based tools |
|---|---|---|
| Files uploaded | **Never** | Always |
| Size / usage limits | **None** | Often limited |
| Works offline | **Yes (PWA)** | No |
| Sensitive documents | **Zero risk** | Server retention risk |

### Tools included

| Tool | Path | Notes |
|---|---|---|
| Merge PDF | `/merge/` | Drag to reorder |
| Split PDF | `/split/` | Every N pages / custom ranges / extract selection |
| Organize pages | `/organize/` | Visual thumbnails: reorder, rotate, delete |
| Rotate PDF | `/rotate/` | All / odd / even / custom range |
| Images to PDF | `/images-to-pdf/` | JPG / PNG / WebP / **HEIC (iPhone)** |
| PDF to images | `/pdf-to-images/` | PNG / JPG, 96–300 DPI, auto ZIP |
| Compress PDF | `/compress/` | 3 strength levels, honest size report |
| Watermark | `/watermark/` | Tiling, angle, opacity; **CJK text works** |
| Page numbers | `/page-numbers/` | 4 positions, 5 formats |
| Extract text | `/extract-text/` | Copy or download as TXT |

### Highlights

- 🔒 **Private by design** — no backend, no database, no upload endpoint, nothing to leak
- ⚡ **Instant** — processing speed = your CPU, not your bandwidth
- 🌐 **Bilingual** — 简体中文 / English UI
- 📴 **Installable PWA** — works fully offline after first visit
- 🧩 **Zero build step** — plain HTML/CSS/JS; vendor libs are committed, no CDN needed
- 💰 **Monetization-ready** — AdSense & analytics switches in `assets/js/config.js` (see [PROMOTION.md](PROMOTION.md))

### Quick start

```bash
git clone https://github.com/cchichi/privatepdf.git
cd privatepdf
python -m http.server 8080
# open http://localhost:8080
```

> Must be served over HTTP (not `file://`) due to browser security rules.

### Deploy your own (free, ~1 minute)

- **Cloudflare Pages / Netlify Drop**: drag the folder into their dashboard — done.
- **GitHub Pages**: this repo enables it via `Settings → Pages → Deploy from branch → main / root`.
- **Vercel / any static host**: it's a plain static site.

### Tech notes

- **Stack**: vanilla JS + [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT) + [PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0) + [JSZip](https://stuk.github.io/jszip/) (MIT) + [heic2any](https://github.com/alexcorvi/heic2any) (LGPL-3.0), all vendored locally in `assets/vendor/`.
- **Non-Latin watermarks/page numbers** are rasterized via Canvas because pdf-lib's built-in fonts are Latin-only — zero font payload, perfect CJK support.
- `tools/gen.mjs` regenerates the 9 tool pages from `tools/fragments/` + `tools/scripts/` after edits: `node tools/gen.mjs`. `index.html` and `merge/index.html` are hand-written.
- Service worker: HTML is network-first (updates ship instantly, offline falls back to cache); assets are stale-while-revalidate. Bump the `CACHE` constant when releasing.

### Contributing

Issues and PRs are welcome! Check the [good first issues](https://github.com/cchichi/privatepdf/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and [CONTRIBUTING.md](CONTRIBUTING.md). Roadmap: client-side encryption (WASM), local OCR (tesseract.js), e-signatures, more languages. Growth playbook: [PROMOTION.md](PROMOTION.md).

---

<a name="中文"></a>
## 中文

### 为什么做这个？

主流在线 PDF 工具都会先把你的文件上传到他们的服务器。对合同、发票、证件、标书这类敏感文件来说，这是实打实的泄露风险。私密PDF工具箱反着来：**所有处理都在你的浏览器本地完成**（pdf-lib + PDF.js），不装、不传、不留。你可以自己验证：打开 F12 → Network，随便处理一个文件——请求数为零。

### 隐私优先的设计

- **没有后端**：没有上传接口，就没有泄露、缓存、扫描的可能
- **断网可用**：Service Worker 全量缓存，安装为 PWA 后离线完整可用
- **无限制**：文件大小、使用次数都没有人为限制，处理能力只取决于你的设备
- **中英双语**：右上角一键切换

### 快速开始

```bash
git clone https://github.com/cchichi/privatepdf.git
cd privatepdf
python -m http.server 8080
# 打开 http://localhost:8080
```

### 部署自己的实例（免费，约 1 分钟）

任意静态托管都可以：Cloudflare Pages、Netlify Drop（拖文件夹）、GitHub Pages、Vercel。本仓库可在 `Settings → Pages` 里一键开启。

### 目录结构

```
├── index.html              # 首页
├── <tool>/index.html       # 每个工具一个独立页面（利于 SEO）
├── assets/
│   ├── css/style.css       # 设计系统（浅色/深色）
│   ├── js/config.js        # ★ 广告/统计开关（上线时改这里）
│   ├── js/i18n.js          # 中英双语文案
│   ├── js/common.js        # 公共运行时
│   └── vendor/             # 本地化的第三方库 + PDF 标准字体（无 CDN）
├── tools/                  # 开发用静态页面生成器（部署时可不上传）
├── PROMOTION.md            # 推广手册（各渠道文案 + 变现路线）
└── sw.js / manifest.json   # PWA：可安装、断网可用
```

### 贡献

欢迎 Issue 和 PR！入门任务见 [good first issue 列表](https://github.com/cchichi/privatepdf/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)，贡献指南见 [CONTRIBUTING.md](CONTRIBUTING.md)。路线图：PDF 加密/解密（qpdf-wasm）、本地 OCR（tesseract.js）、电子签名、Excel/Word 转 PDF、更多语言。推广与变现思路见 [PROMOTION.md](PROMOTION.md)。

## License / 许可证

[MIT](LICENSE)。第三方库许可见各上游项目（pdf-lib MIT / PDF.js Apache-2.0 / JSZip MIT / heic2any LGPL-3.0 / 标准字体 Foxit & Liberation 授权见 `assets/vendor/standard_fonts/LICENSE_*`）。
