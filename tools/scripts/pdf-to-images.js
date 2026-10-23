(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, totalPages = 0, canceled = false;

  const listEl = $("#fileList");
  const runBtn = $("#runBtn"), clearBtn = $("#clearBtn"), cancelBtn = $("#cancelBtn");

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

  $("#fmtSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-fmt]"); if (!btn) return;
    $("#fmtSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });
  $("#dpiSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-dpi]"); if (!btn) return;
    $("#dpiSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });

  clearBtn.addEventListener("click", () => { file = null; renderFile(); });
  cancelBtn.addEventListener("click", () => { canceled = true; });

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true; cancelBtn.classList.remove("hidden"); canceled = false;
    try {
      const doc = await U.loadPdfJsDoc(file);
      const fmt = $("#fmtSeg .active").dataset.fmt;
      const scale = parseInt($("#dpiSeg .active").dataset.dpi, 10) / 72;
      const entries = [];
      for (let i = 1; i <= doc.numPages; i++) {
        if (canceled) { U.toast(U.t("p2i.canceled")); break; }
        p.show(Math.round((i / doc.numPages) * 100), U.t("p2i.progress", { n: i, total: doc.numPages }));
        const page = await doc.getPage(i);
        const canvas = await U.renderPageToCanvas(page, scale);
        const blob = await new Promise((res) => canvas.toBlob(res, fmt === "png" ? "image/png" : "image/jpeg", 0.92));
        entries.push({ name: `page-${i}.${fmt === "png" ? "png" : "jpg"}`, blob });
      }
      if (entries.length) {
        p.show(100, U.t("progress.done"));
        $("#resultMeta").textContent = U.t("files.count", { n: entries.length }) + " · " + U.fmtSize(entries.reduce((a, e) => a + e.blob.size, 0));
        document.querySelector(".result-box").classList.add("show");
        $("#downloadBtn").textContent = entries.length === 1 ? U.t("btn.download") : U.t("btn.downloadZip");
        $("#downloadBtn").onclick = () => {
          if (entries.length === 1) U.download(entries[0].blob, entries[0].name);
          else U.zipFiles(entries, U.t("p2i.outname"));
        };
      }
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      cancelBtn.classList.add("hidden");
      setTimeout(() => p.hide(), 800);
    }
  });
})();
