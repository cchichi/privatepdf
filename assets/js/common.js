/* PrivatePDF common runtime: i18n apply, theme, toast, dropzone, pdf helpers, download/zip, progress, ads. */
(function () {
  "use strict";

  var ASSET_BASE = window.ASSET_BASE || "./";

  /* ---------------- i18n ---------------- */
  var lang = localStorage.getItem("ppdf.lang") ||
    ((navigator.language || "zh").toLowerCase().indexOf("zh") === 0 ? "zh" : "en");

  function t(key, vars) {
    var s = (window.I18N[lang] && window.I18N[lang][key]) ||
            (window.I18N.zh && window.I18N.zh[key]) || key;
    if (vars) Object.keys(vars).forEach(function (k) {
      s = s.split("{" + k + "}").join(vars[k]);
    });
    return s;
  }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
    });
  }

  window.PPDF = { t: t, lang: function () { return lang; }, ASSET_BASE: ASSET_BASE };

  /* ---------------- theme ---------------- */
  function initTheme() {
    var saved = localStorage.getItem("ppdf.theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    }
  }
  function toggleTheme() {
    var dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("ppdf.theme", dark ? "dark" : "light");
  }

  /* ---------------- toast ---------------- */
  function toast(msg, type) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    var el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity .3s";
      setTimeout(function () { el.remove(); }, 320);
    }, type === "err" ? 4200 : 2600);
  }

  /* ---------------- misc helpers ---------------- */
  function fmtSize(bytes) {
    if (bytes == null) return "—";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  }

  function download(blobOrBytes, filename) {
    var blob = blobOrBytes instanceof Blob ? blobOrBytes : new Blob([blobOrBytes], { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function zipFiles(entries, zipName, onProgress) {
    // entries: [{name, blob|bytes}]
    var zip = new JSZip();
    entries.forEach(function (e) { zip.file(e.name, e.blob || e.bytes); });
    return zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } },
      function (meta) { if (onProgress) onProgress(meta.percent); })
      .then(function (blob) { download(blob, zipName); });
  }

  /* ---------------- progress ---------------- */
  function progress() {
    var wrap = document.querySelector(".progress-wrap");
    var fill = document.querySelector(".progress-fill");
    var label = document.querySelector(".progress-label");
    return {
      show: function (pct, text) {
        if (wrap) wrap.classList.add("show");
        if (fill) fill.style.width = (pct == null ? 0 : pct) + "%";
        if (label) label.textContent = text || "";
      },
      hide: function () { if (wrap) wrap.classList.remove("show"); }
    };
  }

  /* ---------------- dropzone ---------------- */
  function makeDropzone(zone, opts) {
    // opts: {accept, multiple, onFiles(files)}
    var input = document.createElement("input");
    input.type = "file";
    input.style.display = "none";
    if (opts.accept) input.setAttribute("accept", opts.accept);
    input.multiple = !!opts.multiple;
    document.body.appendChild(input);

    zone.addEventListener("click", function (e) {
      if (e.target.closest("a,button")) return;
      input.click();
    });
    input.addEventListener("change", function () {
      if (input.files.length) opts.onFiles(Array.prototype.slice.call(input.files));
      input.value = "";
    });
    ["dragenter", "dragover"].forEach(function (ev) {
      zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add("dragover"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.remove("dragover"); });
    });
    zone.addEventListener("drop", function (e) {
      var files = Array.prototype.slice.call(e.dataTransfer.files);
      if (files.length) opts.onFiles(files);
    });
    return input;
  }

  /* ---------------- pdf helpers ---------------- */
  function loadPdfLib(file) {
    return file.arrayBuffer().then(function (buf) {
      return PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
    });
  }

  function loadPdfJsDoc(file) {
    var worker = ASSET_BASE + "assets/vendor/pdf.worker.min.js";
    var ready;
    if (window.pdfjsLib) {
      ready = Promise.resolve();
    } else {
      ready = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.src = ASSET_BASE + "assets/vendor/pdf.min.js";
        s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return ready.then(function () {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = worker;
      return file.arrayBuffer();
    }).then(function (buf) {
      return window.pdfjsLib.getDocument({
        data: buf,
        standardFontDataUrl: ASSET_BASE + "assets/vendor/standard_fonts/"
      }).promise;
    });
  }

  // Render a pdf.js page to a canvas sized to `scale`
  function renderPageToCanvas(pdfPage, scale) {
    var viewport = pdfPage.getViewport({ scale: scale });
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return pdfPage.render({ canvasContext: ctx, viewport: viewport }).promise.then(function () { return canvas; });
  }

  function isEncryptedErr(err) {
    return err && (String(err.message || err).indexOf("encrypted") >= 0 ||
      String(err.name) === "PasswordException" || String(err.message || err).indexOf("password") >= 0);
  }

  function parsePageRanges(spec, total) {
    // "1-3, 5, 8-10" -> [1,2,3,5,8,9,10]  (1-based, deduped, sorted)
    var out = [];
    spec.split(/[,，;；]/).forEach(function (part) {
      part = part.trim();
      if (!part) return;
      var m = part.match(/^(\d+)\s*[-–~]\s*(\d+)$/);
      if (m) {
        var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
        if (a > b) { var tmp = a; a = b; b = tmp; }
        for (var i = a; i <= b; i++) out.push(i);
      } else if (/^\d+$/.test(part)) {
        out.push(parseInt(part, 10));
      }
    });
    return out.filter(function (p, idx) { return p >= 1 && p <= total && out.indexOf(p) === idx; });
  }

  /* ---------------- shared UI chrome ---------------- */
  function initChrome() {
    applyI18n();

    var themeBtn = document.getElementById("themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    var langBtn = document.getElementById("langBtn");
    if (langBtn) {
      if (langBtn.tagName === "BUTTON" || langBtn.tagName === "A") {
        langBtn.addEventListener("click", function (e) {
          e.preventDefault();
          lang = lang === "zh" ? "en" : "zh";
          localStorage.setItem("ppdf.lang", lang);
          applyI18n();
          document.dispatchEvent(new CustomEvent("ppdf:langchange"));
        });
      }
    }

    // ads
    if (window.SITE && SITE.adsEnabled && SITE.adsenseClient) {
      document.documentElement.classList.add("ads-on");
      var head = document.head;
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + SITE.adsenseClient;
      s.crossOrigin = "anonymous";
      head.appendChild(s);
      document.querySelectorAll(".ad-slot").forEach(function (slot) {
        var ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.style.display = "block";
        ins.setAttribute("data-ad-client", SITE.adsenseClient);
        ins.setAttribute("data-ad-slot", slot.getAttribute("data-slot") || "auto");
        ins.setAttribute("data-ad-format", "auto");
        ins.setAttribute("data-full-width-responsive", "true");
        slot.appendChild(ins);
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* noop */ }
      });
    }

    // analytics
    if (window.SITE && SITE.analyticsScriptUrl) {
      var a = document.createElement("script");
      a.defer = true; a.src = SITE.analyticsScriptUrl;
      document.head.appendChild(a);
    }
  }

  // register service worker
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(ASSET_BASE + "sw.js").catch(function () { /* noop */ });
    });
  }

  document.addEventListener("DOMContentLoaded", initChrome);

  /* exports */
  window.PPDF.util = {
    t: t, applyI18n: applyI18n, toast: toast, fmtSize: fmtSize,
    download: download, zipFiles: zipFiles, progress: progress,
    makeDropzone: makeDropzone, loadPdfLib: loadPdfLib, loadPdfJsDoc: loadPdfJsDoc,
    renderPageToCanvas: renderPageToCanvas, parsePageRanges: parsePageRanges,
    isEncryptedErr: isEncryptedErr
  };
})();
