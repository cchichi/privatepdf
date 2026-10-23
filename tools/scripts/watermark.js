(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, totalPages = 0;
  const COLORS = { gray: "#94a3b8", red: "#ef4444", blue: "#3b82f6" };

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

  function segInit(id, attr, cb) {
    $(id).addEventListener("click", (e) => {
      const btn = e.target.closest("button[" + attr + "]");
      if (!btn) return;
      $(id).querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
      if (cb) cb(btn);
    });
  }
  segInit("#layoutSeg", "data-layout");
  segInit("#colorSeg", "data-color");
  $("#wmSize").addEventListener("input", (e) => { $("#sizeVal").textContent = e.target.value; });
  $("#wmAngle").addEventListener("input", (e) => { $("#angleVal").textContent = e.target.value; });
  $("#wmOpacity").addEventListener("input", (e) => { $("#opacityVal").textContent = e.target.value; });

  clearBtn.addEventListener("click", () => { file = null; renderFile(); });

  // Render text to a transparent PNG via canvas (supports CJK + emoji), returns { img, wPt, hPt }
  async function makeWatermark(doc, text, fs, colorHex) {
    const S = 4;
    const canvas = document.createElement("canvas");
    let ctx = canvas.getContext("2d");
    const font = `bold ${fs * S}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width + fs * S * 0.25);
    const h = Math.ceil(fs * S * 1.4);
    canvas.width = w; canvas.height = h;
    ctx = canvas.getContext("2d");
    ctx.font = font;
    ctx.fillStyle = colorHex;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2);
    const img = await doc.embedPng(canvas.toDataURL("image/png"));
    return { img, wPt: w / S, hPt: h / S };
  }

  // Draw image centered at (cx, cy) rotated by deg (pdf-lib rotates around bottom-left anchor)
  function drawCentered(page, img, cx, cy, w, h, deg, opacity) {
    const th = (deg * Math.PI) / 180;
    const cos = Math.cos(th), sin = Math.sin(th);
    const ax = cx - (w / 2) * cos + (h / 2) * sin;
    const ay = cy - (w / 2) * sin - (h / 2) * cos;
    page.drawImage(img, { x: ax, y: ay, width: w, height: h, rotate: PDFLib.degrees(deg), opacity });
  }

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const text = $("#wmText").value.trim();
    if (!text) { U.toast(U.t("wm.text"), "err"); $("#wmText").focus(); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      const src = await U.loadPdfLib(file);
      const fs = parseInt($("#wmSize").value, 10);
      const deg = parseInt($("#wmAngle").value, 10);
      const opacity = parseInt($("#wmOpacity").value, 10) / 100;
      const color = COLORS[$("#colorSeg .active").dataset.color];
      const layout = $("#layoutSeg .active").dataset.layout;
      const wm = await makeWatermark(src, text, fs, color);
      const pages = src.getPages();
      for (let i = 0; i < pages.length; i++) {
        p.show(Math.round((i / pages.length) * 100), U.t("files.pages", { n: i + 1 }));
        const page = pages[i];
        const pw = page.getWidth(), ph = page.getHeight();
        if (layout === "center") {
          drawCentered(page, wm.img, pw / 2, ph / 2, wm.wPt, wm.hPt, deg, opacity);
        } else {
          const stepX = Math.max(wm.wPt * 1.5, 40);
          const stepY = Math.max(wm.hPt * 2.1, 40);
          let row = 0;
          for (let cy = 0; cy <= ph + stepY; cy += stepY, row++) {
            const off = row % 2 ? stepX / 2 : 0;
            for (let cx = -stepX + off; cx <= pw + stepX; cx += stepX) {
              drawCentered(page, wm.img, cx, cy, wm.wPt, wm.hPt, deg, opacity);
            }
          }
        }
      }
      p.show(100, U.t("progress.done"));
      const bytes = await src.save();
      $("#resultMeta").textContent = U.t("files.pages", { n: pages.length }) + " · " + U.fmtSize(bytes.length);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("wm.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
