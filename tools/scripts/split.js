(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, pdfDoc = null, thumbsDone = false, totalPages = 0;
  let selected = new Set();

  const listEl = $("#fileList"), gridEl = $("#pageGrid");
  const runBtn = $("#runBtn"), clearBtn = $("#clearBtn");

  U.makeDropzone($("#dropzone"), { accept: "application/pdf,.pdf", multiple: false, onFiles: (fs) => setFile(fs[0]) });

  async function setFile(f) {
    if (!f) return;
    if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") { U.toast(U.t("err.type", { name: f.name }), "err"); return; }
    try {
      const doc = await U.loadPdfLib(f);
      totalPages = doc.getPageCount();
      file = f; pdfDoc = null; thumbsDone = false; selected = new Set();
      gridEl.classList.add("hidden"); gridEl.innerHTML = "";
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
    el.querySelector(".mini-btn").onclick = () => { file = null; pdfDoc = null; thumbsDone = false; gridEl.classList.add("hidden"); gridEl.innerHTML = ""; renderFile(); };
    listEl.appendChild(el);
  }

  $("#modeSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-mode]"); if (!btn) return;
    $("#modeSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    $("#everyGroup").classList.toggle("hidden", btn.dataset.mode !== "every");
    $("#rangesGroup").classList.toggle("hidden", btn.dataset.mode !== "ranges");
    $("#selectGroup").classList.toggle("hidden", btn.dataset.mode !== "select");
    if (btn.dataset.mode === "select") ensureThumbs();
    else gridEl.classList.add("hidden");
  });

  async function ensureThumbs() {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    gridEl.classList.remove("hidden");
    if (thumbsDone) return;
    const p = U.progress();
    try { pdfDoc = await U.loadPdfJsDoc(file); }
    catch (err) { U.toast(U.t("err.corrupt", { name: file.name }), "err"); p.hide(); return; }
    gridEl.innerHTML = "";
    const scale = 0.32;
    for (let i = 1; i <= totalPages; i++) {
      p.show(Math.round((i / totalPages) * 100), U.t("organize.rendering", { n: i, total: totalPages }));
      const page = await pdfDoc.getPage(i);
      const canvas = await U.renderPageToCanvas(page, scale);
      const num = i;
      const card = document.createElement("button");
      card.type = "button";
      card.setAttribute("aria-label", U.t("split.page", { n: num }));
      card.setAttribute("aria-pressed", String(selected.has(num)));
      card.className = "page-card" + (selected.has(num) ? " selected" : "");
      card.innerHTML = `<span class="pg-thumb"><img src="${canvas.toDataURL("image/jpeg", 0.7)}" alt=""></span><span class="pg-num">${num}</span>`;
      card.onclick = () => {
        if (selected.has(num)) selected.delete(num); else selected.add(num);
        card.classList.toggle("selected", selected.has(num));
        card.setAttribute("aria-pressed", String(selected.has(num)));
        updateSelCount();
      };
      gridEl.appendChild(card);
    }
    p.hide();
    thumbsDone = true;
    updateSelCount();
  }

  document.addEventListener("ppdf:langchange", () => {
    Array.from(gridEl.children).forEach((card, i) => card.setAttribute("aria-label", U.t("split.page", { n: i + 1 })));
    updateSelCount();
  });

  function updateSelCount() {
    const el = $("#selectCount");
    if (el) el.textContent = selected.size ? U.t("split.selected", { n: selected.size }) : U.t("split.selectHint");
  }

  clearBtn.addEventListener("click", () => {
    file = null; pdfDoc = null; thumbsDone = false; selected = new Set();
    gridEl.classList.add("hidden"); gridEl.innerHTML = "";
    renderFile();
  });

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      let outputs = [];
      if ($("#modeSeg .active").dataset.mode === "every") {
        const n = Math.max(1, parseInt($("#everyN").value, 10) || 1);
        for (let s = 1; s <= totalPages; s += n) {
          const idx = [];
          for (let i = s; i < s + n && i <= totalPages; i++) idx.push(i);
          outputs.push({ indices: idx, name: U.t("split.outN", { n: outputs.length + 1 }) });
        }
      } else if ($("#modeSeg .active").dataset.mode === "ranges") {
        const ranges = $("#ranges").value.split(/[,，;；]/).map((s) => s.trim()).filter(Boolean);
        ranges.forEach((r, i) => {
          const indices = U.parsePageRanges(r, totalPages);
          if (indices.length) outputs.push({ indices, name: U.t("split.outN", { n: outputs.length + 1 }) });
        });
        if (!outputs.length) { U.toast(U.t("split.rangesHint"), "err"); runBtn.disabled = false; p.hide(); return; }
      } else {
        if (!selected.size) { U.toast(U.t("split.selectHint"), "err"); runBtn.disabled = false; p.hide(); return; }
        outputs.push({ indices: [...selected].sort((a, b) => a - b), name: U.t("split.outname") });
      }

      const donor = await U.loadPdfLib(file);
      const entries = [];
      for (let i = 0; i < outputs.length; i++) {
        p.show(Math.round((i / outputs.length) * 100), outputs[i].name);
        const out = await PDFLib.PDFDocument.create();
        const pages = await out.copyPages(donor, outputs[i].indices.map((x) => x - 1));
        pages.forEach((pg) => out.addPage(pg));
        const bytes = await out.save();
        entries.push({ name: outputs[i].name, blob: new Blob([bytes], { type: "application/pdf" }) });
      }
      p.show(100, U.t("progress.done"));
      const totalSize = entries.reduce((a, e) => a + e.blob.size, 0);
      $("#resultMeta").textContent = U.t("files.count", { n: entries.length }) + " · " + U.fmtSize(totalSize);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").textContent = entries.length === 1 ? U.t("btn.download") : U.t("btn.downloadZip");
      $("#downloadBtn").onclick = () => {
        if (entries.length === 1) U.download(entries[0].blob, entries[0].name);
        else U.zipFiles(entries, U.t("zip.name"));
      };
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
