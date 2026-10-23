# 我开源了一个"文件永不上传"的 PDF 工具箱，聊聊纯前端处理 PDF 的边界与踩坑

> 本文是 [私密PDF工具箱（PrivatePDF）](https://github.com/cchichi/privatepdf) 的技术复盘。它是一个 MIT 开源的纯前端项目：10 个 PDF 工具（合并、拆分、页面整理、旋转、压缩、水印、页码、图片互转、提取文字），全部在浏览器本地运行，没有后端、没有上传接口。在线体验：https://cchichi.github.io/privatepdf/

## 一、为什么"隐私即架构"，而不是"隐私即承诺"

主流在线 PDF 工具（iLovePDF、Smallpdf 们）的产品形态决定了它们**必然**要上传你的文件：处理逻辑跑在服务端，浏览器只是个遥控器。合同、发票、证件这类文件在别人服务器上过一遍，即使对方没有恶意，"文件保留 X 天"的隐私条款也足够让人不安。

纯前端的思路是把这个前提干掉：**没有服务器，就没有可以泄露的地方**。这不是一个"我们承诺不存储"式的承诺，而是架构层面的事实——你打开 F12 → Network 面板，处理任意文件，网络请求数是 0。用户可以自己验证，这比任何隐私政策都有说服力。

当然代价也真实存在：处理能力受限于设备内存、所有逻辑要在浏览器里实现、有些需求（加密、OCR）需要引 WASM。下面聊聊这条路上选了什么、放弃了什么、踩了什么坑。

## 二、选型：pdf-lib 管"写"，PDF.js 管"读"

| 需求 | 选择 | 原因 |
|---|---|---|
| 合并/拆分/旋转/水印/页码 | [pdf-lib](https://github.com/Hopding/pdf-lib) | 纯 JS、无 wasm 依赖、API 干净，改页面结构和写内容是强项 |
| 渲染缩略图、导出图片、提取文字 | [PDF.js](https://github.com/mozilla/pdf.js) | 火狐的渲染引擎，画布渲染 + `getTextContent` 开箱即用 |
| 打包 ZIP | JSZip | 纯 JS，够用 |
| iPhone HEIC 解码 | heic2any | 浏览器原生不认 HEIC，它在前端转成 JPEG/PNG |
| 压缩 | PDF.js 光栅化 + pdf-lib 重组 | 见下文说明 |

一个关键认知：**这两个库的分工是互补而不是替代**。pdf-lib 几乎不能"读"（渲染不了页面），PDF.js 几乎不能"写"（不能保存修改）。所以"整理页面"这种功能是两者接力：PDF.js 渲染缩略图给用户看，pdf-lib 按用户的操作重排页面并输出。

压缩是唯一一个"看起来简单、实现起来要绕"的：把每页用 PDF.js 按目标 DPI 光栅化成 JPEG，再用 pdf-lib 重建文档。这个方法对扫描件、图片型 PDF 效果拔群（300DPI 降到 110DPI，体积常常缩到 1/5），但对纯文字 PDF 反而可能变大——所以我们诚实把前后体积展示出来，并在界面上写明适用场景。装作万能压缩器只会收获差评。

## 三、踩坑实录（这部分是干货）

### 坑 1：`const` 声明的全局变量，不挂 window

工具页里定义了 `const ASSET_BASE = "../"`（页面在子目录下，资源路径要回上一级），然后公共运行时里写：

```js
var ASSET_BASE = window.ASSET_BASE || "./";
```

结果所有工具页的 `ASSET_BASE` 都回退到了 `"./"`——PDF.js 的 worker 路径、Service Worker 注册路径全部指向了 `/merge/assets/...` 这种不存在的地址。

原因是个 JS 基础知识漏洞：**顶层 `const` 声明创建的是"全局词法绑定"，不会挂到 `window` 对象上**（`var` 和 `window.foo = ...` 才会）。改成 `window.ASSET_BASE = "../"` 才生效。

教训：跨脚本共享配置，要么显式挂 window，要么统一用 `<script>` 先于库加载——别赌词法作用域的"恰好可见"。

### 坑 2：pdf.js 被加载两次，`getDocument` 静默挂起

最初 `loadPdfJsDoc` 的判断条件写成了：

```js
var ready = window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions.workerSrc
  ? Promise.resolve()            // 已经初始化过
  : <重新注入一段 pdf.min.js>;    // 没初始化过
```

看起来很合理：没配置 worker 就重新加载。但工具页其实已经用 `<script>` 标签加载过 pdf.js 了，只是 `workerSrc` 还没赋值——于是又注入了第二份 pdf.min.js，第二个实例覆盖了第一个，后续渲染管线直接静默挂起（没有报错、没有拒绝，Promise 永远不 resolve）。

修复方式是分清"库存在"和"配置完成"两件事：

```js
var ready = window.pdfjsLib
  ? Promise.resolve()
  : new Promise(function (resolve, reject) { /* 注入 script */ });
return ready.then(function () {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = worker;  // 每次都设置
  return file.arrayBuffer();
}).then(function (buf) {
  return window.pdfjsLib.getDocument({ data: buf }).promise;
});
```

教训：**"已加载"和"已初始化"是两个状态，别用一个布尔条件把它们捏在一起**。另外 pdf.js 挂起时不报错，排查只能靠二分法一步步 `Promise.race` 加超时定位。

### 坑 3：用户电脑"卡死"渲染？其实是窗口被遮挡

测试时发现一个诡异现象：渲染缩略图的 Promise 有时 8 秒都不返回，有时 17 毫秒就完成。用 `Promise.race` 给每一步加计时器做二分（`getDocument` 112ms、`getPage` 17ms、`getOperatorList` 14ms，全正常），最后发现卡的是 `page.render()`——而且耗时永远是 1 秒的整数倍附近。

翻 PDF.js 源码找到了答案，渲染任务内部是分片调度的：

```js
_scheduleNext() {
  this._useRequestAnimationFrame
    ? window.requestAnimationFrame(() => { this._nextBound()... })
    : Promise.resolve().then(this._nextBound)...
}
```

**窗口被遮挡或最小化时，`requestAnimationFrame` 会被 Chromium 完全冻结**（不是节流，是不触发）。渲染每个分片都等一个永远不会响的 rAF，直到窗口重新可见。

这不是 bug，是浏览器对所有前台渲染的标准行为——真实用户盯着屏幕时 rAF 以 60fps 运行，毫秒级完成。但它教会了我两件事：
1. 排查"性能问题"前先确认测试环境的窗口是否可见；
2. 如果真的需要后台渲染（比如生成预览图），可以走 OffscreenCanvas + Worker 路线，或者接受"后台暂停、回来继续"的标准语义。

### 坑 4：Service Worker 的缓存策略，"隐私站"反而更容易翻车

作为 PWA，Service Worker 缓存策略一开始用了最简单的"全部缓存优先"。上线改一版代码，用户看到的还是旧页面——HTML 被缓存住了，而且没有失效机制。

最终的策略是分资源的：

```js
// HTML：网络优先（发版立即生效），断网回退缓存
if (isHtml) {
  e.respondWith(
    fetch(e.request).then((res) => {
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
  return;
}
// 静态资源：stale-while-revalidate（缓存秒回，后台更新）
```

另一个坑：`caches.match()` 默认匹配时会看 URL 的查询参数，配置 `{ ignoreSearch: true }` 才不会被 `?utm_source=xxx` 这类参数击穿缓存。

## 四、无构建多页站怎么维护？写个 20 行的生成器

每个工具一个独立 URL（`/merge/`、`/split/`……）是为了 SEO——每个工具页都是一个独立落地页，有独立的 title、description、JSON-LD。但 10 个页面手写一遍 header/footer/FAQ 太痛苦，改一处要改十处。

方案是 `tools/gen.mjs`：页面骨架（header、dropzone、进度条、FAQ、footer）是模板，每个工具只写两个文件——**选项区 HTML 片段**和**业务逻辑 JS**，跑一次 `node tools/gen.mjs` 生成 9 个工具页。这样"加一个新工具"的成本被压到 30 分钟以内，也是我们敢在 CONTRIBUTING 里欢迎任何人提新工具 PR 的底气。

唯一的代价：`index.html` 和 `merge/index.html` 是手写的，改公共结构时要手动同步——这是已知 trade-off，写进了 README。

## 五、写在最后

纯前端做工具，边界很清晰：

- **能做**：一切"读取 → 变换 → 输出"的文档操作，性能上限是用户设备；
- **勉强能做**：需要重计算的功能（OCR、加密），靠 WASM（tesseract.js、qpdf-wasm），代价是几 MB 的加载体积——懒加载可以解决；
- **做不了**：需要服务端状态的功能（云同步、协作编辑）——那就不做，这本来就是产品的边界。

对个人开发者来说，这类项目还有一个隐性好处：**零服务器成本**（静态托管免费），不用担心被流量打爆，也不存在"跑路"问题。

项目地址：https://github.com/cchichi/privatepdf （MIT，欢迎 Star / Fork / 提 PR）
在线使用：https://cchichi.github.io/privatepdf/

路线图上有本地 OCR、PDF 加解密、电子签名，issue 区有标注 good first issue 的入门任务——如果你也想练手纯前端文档处理，欢迎来玩。
