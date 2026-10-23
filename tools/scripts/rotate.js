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

  $("#targetSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-target]"); if (!btn) return;
    $("#targetSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
    $("#rangeGroup").classList.toggle("hidden", btn.dataset.target !== "range");
  });
  $("#angleSeg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-angle]"); if (!btn) return;
    $("#angleSeg").querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
  });

  clearBtn.addEventListener("click", () => { file = null; renderFile(); });

  runBtn.addEventListener("click", async () => {
    if (!file) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      const src = await U.loadPdfLib(file);
      const target = $("#targetSeg .active").dataset.target;
      const angle = parseInt($("#angleSeg .active").dataset.angle, 10);
      let idxs;
      if (target === "all") idxs = src.getPageIndices();
      else if (target === "odd") idxs = src.getPageIndices().filter((i) => (i + 1) % 2 === 1);
      else if (target === "even") idxs = src.getPageIndices().filter((i) => (i + 1) % 2 === 0);
      else idxs = U.parsePageRanges($("#rangeInput").value, totalPages).map((x) => x - 1);
      if (!idxs.length) { U.toast(U.t("rotate.rangePh"), "err"); runBtn.disabled = false; p.hide(); return; }
      p.show(60, `${idxs.length} ${U.t("files.pages", { n: idxs.length })}`);
      idxs.forEach((i) => {
        const pg = src.getPage(i);
        const cur = pg.getRotation().angle;
        pg.setRotation(PDFLib.degrees(((cur + angle) % 360 + 360) % 360));
      });
      const bytes = await src.save();
      p.show(100, U.t("progress.done"));
      $("#resultMeta").textContent = U.t("files.pages", { n: idxs.length }) + " · " + U.fmtSize(bytes.length);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("rotate.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
