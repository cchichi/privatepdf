/* One-time static page generator for the 9 remaining tool pages.
   Usage: node tools/gen.mjs  (run from project root) */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const frag = (s) => readFileSync(join(ROOT, "tools", "fragments", s + ".html"), "utf8");
const script = (s) => readFileSync(join(ROOT, "tools", "scripts", s + ".js"), "utf8");

const ICONS = {
  merge: '<rect x="3" y="3" width="10" height="12" rx="2"/><rect x="11" y="9" width="10" height="12" rx="2"/><path d="M6.5 7h3"/>',
  split: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18" stroke-dasharray="2.5 2.5"/>',
  organize: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 11.5v6.5m0 0L15 15.5m2.5 2.5 2.5-2.5"/>',
  rotate: '<rect x="6.5" y="8.5" width="11" height="13" rx="2"/><path d="M9 5.5h5a4 4 0 0 1 4 4V16"/><path d="m15.5 4 3 2.5-3 2.5"/>',
  "images-to-pdf": '<rect x="3" y="3" width="12" height="12" rx="2"/><circle cx="7" cy="7" r="1.3"/><path d="m3.5 12 3.5-3.5 4 4"/><path d="M18 9h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-1"/>',
  "pdf-to-images": '<rect x="9" y="9" width="12" height="12" rx="2"/><circle cx="13" cy="13" r="1.3"/><path d="m9.5 18 3.5-3.5 4 4"/><path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1"/>',
  compress: '<path d="M5 3h9l5 5v13H5z"/><path d="M8 9.5 12 12l4-2.5"/><path d="M8 14.5 12 17l4-2.5"/>',
  watermark: '<path d="M5 3h9l5 5v13H5z"/><path d="M12 10.5c1.7 2.1 2.6 3.3 2.6 4.4a2.6 2.6 0 1 1-5.2 0c0-1.1.9-2.3 2.6-4.4z"/>',
  "page-numbers": '<path d="M5 3h9l5 5v13H5z"/><path d="M10 10.5 12 9.2V16"/><path d="M9.8 16h4.4"/>',
  "extract-text": '<path d="M5 3h9l5 5v13H5z"/><path d="M8.5 12h7M8.5 15.5h7M8.5 8.5h3"/>'
};

const TOOLS = [
  { slug: "split", key: "split", title: "拆分PDF - 免费在线PDF拆分工具｜按页数拆分、提取指定页面，文件不上传", desc: "免费在线拆分PDF：每N页拆一个文件、按自定义页码范围拆分、或提取选中的页面。100%本地处理，文件不上传服务器，无需注册。", vendors: ["pdf-lib", "pdfjs", "jszip"], runKey: "btn.run" },
  { slug: "organize", key: "organize", title: "整理PDF页面 - 在线重排、旋转、删除PDF页面｜本地处理不上传", desc: "可视化整理PDF页面：拖拽调整页面顺序、旋转页面、删除不要的页面。全部在浏览器本地完成，文件不上传。", vendors: ["pdf-lib", "pdfjs"], runKey: "organize.apply" },
  { slug: "rotate", key: "rotate", title: "旋转PDF - 免费在线旋转PDF页面｜纠正扫描件方向，文件不上传", desc: "免费在线旋转PDF页面：一键旋转全部页面，或只旋转奇数页、偶数页、指定范围。本地处理，文件不上传服务器。", vendors: ["pdf-lib"], runKey: "btn.run" },
  { slug: "images-to-pdf", key: "i2p", title: "图片转PDF - 免费在线JPG/PNG/HEIC转PDF｜支持iPhone照片，文件不上传", desc: "免费在线图片转PDF：把JPG、PNG、WebP、HEIC（iPhone照片）合成为一个PDF，支持排序与页面尺寸设置。本地处理不上传。", vendors: ["pdf-lib", "heic"], runKey: "btn.run" },
  { slug: "pdf-to-images", key: "p2i", title: "PDF转图片 - 免费在线PDF转JPG/PNG｜高清导出，文件不上传", desc: "免费在线PDF转图片：把PDF每一页导出为PNG或JPG，支持96/150/300 DPI，多页自动打包ZIP。本地渲染，文件不上传。", vendors: ["pdf-lib", "pdfjs", "jszip"], runKey: "btn.run", cancel: true },
  { slug: "compress", key: "compress", title: "压缩PDF - 免费在线压缩PDF体积｜扫描件效果最佳，文件不上传", desc: "免费在线压缩PDF：三档压缩强度，显著减小文件体积，适合邮件附件。本地处理，文件不上传服务器，无大小限制。", vendors: ["pdf-lib", "pdfjs"], runKey: "btn.run" },
  { slug: "watermark", key: "wm", title: "PDF加水印 - 免费在线添加文字水印｜支持平铺、角度、透明度，文件不上传", desc: "免费在线给PDF添加文字水印：自定义文字、位置、角度、透明度，支持全页平铺，中文完美支持。本地处理不上传。", vendors: ["pdf-lib"], runKey: "btn.run" },
  { slug: "page-numbers", key: "pn", title: "PDF添加页码 - 免费在线加页码工具｜多种位置与格式，文件不上传", desc: "免费在线给PDF添加页码：底部居中/右侧/左侧、顶部居中，多种页码格式，支持自定义起始页码。本地处理不上传。", vendors: ["pdf-lib"], runKey: "btn.run" },
  { slug: "extract-text", key: "et", title: "PDF提取文字 - 免费在线把PDF转成文字｜可复制可下载TXT，文件不上传", desc: "免费在线提取PDF文字：把PDF中的文字内容提取出来，在线预览、一键复制或下载为TXT文件。本地处理不上传。", vendors: ["pdf-lib", "pdfjs"], runKey: "btn.run", hideRun: true }
];

