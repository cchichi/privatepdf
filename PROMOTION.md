# 🚀 推广手册 · Promotion Playbook

> 目标：不只是"把链接发出去"，而是**用最小的动作换最多的 Star、Fork 和真实用户**。
> 站点：https://cchichi.github.io/privatepdf/ ｜ 仓库：https://github.com/cchichi/privatepdf

---

## 〇、执行进度（自动化的部分已经做完）

| 动作 | 状态 | 链接 / 位置 |
|---|---|---|
| 阮一峰科技爱好者周刊投稿 | ✅ 已提交 | [ruanyf/weekly#12719](https://github.com/ruanyf/weekly/issues/12719)（周四前有效，被关闭并收录即成功） |
| awesome-privacy 收录 PR | ✅ 已提交 | [Lissy93/awesome-privacy#870](https://github.com/lissy93/awesome-privacy/pull/870)（在 Productivity 分类下新增 PDF Tools 小节，等维护者合并） |
| 掘金长文初稿 | ✅ 已写好 | [promotion/juejin-article.md](promotion/juejin-article.md)（约 4000 字，含 4 个真实踩坑故事+代码，登录掘金后粘贴即发） |
| awesome-selfhosted 收录 PR | ⏳ 建议手动 | 该仓库 PR 要求附 [screenshot + 演示动图 + 明确的 license 证明](https://github.com/awesome-selfhosted/awesome-selfhosted/blob/master/CONTRIBUTING.md)，审核极严，措辞建议：见下文"高杠杆动作"第 1 条 |
| HelloGitHub 月刊投稿 | ⏳ 需登录 | 站内投稿入口需要 GitHub OAuth 登录（无 API），打开 [hellogithub.com](https://hellogithub.com) 右上角登录后点"提交项目"，粘贴 V2EX 文案的第一段 + 仓库链接即可 |
| Social Preview 上传 | ⏳ 需网页操作 | GitHub 无此 API：仓库 → Settings → General → Social preview → 上传 `docs/screenshot-home.png` |
| V2EX / 知乎 / 小红书 / 即刻 / Show HN / Product Hunt 发帖 | ⏳ 需账号 | 文案全部备好在第三节，登录对应平台粘贴即可；发帖时段与注意事项见各节 |

> 自动化能覆盖的（GitHub 生态内的投稿与 PR）已经全部提交；剩下的都需要"你本人的账号登录"，文案已备好，每条平均只需 2-5 分钟粘贴。

---

## 一、去哪发布？—— 优先级决策表（先看这里）

不同渠道的差异不在"流量大小"，而在**受众和 Star 转化率**。这个项目的天然受众是：在意隐私的打工人（使用者）+ 喜欢纯前端架构的开发者（Star/Fork 的人）。据此排序：

### 🥇 第一梯队：先发这里（开发者盘，Star 转化最高）

| 渠道 | 为什么排第一 | 动作 |
|---|---|---|
| **V2EX 分享创造节点** | 中文开发者密度最高；工具类帖平均 50-150 Star，前排帖 300+；你的项目"纯前端+零构建+可自部署"完全对味 | 按第 3 节文案发，发完守评论 2 小时 |
| **阮一峰科技爱好者周刊** | **单次收益最大的免费渠道**：被收录后稳定带来数百 Star，且持续数月。投稿方式：去 [ruanyf/weekly](https://github.com/ruanyf/weekly/issues) 提一个 issue，一句话介绍 + 链接，每周四前投 | ✅ 已投 [#12719](https://github.com/ruanyf/weekly/issues/12719) |
| **HelloGitHub 月刊** | 同上，中文开源收录站：[hellogithub.com](https://hellogithub.com) 提交入口（需 GitHub 登录，无 API），项目上手门槛低（零构建）是加分项 | 手动 2 分钟 |
| **掘金** | 长文能上热榜，"踩坑实录"类技术文最适合这个项目；文章内嵌仓库链接，Star 细水长流 | ✅ 初稿已写好：[promotion/juejin-article.md](promotion/juejin-article.md)，粘贴即发 |

### 🥈 第二梯队：冲上限（英文盘，天花板最高但方差大）

| 渠道 | 说明 |
|---|---|
| **Show HN** | 一旦上首屏 = 单日 200-800 Star + 数万访客。**时间点：工作日早 8-10 点美东**（= 北京时间 21:00-23:00），标题严格按第 3 节，只发一次，发完 3 小时守评论。没上首屏也没损失 |
| **Product Hunt** | 需要 2-3 个朋友互投起步；素材要提前做好（GIF + 首评）。适合第二周再发，别和 HN 同周 |
| **Reddit** | r/SideProject 求反馈 + r/pdf 场景化发帖（版规严，先读 rules） |
| **Twitter/X** | thread 适合被转发收藏，发完 @ 一些做 privacy/self-hosted 内容的博主 |

### 🥉 第三梯队：拿用户量（终端用户盘，Star 少但使用量真）

| 渠道 | 说明 |
|---|---|
| **小红书** | 打工人浓度最高的平台，"隐私拉满的免费工具"是好选题；**别放外链**，引导"GitHub 搜 privatepdf" |
| **知乎** | 不发帖，去回答高流量问题（有哪些好用的PDF工具 / PDF怎么免费压缩），长尾流量极好 |
| **即刻/朋友圈** | 一句话版本 + 截图 |

### 🎯 别人很少告诉你、但杠杆最高的三个动作

1. **Awesome List PR**：给 [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) 和 [awesome-privacy](https://github.com/Lissy93/awesome-privacy) 提 PR 收录你的项目。被合并后，**每个月都有稳定 Star 进账**，这是开源项目长尾 Star 的第一来源。PR 文案很短（一行名称+链接+描述），照着列表格式写即可。✅ awesome-privacy 已提交 [#870](https://github.com/lissy93/awesome-privacy/pull/870)；awesome-selfhosted 审核要求严格（需演示动图与 license 证明），建议手动提交。
2. **AlternativeTo 收录**：去 [alternativeto.net](https://alternativeto.net) 把项目登记为 **Smallpdf / iLovePDF 的替代品**。那里的人就是搜"XX 工具要收费/要上传，有没有替代"来的，意图极准。
3. **GitHub Trending**：不是渠道，是结果——它只认"短期 Star 增速"。所以正确打法是：**把第一梯队的动作压缩在同 2-3 天内打完**（V2EX + 周刊投稿 + 掘金同期），冲一波增速，有机会上 Trending（Trending 会再带来一波）。分散发布 = 永远达不到临界速度。

---

## 二、涨 Star 和 Fork：仓库侧转化（发帖前先做完）

> 发帖带来的是"访客"，访客进仓库 5 秒内决定是否 Star。以下是转化率的关键，✅ = 已完成。

- [x] **README 首屏有真机截图**（没有截图的项目 Star 转化率显著更低）
- [x] About 一句话描述 + 10 个 topic（pdf/privacy/client-side/pwa/offline…）
- [x] MIT LICENSE、双语 README、对比表格（给访客一个"凭什么 Star"的 3 秒理由）
- [x] CONTRIBUTING.md：把"新增一个工具 ≈ 一个 JS 文件 + 跑一次生成器"写清楚，**让 Fork 显得有用且简单**
- [x] good first issue：见 [issues 列表](https://github.com/cchichi/privatepdf/issues)，Fork 的人需要明确的下手点
- [ ] **Social Preview 图**（只能网页操作，1 分钟）：仓库 → Settings → General → Social preview → 上传 `docs/screenshot-home.png`。这是分享到社交平台时的卡片图，必做
- [ ] 发帖后置顶一条自己的评论/置顶 issue："下一个功能你们选"（投票式互动同时贡献内容+互动率）

**文案里的 Star/Fork CTA 怎么写不讨嫌**（直接抄）：

> ❌ 别写：求 Star！（空洞、掉价）
> ✅ 要写：**"如果觉得有用，点个 Star 能让更多在意隐私的人看到它"**（给 Star 一个利他理由）
> ✅ 要写：**"加一个新工具大约 30 分钟：一个 JS 文件 + 跑一次生成器，欢迎 Fork 后提 PR，issue 区有标注 good first issue 的入门任务"**（给 Fork 一条具体路径）
> ✅ 要写：**"Star 破 500 我就做本地 OCR"**（数字目标 + 承诺，转化率最高的写法）

---

## 三、旗舰文案（升级版，复制即发）

### 3.1 V2EX · 分享创造（D1）

**标题：**
```
[开源] 私密PDF工具箱：10 个纯本地运行的 PDF 工具，文件永不上传
```

**正文：**
```
先说一个体验：用在线 PDF 工具处理合同的时候，把文件上传到对方服务器的那一刻，
你其实只能选择"相信"他们的隐私政策——而有些政策里明晃晃写着文件会保留若干天。

所以我做了一个相反的东西：私密PDF工具箱，10 个工具全部在浏览器本地运行。

它敢说"隐私安全"的原理不是加密传输、不是承诺删除，而是——
根本没有后端。没有上传接口，没有数据库，想泄露都没有东西可泄。

你可以亲自验证：打开 F12 → Network，随便处理一个文件，请求数为 0。

工具列表：
• 合并 / 拆分（每 N 页、自定义范围、提取选中页）
• 页面整理（缩略图拖拽排序、旋转、删除）
• 压缩（三档强度，扫描件效果最好）
• 水印（平铺/角度/透明度，中文完美支持）
• 页码（4 种位置 × 5 种格式）
• 图片转 PDF（JPG/PNG/WebP/HEIC，iPhone 照片直接拖）
• PDF 转图片（96/150/300 DPI，多页打包 ZIP）
• 提取文字（复制 / 下载 TXT）

技术上的几个点，给感兴趣的兄弟：
- 纯静态、零构建：HTML/JS 直接部署任意静态托管，所有依赖本地化（无 CDN）
- 写入用 pdf-lib，读取渲染用 PDF.js；标准字体文件也打包了
- 中文水印/页码走 Canvas 光栅化兜底（pdf-lib 内置字体只有拉丁字符集）
- PWA：Service Worker 全量缓存，装成桌面应用后断网可用
- Service Worker 策略：HTML 网络优先（发版即生效），资源 stale-while-revalidate

在线体验：https://cchichi.github.io/privatepdf/
GitHub：https://github.com/cchichi/privatepdf （MIT，欢迎 Fork 自部署/内网部署）

路线图：本地加密（qpdf-wasm）、本地 OCR（tesseract.js）、电子签名。
**Star 破 500 我就开工 OCR。**
新增一个工具大约 30 分钟：一个 JS 文件 + 跑一次生成器，issue 区有 good first
issue 标注的入门任务，欢迎来玩。

求反馈：你还会为哪些 PDF 功能付费 / 希望优先做哪个？
```

### 3.2 Show HN（D3，美东早 8-10 点 = 北京晚 21-23 点）

**标题（只发一次，不改）：**
```
Show HN: PrivatePDF – 10 PDF tools with no upload endpoint at all
```

**正文（text post）：**
```
There is no server to trust, no database to breach, and no privacy policy to
read — because PrivatePDF has no backend. It's 10 PDF tools (merge, split,
organize, compress, watermark, page numbers, images⇄PDF, extract text…) that
run entirely in your browser via pdf-lib and PDF.js.

I built it because I never liked uploading contracts and invoices to "free"
online tools. Here, you can verify the privacy claim yourself: open DevTools →
Network, process a file, and watch zero requests happen.

- Works offline once loaded (installable PWA)
- No file size or usage limits — bounded only by your device's memory
- CJK watermarks/page numbers via Canvas rasterization fallback
- Zero build step: plain HTML/CSS/JS, libraries vendored, MIT

Demo: https://cchichi.github.io/privatepdf/
Code: https://github.com/cchichi/privatepdf

Roadmap: client-side encryption (qpdf-wasm) and local OCR (tesseract.js).
Happy to answer implementation questions — the page-organizer thumbnails and
the SW caching strategy were the interesting parts.
```

### 3.3 掘金长文（D6，标题三选一）

1. 《我开源了一个"文件永不上传"的 PDF 工具箱，聊聊纯前端处理 PDF 的边界》
2. 《不用后端做 10 个 PDF 工具：pdf-lib + PDF.js 踩坑全记录》
3. 《把 pdf.js 渲染卡死的问题查了一下午，结果是窗口遮挡》←（悬念型，我们真踩过）

**大纲：**
1. 隐私即架构：为什么在线工具必然上传，而纯前端可以不传（附 F12 零请求截图）
2. 选型与边界：pdf-lib（写）vs PDF.js（读/渲染），哪些需求纯前端做不了（加密、OCR）→ wasm 路线
3. 踩坑实录（放代码，这部分最容易被收藏）：
   - pdf-lib 标准字体只有 WinAnsi → 中文水印的 Canvas 光栅化 + embedPng 混合方案（贴 `tools/scripts/watermark.js` 核心代码）
   - `const ASSET_BASE` 不挂 window 导致路径全错的低级坑
   - pdf.js 双实例导致 getDocument 静默挂起
   - **窗口遮挡时 rAF 冻结 → 渲染"卡死"**（排查过程本身就是好故事）
   - SW 缓存策略：HTML 网络优先 vs 资源 SWR
4. 工程化：无构建多页站怎么维护 → `tools/gen.mjs` 生成器思路
5. 结尾：仓库链接 + Star 破 500 做 OCR 的承诺

### 3.4 小红书（D2，hook 决定打开率）

**标题**：`把合同传给陌生网站前，先看这篇｜隐私PDF工具`

**正文：**
```
在网上处理过合同、标书、证件的姐妹注意了⚠️

大部分在线PDF工具的原理是：把你的文件【上传到他们的服务器】，处理完再给你下载。
有些隐私政策里还写着"文件将保留XX天"……

所以我去找/做了个反着来的工具：私密PDF工具箱 🔒

✅ 全部在浏览器本地处理，文件根本不上传
　（打开F12能看到：处理时网络请求为0，谁都能验证）
✅ 合并/拆分/压缩/水印/页码，10个功能全免费
✅ 无需注册，无次数限制，断网都能用
✅ iPhone的HEIC照片直接转PDF，亲测好用
✅ 可以安装成电脑App（PWA）

适合：经常处理合同标书的、报销要合并发票的、
证件照转PDF的、任何不想隐私文件上云的人

开源免费，GitHub 搜「privatepdf」就能找到
浏览器打开就能用，先码住！⭐

#PDF工具 #效率工具 #办公技巧 #开源项目 #职场干货
```

### 3.5 知乎回答（长期，去回答这些问题）

搜索并回答：「有哪些好用的PDF工具」「PDF怎么免费压缩」「免费合并PDF」「有什么好用的办公网站」。模板：

```
推荐一个我自己在用的：私密PDF工具箱（开源免费，无广告）。

它和主流在线工具（iLovePDF、Smallpdf）的本质区别只有一条：
后者要把你的文件上传到他们的服务器，而它全程在你的浏览器本地处理，
文件从头到尾不离开你的电脑。

这不是"声称"，是可以验证的：F12 → Network 面板，处理任意文件，请求数为 0。
对合同、发票、证件这类文件来说，这是完全不同的安全等级。

功能：合并、拆分、页面整理（缩略图拖拽）、旋转、压缩、水印（中文平铺）、
页码、图片转PDF（含 iPhone HEIC）、PDF转图片、提取文字。

另外：完全免费无限制；可安装成桌面应用断网使用；MIT 开源，
公司可以合法地内网部署。

地址：https://cchichi.github.io/privatepdf/
```

---

## 四、其他渠道文案（保留备用）

<details>
<summary><b>Product Hunt（第二周发，展开看文案）</b></summary>

**Name**: PrivatePDF — Free PDF tools that never upload your files
**Tagline**: `10 PDF tools. 0 uploads. Your files never leave your browser.`

**Description**:
```
PrivatePDF is a collection of 10 free, privacy-first PDF tools that run entirely
in your browser — merge, split, organize, compress, watermark, page numbers,
images⇄PDF and more. No uploads, no sign-up, no size limits, works offline as an
installable PWA. Fully open source (MIT), no backend, no tracking.
```

**Maker 首评**:
```
Hey PH! 👋 I got tired of "free" PDF tools that quietly upload your contracts
and IDs to their servers. So I built PrivatePDF: 10 tools that never see your
files leave your device.

Three things I'm proud of:
🔒 Verifiable privacy — open DevTools and watch zero requests happen
📴 A real PWA — install it, unplug the internet, it still works
🧩 Fully open source (MIT) — fork it, self-host it, audit it

What's missing for your workflow? Encryption and local OCR are next.
Demo: https://cchichi.github.io/privatepdf/ · GitHub: https://github.com/cchichi/privatepdf
```
</details>

<details>
<summary><b>Reddit r/SideProject（展开看文案）</b></summary>

**标题**：`I built an open-source alternative to upload-based PDF tools — files never leave your browser`

```
Like most people I use PDF tools a few times a week, and I always felt uneasy
uploading contracts/invoices to random sites (some even state in their privacy
policy that files are stored for X days).

So I built PrivatePDF — 10 PDF tools that run 100% in the browser (pdf-lib +
PDF.js, no backend at all): merge, split, a visual page organizer, rotate,
compress, watermark (CJK support), page numbers, extract text, images⇄PDF
(incl. iPhone HEIC).

- No upload, no account, no size limits
- Works offline once loaded (PWA, MIT licensed)
- Verifiable: open DevTools and watch zero requests

Live: https://cchichi.github.io/privatepdf/
Source: https://github.com/cchichi/privatepdf

Honest feedback welcome — especially what's missing vs. the tools you pay for.
```
</details>

<details>
<summary><b>Twitter/X thread（展开）</b></summary>

```
1/ I got tired of "free" PDF tools uploading my contracts to their servers.

So I built PrivatePDF: 10 PDF tools that run 100% in your browser.
No backend. No uploads. Open source, MIT. 🧵↓

https://cchichi.github.io/privatepdf/

2/ The trick: there IS no server. pdf-lib + PDF.js do everything locally.

No upload endpoint = nothing to leak, no privacy policy to "trust".
Verify it yourself: DevTools → Network → zero requests while processing.

3/ What's inside:

▪ Merge & split (every N pages / custom ranges)
▪ Visual page organizer (drag, rotate, delete)
▪ Compress (3 levels)
▪ Watermark — full CJK support
▪ Page numbers, extract text
▪ Images ⇄ PDF (incl. iPhone HEIC)

4/ It's a real PWA: install once, unplug the internet, everything still works.

No accounts. No limits. Bilingual (EN/中文).

5/ MIT on GitHub — fork it, self-host it for your team, or audit it line by line.

Repo: https://github.com/cchichi/privatepdf
Star 500 = I build local OCR next 🔥
```
</details>

<details>
<summary><b>即刻 / 朋友圈短文案（展开）</b></summary>

```
开源了一个小东西：私密PDF工具箱。

合并/拆分/压缩/水印等 10 个 PDF 工具，全部在浏览器本地运行，
文件永不上传，断网也能用，MIT 开源。

起因是每次把合同传给在线工具时都不太踏实——
现在可以 F12 亲自验证：处理时网络请求数为 0。

GitHub 搜「privatepdf」｜在线用：https://cchichi.github.io/privatepdf/
求个 Star ⭐ Star 破 500 我做本地 OCR
```
</details>

---

## 五、SEO 关键词矩阵（长期流量）

| 核心词 | 长尾变体 | 落地页 |
|---|---|---|
| 合并PDF | 多个pdf合并成一个 / pdf合并免费 | /merge/ |
| 拆分PDF | pdf怎么拆分成多个 / 提取pdf某一页 | /split/ |
| 压缩PDF | pdf压缩到1m以内 / pdf太大了怎么变小 | /compress/ |
| 图片转PDF | 手机照片转pdf / heic转pdf | /images-to-pdf/ |
| PDF转图片 | pdf转jpg / pdf转png高清 | /pdf-to-images/ |
| PDF水印 | pdf加水印怎么弄 | /watermark/ |
| PDF页码 | pdf怎么添加页码 | /page-numbers/ |
| 提取文字 | pdf文字复制 / pdf转txt | /extract-text/ |

写作模板：痛点场景（50字）→ 现有方案的问题（隐私/收费/限制）→ 免费方案（内链工具页）→ 步骤截图 → FAQ 3 条 → 内链 2-3 个其他工具。

---

## 六、变现路线

1. **广告（最快）**：流量起来后申请 [AdSense](https://adsense.google.com)，通过后改 `assets/js/config.js`：
   ```js
   adsEnabled: true, adsenseClient: "ca-pub-你的ID",
   ```
   全站预留广告位自动生效。参考 RPM：美区 $3-8，中文 ¥3-10。
2. **统计**：Cloudflare Web Analytics（免费、免 Cookie 弹窗）或 Plausible，填 `analyticsScriptUrl`。所有推广链接加 `?utm_source=渠道`，30 天后砍掉低 ROI 渠道。
3. **进阶**：批量处理付费解锁（¥29-69 一次性，Stripe/面包多）→ 律所/财务内网部署版（¥2000+/年）→ 成熟后可按月利润 ×30-40 倍出售。
