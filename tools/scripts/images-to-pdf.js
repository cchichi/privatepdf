(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let items = []; // {file, dataUrl, isHeic}

  const listEl = $("#fileList");
  const runBtn = $("#runBtn"), clearBtn = $("#clearBtn");

  U.makeDropzone($("#dropzone"), { accept: "image/*,.heic,.heif", multiple: true, onFiles: add });

  const isHeic = (f) => /\.hei[cf]$/i.test(f.name) || /hei[cf]/i.test(f.type);

  async function add(fs) {
    let added = 0;
    for (const f of fs) {
      if (!/^image\//.test(f.type) && !isHeic(f)) { U.toast(U.t("err.type", { name: f.name }), "err"); continue; }
      const it = { file: f, isHeic: isHeic(f), dataUrl: null };
      if (!it.isHeic) {
        it.dataUrl = await new Promise((res) => {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement("canvas");
            const scale = Math.min(1, 120 / Math.max(img.width, img.height));
            c.width = Math.max(1, Math.round(img.width * scale));
            c.height = Math.max(1, Math.round(img.height * scale));
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            res(c.toDataURL("image/jpeg", 0.7));
          };
          img.onerror = () => res(null);
          img.src = URL.createObjectURL(f);
        });
      }
      items.push(it);
      added++;
    }
    if (added) render();
  }

  function render() {
    listEl.innerHTML = "";
    clearBtn.classList.toggle("hidden", items.length === 0);
    items.forEach((it, idx) => {
      const el = document.createElement("div");
      el.className = "file-item"; el.draggable = true;
      el.innerHTML = `
        <span class="fi-drag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01"/></svg></span>
        <span class="fi-thumb">${it.dataUrl ? `<img src="${it.dataUrl}" alt="">` : "🖼"}</span>
        <div class="fi-meta"><div class="fi-name">${escapeHtml(it.file.name)}</div><div class="fi-sub">${U.fmtSize(it.file.size)}</div></div>
        <div class="fi-actions"><button class="mini-btn danger">✕</button></div>`;
      el.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", idx); el.classList.add("dragging"); });
      el.addEventListener("dragend", () => el.classList.remove("dragging"));
      el.addEventListener("dragover", (e) => e.preventDefault());
      el.addEventListener("drop", (e) => {
        e.preventDefault();
        const from = parseInt(e.dataTransfer.getData("text/plain"), 10);
        if (isNaN(from) || from === idx) return;
        const [m] = items.splice(from, 1);
        items.splice(idx, 0, m);
        render();
      });
      el.querySelector(".mini-btn").onclick = () => { items.splice(idx, 1); render(); };
      listEl.appendChild(el);
    });
  }

  $("#sizeSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-size]"); if (!btn) return;
    $("#sizeSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });
  $("#marginSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-margin]"); if (!btn) return;
    $("#marginSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });

  clearBtn.addEventListener("click", () => { items = []; render(); });

  async function encodeToJpeg(f) {
    let blob = f;
    if (isHeic(f)) blob = await heic2any({ blob: f, toType: "image/jpeg", quality: 0.92 });
    const bmp = await createImageBitmap(blob);
    const c = document.createElement("canvas");
    c.width = bmp.width; c.height = bmp.height;
    c.getContext("2d").drawImage(bmp, 0, 0);
    if (bmp.close) bmp.close();
    return await new Promise((res) => c.toBlob(async (b) => res(new Uint8Array(await b.arrayBuffer())), "image/jpeg", 0.92));
  }

  runBtn.addEventListener("click", async () => {
    if (!items.length) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      const out = await PDFLib.PDFDocument.create();
      const size = $("#sizeSeg .active").dataset.size;
      const margin = parseInt($("#marginSeg .active").dataset.margin, 10) || 0;
      const dims = { a4: [595.28, 841.89], a4l: [841.89, 595.28], letter: [612, 792] };
      for (let i = 0; i < items.length; i++) {
        p.show(Math.round(((i + 0.5) / items.length) * 100), U.t("i2p.converting", { n: i + 1, total: items.length }));
        const f = items[i].file;
        let img, w, h;
        if (!items[i].isHeic && f.type === "image/png") {
          img = await out.embedPng(await f.arrayBuffer());
        } else if (!items[i].isHeic && f.type === "image/jpeg") {
          img = await out.embedJpg(await f.arrayBuffer());
        } else {
          img = await out.embedJpg(await encodeToJpeg(f));
        }
        w = img.width; h = img.height;
        if (size === "fit") {
          const wPt = w * 0.75, hPt = h * 0.75;
          const page = out.addPage([wPt, hPt]);
          page.drawImage(img, { x: 0, y: 0, width: wPt, height: hPt });
        } else {
          const pw = dims[size][0], ph = dims[size][1];
          const page = out.addPage([pw, ph]);
          const scale = Math.min((pw - 2 * margin) / w, (ph - 2 * margin) / h);
          const dw = w * scale, dh = h * scale;
          page.drawImage(img, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
        }
      }
      p.show(100, U.t("progress.done"));
      const bytes = await out.save();
      $("#resultMeta").textContent = U.t("files.count", { n: items.length }) + " · " + U.fmtSize(bytes.length);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("i2p.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: (items[0] && items[0].file.name) || "" }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
