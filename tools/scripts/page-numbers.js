(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, totalPages = 0;

  const listEl = $("#fileList");
  const runBtn = $("#runBtn"), clearBtn = $("#clearBtn");

  U.makeDropzone($("#dropzone"), { accept: "application/pdf,.pdf", multiple: false, onFiles: (fs) => setFile(fs[0]) });

  async function setFile(f) {
    if (!f) return;
    if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") { U.toast(U.t("err.type", { name: f.name }), "err"); return; }
    try {
      const doc = await U.loadPdfLib(f);
      totalPages = doc.getPageCount();
      file = f;
      renderFile();
    } catch (err) { U.toast(U.t("err.corrupt", { name: f.name }), "err"); }
  }

  function renderFile() {
    listEl.innerHTML = "";
    clearBtn.classList.toggle("hidden", !file);
    if (!file) return;
    const el = document.createElement("div");
    el.className = "file-item";
    el.innerHTML = `<span class="fi-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h9l5 5v13H5z"/><path d="M8.5 12h7M8.5 15.5h7"/></svg></span>
      <div class="fi-meta"><div class="fi-name">${escapeHtml(file.name)}</div><div class="fi-sub">${U.fmtSize(file.size)} · ${U.t("files.pages", { n: totalPages })}</div></div>
      <div class="fi-actions"><button class="mini-btn danger">✕</button></div>`;
    el.querySelector(".mini-btn").onclick = () => { file = null; renderFile(); };
    listEl.appendChild(el);
  }

  $("#posSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-pos]"); if (!btn) return;
    $("#posSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });
  $("#fmtSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-fmt]"); if (!btn) return;
    $("#fmtSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });

  clearBtn.addEventListener("click", () => { file = null; renderFile(); });

  function fmtLabel(fmt, n, last) {
    switch (fmt) {
      case "plain": return String(n);
      case "dash": return `- ${n} -`;
      case "page": return `第 ${n} 页`;
      case "pageOf": return `第 ${n} 页 / 共 ${last} 页`;
      case "pageXofY": return `Page ${n} of ${last}`;
    }
    return String(n);
  }

  // CJK labels can't use the built-in Helvetica — rasterize via canvas instead.
  async function textToImage(doc, text) {
    const S = 4, fs = 10;
    const canvas = document.createElement("canvas");
    let ctx = canvas.getContext("2d");
    const font = `${fs * S}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width) + 4;
    const h = Math.ceil(fs * S * 1.35);
    canvas.width = w; canvas.height = h;
    ctx = canvas.getContext("2d");
    ctx.font = font;
    ctx.fillStyle = "#6b7280";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 2, h / 2);
    const img = await doc.embedPng(canvas.toDataURL("image/png"));
    return { img, wPt: w / S, hPt: h / S };
  }

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      const src = await U.loadPdfLib(file);
      const font = await src.embedFont(PDFLib.StandardFonts.Helvetica);
      const pos = $("#posSeg .active").dataset.pos;
      const fmt = $("#fmtSeg .active").dataset.fmt;
      const start = parseInt($("#startNum").value, 10) || 0;
      const last = start + src.getPageCount() - 1;
      const pages = src.getPages();
      const fs = 10;
      const color = PDFLib.rgb(0.42, 0.45, 0.52);
      for (let i = 0; i < pages.length; i++) {
        p.show(Math.round((i / pages.length) * 100), U.t("files.pages", { n: i + 1 }));
        const page = pages[i];
        const pw = page.getWidth(), ph = page.getHeight();
        const label = fmtLabel(fmt, start + i, last);
        const isAscii = /^[\x00-\x7F]*$/.test(label);
        if (isAscii) {
          const w = font.widthOfTextAtSize(label, fs);
          const x = pos === "br" ? pw - w - 28 : pos === "bl" ? 28 : (pw - w) / 2;
          const y = pos === "tc" ? ph - fs - 18 : 20;
          page.drawText(label, { x, y, size: fs, font, color });
        } else {
          const { img, wPt, hPt } = await textToImage(src, label);
          const x = pos === "br" ? pw - wPt - 28 : pos === "bl" ? 28 : (pw - wPt) / 2;
          const y = pos === "tc" ? ph - hPt - 14 : 16;
          page.drawImage(img, { x, y, width: wPt, height: hPt });
        }
      }
      p.show(100, U.t("progress.done"));
      const bytes = await src.save();
      $("#resultMeta").textContent = U.t("files.pages", { n: pages.length }) + " · " + U.fmtSize(bytes.length);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("pn.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
