# 🚀 推广手册 · Promotion Playbook

> 私密PDF工具箱的开源推广全流程。目标：用最小成本把第一个 1000 个真实用户引进来，并建立长期流量渠道。
> **发布前先把本文里的 `https://cchichi.github.io/privatepdf` 全部替换成你的真实上线地址**（全局替换即可）。

---

## 0. 发布前检查清单

- [ ] 站点已部署且 HTTPS 可访问（GitHub Pages / Cloudflare Pages）
- [ ] 用手机打开一次：排版正常、每个工具实测一遍
- [ ] GitHub 仓库 README 里的 demo 链接指向线上地址
- [ ] 打开 `assets/js/config.js`，填入统计脚本（推荐 [Cloudflare Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics)，免费、免 Cookie 提示）
- [ ] 所有推广链接加上 `?utm_source=渠道名`，便于后续判断哪个渠道有效
- [ ] 准备一张产品截图 / 30 秒 GIF（工具处理文件的录屏，推荐 [ScreenToGif](https://screentogif.com/)）
- [ ] （可选）申请一个独立域名，如 `privatepdf.app`，比 *.github.io 更可信、更好记

---

## 1. 发布节奏（建议按顺序，一周内打完）

| 天 | 动作 | 目的 |
|---|---|---|
| D1 | GitHub 仓库完善 + 知乎回答 1-2 个 + V2EX | 中文第一批种子用户 |
| D2 | 小红书首发 + 即刻/朋友圈 | 中文传播 + 观察反馈 |
| D3 | Show HN（工作日上午 8-10 点美东） | 英文技术圈首发 |
| D4 | Reddit（r/SideProject、r/pdf）+ Twitter/X | 英文扩散 |
| D5 | Product Hunt（周二-周四 0:01 PT 提交） | 英文峰值曝光 |
| D6-D7 | 掘金/CSDN 技术长文（build in public 角度） | SEO 长期流量 |
| 长期 | 每周 1 篇 SEO 文章 + 1 个知乎回答 | 滚雪球 |

> ⚠️ 礼仪：Show HN 只发一次；Reddit 发帖前先读版规（很多版禁止纯广告，用"我做了个东西求反馈"的口吻）；小红书别放外链，引导搜索仓库名。

---

## 2. Show HN（Hacker News）

**标题（一字不改可用）：**

```
Show HN: PrivatePDF – Free PDF tools that run entirely in your browser
```

**正文（发布时选 text post，或贴仓库链接配这段首评）：**

```
Hi HN! I built PrivatePDF because every "free online PDF tool" I used uploaded my
files to somebody's server first — not great for contracts, invoices, or IDs.

PrivatePDF is a collection of 10 PDF tools (merge, split, compress, watermark,
images⇄PDF, page numbers, extract text…) that run 100% in the browser using
pdf-lib and PDF.js. There is no backend at all: no upload endpoint, no database,
nothing that can leak. You can verify it in DevTools — zero network requests
while processing.

- Works offline once installed (it's a PWA)
- No file size or usage limits — bounded only by your device's memory
- CJK watermarks/page numbers work (Canvas rasterization fallback)
- Bilingual UI (English / 简体中文)
- No build step: plain HTML/CSS/JS, libraries vendored, MIT licensed

Demo: https://cchichi.github.io/privatepdf
Code: https://github.com/cchichi/privatepdf

Roadmap ideas: client-side encryption (qpdf-wasm), OCR (tesseract.js),
e-signatures. Happy to hear what tools you'd want next!
```

**技巧**：发布后 1 小时内守着评论区，认真回复每一条技术提问；标题里别写 "free online tool"（会被当 spam）。

---

## 3. Product Hunt

**Name**: PrivatePDF — Free PDF tools that never upload your files

**Tagline（≤60字符）**:
```
10 PDF tools. 0 uploads. Your files never leave your browser.
```

**Description**:
```
PrivatePDF is a collection of 10 free, privacy-first PDF tools that run entirely
in your browser — merge, split, organize, compress, watermark, page numbers,
images⇄PDF and more. No uploads, no sign-up, no size limits, works offline as an
installable PWA. Fully open source (MIT), no backend, no tracking.
```

**First comment（Maker 评论，发布后立刻发）**:
```
Hey PH! 👋

I got tired of "free" PDF tools that quietly upload your contracts and IDs to
their servers. So I built PrivatePDF: 10 tools that never see your files leave
your device.

Three things I'm proud of:
🔒 Verifiable privacy — open DevTools and watch zero requests happen
📴 It's a real PWA — install it, unplug the internet, it still works
🧩 Fully open source (MIT) — fork it, self-host it, audit it

What I'd love feedback on: which tools are missing for your workflow? Encryption
and local OCR are next on my list.

Demo: https://cchichi.github.io/privatepdf
GitHub: https://github.com/cchichi/privatepdf
```

**素材**：Galaxy/Shot 截图 1 张 + GIF 1 张（整理页面拖拽最出效果）。

---

## 4. Reddit

**r/SideProject（标题）：**
```
I built an open-source alternative to upload-based PDF tools — files never leave your browser
```

**正文：**
```
Like most people I use PDF tools a few times a week, and I always felt uneasy
uploading contracts/invoices to random sites (some of them even state in their
privacy policy that files are stored for X days).

So over the last week I built PrivatePDF — 10 PDF tools that run 100% in the
browser (pdf-lib + PDF.js, no backend at all):

merge, split, organize (visual page editor), rotate, compress, watermark
(CJK support), page numbers, extract text, images⇄PDF (incl. iPhone HEIC)

- No upload, no account, no size limits
- Works offline once loaded (PWA, MIT licensed)
- You can verify the no-upload claim in DevTools

Live: https://cchichi.github.io/privatepdf
Source: https://github.com/cchichi/privatepdf

Would love honest feedback — especially on what's missing vs. the tools you
currently pay for.
```

**r/pdf / r/DataHoarder 变体**：把第一段换成隐私/自托管角度："self-hostable, works offline"。

---

## 5. V2EX（分享创造节点）

**标题：**
```
[开源] 私密PDF工具箱：10 个纯本地运行的 PDF 工具，文件永不上传
```

**正文：**
```
起因很简单：每次用在线 PDF 工具处理合同、发票，把文件上传到对方服务器那一刻总是不踏实，
更别说有些工具的隐私政策里明晃晃写着"文件将保留 XX 天"。

于是花了一些时间做了「私密PDF工具箱」：10 个工具全部在浏览器本地运行，
没有后端、没有数据库、没有上传接口——想泄露都没有东西可泄。

工具列表：
• 合并 / 拆分（每N页、自定义范围、提取选中页）
• 页面整理（缩略图拖拽排序、旋转、删除）
• 压缩（三档强度，适合扫描件）
• 水印（平铺、角度、透明度，中文完美支持）
• 页码（4 种位置 × 5 种格式）
• 图片转 PDF（JPG/PNG/WebP/HEIC，iPhone 照片直接拖）
• PDF 转图片（96/150/300 DPI，多页打包 ZIP）
• 提取文字

特点：
1. 纯静态无构建，所有依赖本地化，F12 网络面板可以验证处理时零请求
2. PWA，安装后断网也能用
3. 中英双语，MIT 协议，欢迎 Fork 自部署（内网部署也行）

在线体验：https://cchichi.github.io/privatepdf
GitHub：https://github.com/cchichi/privatepdf

后续路线：本地加密/解密（qpdf-wasm）、OCR（tesseract.js）、电子签名。
求反馈，尤其是：你还会为哪些 PDF 功能付费？
```

---

## 6. 小红书（图文笔记）

**标题（20字内，任选）：**
- `发现一个神仙PDF工具，文件不上传！`
- `打工人必备｜隐私拉满的免费PDF工具箱`
- `谁还不知道这个PDF工具，免费无广告`

**正文：**
```
姐妹们！处理合同/标书/证件最怕什么？
文件被传到不知名服务器上 😨

挖到一个宝藏开源工具：私密PDF工具箱 🔒

✅ 合并、拆分、压缩、加水印、加页码，10个功能全免费
✅ 最大的亮点：全部在浏览器本地处理，文件根本不会上传！
　（断网都能用，F12 可以亲自验证）
✅ 无需注册登录，没有次数限制
✅ 手机电脑都能用，还能安装成桌面App
✅ iPhone 的 HEIC 照片直接转PDF，亲测好用

适合谁：
📄 经常处理合同标书的
🧾 报销发票要合并的
🪪 证件照片转PDF的
🤫 任何不想把隐私文件传网上的人

开源地址：GitHub 搜「privatepdf」
浏览器直接打开就能用，码住不谢！🎉

#PDF工具 #效率工具 #办公技巧 #开源项目 #打工人必备 #免费工具
```

**配图建议**：9 张图 = 首页 1 张 + 各工具界面截图 4 张 + "F12 零请求"证据图 1 张 + 对比表格 1 张 + 使用场景 2 张。

---

## 7. 知乎

** strategy**：不要发"分享帖"，去回答高流量问题。搜索这些问题去回答：
「有哪些好用的PDF工具？」「免费合并PDF的软件有哪些？」「有什么软件能保护隐私？」
「PDF怎么免费压缩？」以及办公类问题下的"工具推荐"回答。

**回答模板（开头给结论，中间给证据，结尾给链接）：**
```
推荐一个我一直在用的：私密PDF工具箱（开源，免费，无广告）。

先说它和常见在线工具的本质区别：
iLovePDF、Smallpdf 这类工具的工作方式是【把你的文件上传到他们的服务器】，
处理完再给你下载。合同、发票、证件这类文件，等于在别人服务器上过了一遍。

这个工具箱是完全相反的思路：10 个工具全部在你的浏览器里本地运行
（pdf-lib + PDF.js 实现），文件从头到尾不离开你的电脑。

你可以亲自验证：打开浏览器 F12 → Network 面板，随便处理一个文件，
会发现网络请求数为 0。这也是它敢说"隐私安全"的原因——不是信任我，
而是根本没有数据传输发生。

功能覆盖日常 90% 需求：合并、拆分、页面整理、旋转、压缩、
水印（支持中文平铺）、页码、图片转PDF（含iPhone HEIC）、PDF转图片、提取文字。

另外几个加分项：
- 完全免费，无次数限制，无文件大小限制
- 可以安装成桌面应用（PWA），断网也能用
- 开源 MIT 协议，公司可以合法地内网部署

地址：https://cchichi.github.io/privatepdf （GitHub 搜 privatepdf 可以看源码）

唯一的"缺点"：纯浏览器实现，超大的文件（几百MB）处理速度取决于
你的电脑配置，不过一般文件都是秒级。
```

---

## 8. 即刻 / 朋友圈 / 微博（短文案）

```
开源了一个小东西：私密PDF工具箱。

合并/拆分/压缩/水印等 10 个 PDF 工具，全部在浏览器本地运行，
文件永不上传，断网也能用，MIT 开源。

起因是每次把合同传给在线工具时都不太踏实——
现在可以 F12 亲自验证：处理时网络请求数为 0。

GitHub 搜「privatepdf」｜在线用：https://cchichi.github.io/privatepdf
求个 Star ⭐ 也欢迎提需求
```

---

## 9. Twitter/X（英文 thread）

```
1/ I got tired of "free" PDF tools uploading my contracts to their servers.

So I built PrivatePDF: 10 PDF tools that run 100% in your browser.

Files never leave your device. Open source, MIT. 🧵↓

https://cchichi.github.io/privatepdf

2/ The trick: there IS no server. pdf-lib + PDF.js do everything locally.

No upload endpoint = nothing to leak, no privacy policy to "trust",
and you can verify it yourself in DevTools (zero requests).

3/ What's inside:

▪ Merge & split (every N pages / custom ranges)
▪ Visual page organizer (drag, rotate, delete)
▪ Compress (3 levels)
▪ Watermark — full CJK support
▪ Page numbers, extract text
▪ Images ⇄ PDF (incl. iPhone HEIC)

4/ It's also a real PWA: install it once, unplug the internet, everything still works.

No accounts. No limits. Bilingual (EN/中文).

5/ Everything is MIT-licensed on GitHub — fork it, self-host it for your team,
or audit it line by line.

Repo: https://github.com/cchichi/privatepdf

Feedback welcome — encryption & local OCR are next!
```

---

## 10. 掘金 / CSDN 技术长文（build in public，长期 SEO）

**标题**：《我开源了一个纯前端 PDF 工具箱：不上传文件的 10 个工具是怎么实现的》

**大纲（按此写 3000 字左右）**：
1. 为什么"在线工具"必然要上传，而纯前端可以不传——隐私即架构
2. 技术选型：pdf-lib（写）vs PDF.js（读渲染）各自的边界；哪些操作永远无法纯前端实现（加密、OCR），引出 wasm 路线
3. 踩坑实录（真实素材，最容易火的部分）：
   - pdf-lib 标准字体不支持中文 → Canvas 光栅化 + embedPng 的混合方案
   - pdf.js 双实例导致 getDocument 挂起的问题
   - Service Worker 缓存策略：HTML 网络优先 vs 资源 SWR 的取舍
   - HEIC 在浏览器的解码方案（heic2any）
4. 性能：主线程渲染为什么会被窗口遮挡节流，以及要不要上 OffscreenCanvas
5. SEO 与变现：为什么每个工具一个独立 URL
6. 项目地址 + Star 引导

---

## 11. SEO 关键词矩阵（每篇文章吃一个词）

| 核心词 | 长尾变体 | 落地页 |
|---|---|---|
| 合并PDF | 多个pdf合并成一个 / pdf合并免费 | /merge/ |
| 拆分PDF | pdf怎么拆分成多个 / 提取pdf某一页 | /split/ |
| 压缩PDF | pdf压缩到1m以内 / pdf太大了怎么变小 | /compress/ |
| 图片转PDF | 手机照片转pdf / heic转pdf / 苹果照片转pdf | /images-to-pdf/ |
| PDF转图片 | pdf转jpg / pdf转png高清 | /pdf-to-images/ |
| PDF水印 | pdf加水印怎么弄 / pdf添加水印免费 | /watermark/ |
| PDF页码 | pdf怎么添加页码 | /page-numbers/ |
| 提取文字 | pdf转word免费(文字部分) / pdf文字复制 | /extract-text/ |

写作模板：痛点场景开头（50字）→ 现有方案的隐私/收费/限制问题 → 免费在线方案（链接到工具页）→ 步骤截图 → FAQ 3条 → 内链 2-3 个其他工具。

---

## 12. 变现路线（原 README 手册，供参考执行）

### 1）广告（最快见效）
- 流量起来后申请 [Google AdSense](https://adsense.google.com)（需要原创内容、已部署域名，审核 1-2 周）
- 通过后打开 `assets/js/config.js`：
  ```js
  adsEnabled: true,
  adsenseClient: "ca-pub-你的ID",
  ```
  全站预留广告位（首页 + 每个工具页中部）自动生效
- 参考收益：美区工具流量 RPM $3-8，中文 ¥3-10

### 2）统计
- Cloudflare Web Analytics（免费）或 Plausible，填 `analyticsScriptUrl` 即可，无需 Cookie 弹窗

### 3）进阶变现（有流量后再做）
- **Freemium**：批量处理（一次 50 个文件）、批量水印模板 → Stripe / Lemon Squeezy / 国内用面包多，一次性解锁 ¥29-69
- **私有化部署版**：律所、财务、 HR 对文件隐私极敏感，内网版报价 ¥2000+/年
- **卖站**：工具站是 Flippa 等平台的硬通货，通常按月利润 ×30-40 倍成交

### 4）判断渠道有效性
每个渠道链接带 UTM（`?utm_source=xiaohongshu` 等），配合统计分析 30 天，把时间投给 ROI 最高的两个渠道。

---

## 13. 后续路线图（也是 PR 素材）

1. PDF 加密/解密（qpdf-wasm / pdfium）
2. 本地 OCR（tesseract.js）
3. 电子签名（手写绘制）
4. Excel/Word → PDF
5. 更多语言（日/韩/西）
6. 每个工具的英文独立静态页 `/en/`（彻底解决英文 SEO）
