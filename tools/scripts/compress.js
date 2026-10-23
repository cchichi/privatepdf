(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, totalPages = 0;
  const LEVELS = { strong: { dpi: 72, q: 0.45 }, balanced: { dpi: 110, q: 0.62 }, light: { dpi: 144, q: 0.78 } };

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

  $("#levelSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-level]"); if (!btn) return;
    $("#levelSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    $("#levelHint").textContent = U.t("compress.l." + btn.dataset.level + ".d");
  });

  clearBtn.addEventListener("click", () => { file = null; renderFile(); });

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      const doc = await U.loadPdfJsDoc(file);
      const out = await PDFLib.PDFDocument.create();
      const { dpi, q } = LEVELS[$("#levelSeg .active").dataset.level];
      const scale = dpi / 72;
      for (let i = 1; i <= doc.numPages; i++) {
        p.show(Math.round((i / doc.numPages) * 100), U.t("compress.progress", { n: i, total: doc.numPages }));
        const page = await doc.getPage(i);
        const vp1 = page.getViewport({ scale: 1 });
        const canvas = await U.renderPageToCanvas(page, scale);
        const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", q));
        const img = await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
        const np = out.addPage([vp1.width, vp1.height]);
        np.drawImage(img, { x: 0, y: 0, width: vp1.width, height: vp1.height });
      }
      p.show(100, U.t("progress.done"));
      const bytes = await out.save();
      const orig = file.size, now = bytes.length;
      const pct = Math.round((1 - now / orig) * 100);
      let meta = U.t("result.size", { size: U.fmtSize(now), orig: U.fmtSize(orig) });
      if (pct > 0) meta += " · -" + pct + "%";
      $("#resultMeta").textContent = meta;
      document.querySelector(".result-box").classList.add("show");
      if (now >= orig) U.toast(U.t("compress.bigger"));
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("compress.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