const VENDOR_TAGS = {
  "pdf-lib": '<script src="../assets/vendor/pdf-lib.min.js"><\/script>',
  pdfjs: '<script src="../assets/vendor/pdf.min.js"><\/script>',
  jszip: '<script src="../assets/vendor/jszip.min.js"><\/script>',
  heic: '<script src="../assets/vendor/heic2any.min.js"><\/script>'
};

function page(t) {
  const icon = ICONS[t.key];
  const h1 = t.key + ".h1", sub = t.key + ".sub";
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta property="og:title" content="${t.title.split("｜")[0]}">
<meta property="og:description" content="${t.desc}">
<link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
<link rel="manifest" href="../manifest.json">
<link rel="stylesheet" href="../assets/css/style.css">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebApplication","name":"${t.title.split(" - ")[0]}","url":"https://cchichi.github.io/privatepdf/${t.slug}/","applicationCategory":"UtilitiesApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"description":"${t.desc}"}
</script>
</head>
<body>
<header class="site-header">
  <div class="header-inner">
    <a class="logo" href="../">
      <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#4f46e5"/><path d="M16 7l7 2.5v5.2c0 4.6-3 8.2-7 9.8-4-1.6-7-5.2-7-9.8V9.5L16 7z" fill="#fff" opacity=".95"/><path d="M12.8 15.8l2.3 2.3 4.2-4.6" stroke="#4f46e5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span data-i18n="brand.name">私密PDF工具箱</span>
    </a>
    <div class="header-spacer"></div>
    <nav class="header-nav"><a href="../#tools" data-i18n="nav.all">全部工具</a></nav>
    <button class="icon-btn lang-btn" id="langBtn" data-i18n="lang.switch">English</button>
    <button class="icon-btn" id="themeBtn" aria-label="theme">🌙</button>
  </div>
</header>

<main class="container">
  <div class="tool-head">
    <span class="t-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></span>
    <div><h1 data-i18n="${h1}">${""}</h1><div class="t-sub" data-i18n="${sub}"></div></div>
  </div>

  <div class="privacy-strip">
    <span class="ps-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 13 4 4L19 7"/></svg><span data-i18n="priv.local">本地处理，不上传</span></span>
    <span class="ps-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 13 4 4L19 7"/></svg><span data-i18n="priv.free">完全免费，无限制</span></span>
    <span class="ps-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 13 4 4L19 7"/></svg><span data-i18n="priv.noReg">无需注册登录</span></span>
  </div>

  <div class="card card-pad mt-16">
    <div class="dropzone" id="dropzone">
      <div class="dz-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4m0 0 -4 4m4-4 4 4"/><path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"/></svg></div>
      <div class="dz-title" data-i18n="drop.title">拖拽文件到这里，或点击选择</div>
      <div class="dz-hint" data-i18n="${t.key}.desc"></div>
      <div class="dz-privacy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 13 4 4L19 7"/></svg><span data-i18n="drop.privacy">文件不会上传到任何服务器</span></div>
    </div>
${frag(t.slug)}
    <div class="action-bar">
      ${t.hideRun ? "" : `<button class="btn btn-primary btn-lg" id="runBtn" data-i18n="${t.runKey}">开始处理</button>`}
      ${t.cancel ? `<button class="btn btn-ghost hidden" id="cancelBtn" data-i18n="btn.cancel">取消</button>` : ""}
      <button class="btn btn-ghost hidden" id="clearBtn" data-i18n="btn.clear">清空</button>
    </div>
    <div class="progress-wrap">
      <div class="progress-track"><div class="progress-fill"></div></div>
      <div class="progress-label"></div>
    </div>
    <div class="result-box">
      <div class="result-inner">
        <span class="r-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12.5 2.7 2.7L16.5 9"/></svg></span>
        <div class="r-text"><b data-i18n="result.ready">处理完成</b><span id="resultMeta"></span></div>
        <button class="btn btn-primary" id="downloadBtn" data-i18n="btn.download">下载</button>
      </div>
    </div>
  </div>

  <div class="ad-slot" data-slot="tool-mid"></div>

  <section class="section">
    <h2 class="section-title" data-i18n="how.title">三步搞定</h2>
    <div class="steps mt-16">
      <div class="step"><h3 data-i18n="how.s1.t">选择文件</h3><p data-i18n="how.s1.d">把文件拖入页面或点击选择，支持批量。文件只在本机内存中处理。</p></div>
      <div class="step"><h3 data-i18n="how.s2.t">本地处理</h3><p data-i18n="how.s2.d">所有计算在你的浏览器里完成，全程不联网、不上传。</p></div>
      <div class="step"><h3 data-i18n="how.s3.t">保存结果</h3><p data-i18n="how.s3.d">处理完成后一键下载到本地，随时可用。</p></div>
    </div>
  </section>

  <section class="section">
    <h2 class="section-title" data-i18n="faq.title">常见问题</h2>
    <div class="faq-list mt-16">
      <details class="faq-item"><summary data-i18n="faq.upload.q">我的文件会被上传到服务器吗？</summary><div class="faq-a" data-i18n="faq.upload.a">不会。本站所有工具均基于浏览器本地技术实现，文件只在你自己的设备内存中处理，关闭页面即消失。</div></details>
      <details class="faq-item"><summary data-i18n="faq.limit.q">有文件大小或次数限制吗？</summary><div class="faq-a" data-i18n="faq.upload.a2">没有人为限制。处理能力取决于你设备的内存。完全免费。</div></details>
      <details class="faq-item"><summary data-i18n="faq.safety.q">处理敏感文件安全吗？</summary><div class="faq-a" data-i18n="faq.safety.a">安全。文件从不离开你的设备，不存在服务器泄露风险。</div></details>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a class="logo" href="../"><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#4f46e5"/><path d="M16 7l7 2.5v5.2c0 4.6-3 8.2-7 9.8-4-1.6-7-5.2-7-9.8V9.5L16 7z" fill="#fff" opacity=".95"/><path d="M12.8 15.8l2.3 2.3 4.2-4.6" stroke="#4f46e5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span data-i18n="brand.name">私密PDF工具箱</span></a>
      <p data-i18n="footer.about">100% 本地处理的免费 PDF 工具。文件不上传服务器，断网也能用。</p>
    </div>
    <div class="footer-cols">
      <div class="footer-col"><h4 data-i18n="footer.tools">常用工具</h4><a href="../merge/">合并 PDF</a><a href="../split/">拆分 PDF</a><a href="../compress/">压缩 PDF</a><a href="../images-to-pdf/">图片转 PDF</a><a href="../pdf-to-images/">PDF 转图片</a></div>
      <div class="footer-col"><h4>&nbsp;</h4><a href="../organize/">整理页面</a><a href="../rotate/">旋转 PDF</a><a href="../watermark/">添加水印</a><a href="../page-numbers/">添加页码</a><a href="../extract-text/">提取文字</a></div>
    </div>
  </div>
  <div class="footer-bottom" data-i18n="footer.rights">© 2026 私密PDF工具箱 · 在浏览器本地处理，全程无需联网</div>
</footer>

<script>window.ASSET_BASE = "../";</script>
<script src="../assets/js/config.js"></script>
<script src="../assets/js/i18n.js"></script>
<script src="../assets/js/common.js"></script>
${t.vendors.map((v) => VENDOR_TAGS[v]).join("\n")}
<script>
${script(t.slug)}
</script>
</body>
</html>
`;
}

for (const t of TOOLS) {
  writeFileSync(join(ROOT, t.slug, "index.html"), page(t));
  console.log("built", t.slug);
}
