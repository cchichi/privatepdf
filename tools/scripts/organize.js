(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  let file = null, pdfDoc = null, donor = null, totalPages = 0;
  let pages = []; // {src: 1-based, rot, dataUrl}

  const gridEl = $("#pageGrid");
  const runBtn = $("#runBtn"), clearBtn = $("#clearBtn");

  U.makeDropzone($("#dropzone"), { accept: "application/pdf,.pdf", multiple: false, onFiles: (fs) => setFile(fs[0]) });

  async function setFile(f) {
    if (!f) return;
    if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") { U.toast(U.t("err.type", { name: f.name }), "err"); return; }
    try {
      const lib = await U.loadPdfLib(f);
      totalPages = lib.getPageCount();
      file = f; pdfDoc = null; donor = null; pages = [];
      gridEl.innerHTML = "";
      renderThumbs();
    } catch (err) { U.toast(U.t("err.corrupt", { name: f.name }), "err"); }
  }

  async function renderThumbs() {
    const p = U.progress();
    try { pdfDoc = await U.loadPdfJsDoc(file); }
    catch (err) { U.toast(U.t("err.corrupt", { name: file.name }), "err"); p.hide(); return; }
    const scale = 0.32;
    for (let i = 1; i <= totalPages; i++) {
      p.show(Math.round((i / totalPages) * 100), U.t("organize.rendering", { n: i, total: totalPages }));
      const page = await pdfDoc.getPage(i);
      const canvas = await U.renderPageToCanvas(page, scale);
      pages.push({ src: i, rot: 0, dataUrl: canvas.toDataURL("image/jpeg", 0.7) });
      renderGrid(true);
    }
    clearBtn.classList.remove("hidden");
    p.hide();
  }

  const actionNames = {
    rot: "organize.rotatePage", del: "organize.deletePage",
    earlier: "organize.moveEarlier", later: "organize.moveLater",
  };

  function nameActions(card, idx) {
    card.querySelectorAll("[data-act]").forEach((button) => {
      const key = actionNames[button.dataset.act];
      button.title = U.t(key, { n: idx + 1 });
      button.setAttribute("aria-label", button.title);
    });
  }

  document.addEventListener("ppdf:langchange", () => Array.from(gridEl.children).forEach(nameActions));

  function movePage(from, to) {
    if (!Number.isInteger(from) || from < 0 || from >= pages.length ||
        to < 0 || to >= pages.length || from === to) return false;
    const [page] = pages.splice(from, 1);
    pages.splice(to, 0, page);
    renderGrid();
    return true;
  }

  function focusAction(idx, act) {
    const fallback = $("#reverseBtn");
    const card = gridEl.children[idx];
    const button = card?.querySelector('[data-act="' + act + '"]:not(:disabled)');
    (button || card?.querySelector('[data-act="rot"]') || fallback).focus();
  }

  function renderGrid(appendOnly = false) {
    // Keep focused controls in place while the remaining previews load.
    if (!appendOnly) gridEl.innerHTML = "";
    const rendered = gridEl.childElementCount;
    if (rendered && rendered < pages.length) {
      gridEl.children[rendered - 1].querySelector('[data-act="later"]').disabled = false;
    }
    pages.forEach((pg, idx) => {
      if (idx < rendered) return;
      const card = document.createElement("div");
      card.className = "page-card"; card.draggable = true;
      card.innerHTML = `
        <div class="pg-tools">
          <button type="button" data-act="rot">⟳</button>
          <button type="button" data-act="del">✕</button>
        </div>
        ${pg.rot ? `<span class="pg-rot-badge">${pg.rot}°</span>` : ""}
        <div class="pg-thumb"><img class="${pg.rot ? "rot" + pg.rot : ""}" src="${pg.dataUrl}" alt=""></div>
        <div class="pg-num">${idx + 1}</div>
        <div class="pg-order">
          <button type="button" data-act="earlier"${idx === 0 ? " disabled" : ""}>↑</button>
          <button type="button" data-act="later"${idx === pages.length - 1 ? " disabled" : ""}>↓</button>
        </div>`;
      nameActions(card, idx);
      card.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", idx); card.classList.add("dragging"); });
      card.addEventListener("dragend", () => card.classList.remove("dragging"));
      card.addEventListener("dragover", (e) => e.preventDefault());
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        const from = parseInt(e.dataTransfer.getData("text/plain"), 10);
        movePage(from, idx);
      });
      gridEl.appendChild(card);
    });
  }

  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const card = e.target.closest(".page-card");
    const idx = Array.prototype.indexOf.call(gridEl.children, card);
    if (idx < 0) return;
    const restoreFocus = document.activeElement === btn;
    const act = btn.dataset.act;
    if (act === "earlier" || act === "later") {
      const to = idx + (act === "earlier" ? -1 : 1);
      if (movePage(idx, to) && restoreFocus) {
        focusAction(to, to === 0 ? "later" : to === pages.length - 1 ? "earlier" : act);
      }
      return;
    }
    if (act === "rot") { pages[idx].rot = (pages[idx].rot + 90) % 360; renderGrid(); }
    if (act === "del") {
      pages.splice(idx, 1);
      renderGrid();
      if (!pages.length) clearBtn.classList.add("hidden");
    }
    // Do not leave Delete armed on a different page after removing one.
    if (restoreFocus) focusAction(Math.min(idx, pages.length - 1), "rot");
  });

  $("#rotateAllBtn").addEventListener("click", () => { pages.forEach((p) => { p.rot = (p.rot + 90) % 360; }); renderGrid(); });
  $("#reverseBtn").addEventListener("click", () => { pages.reverse(); renderGrid(); });
  clearBtn.addEventListener("click", () => {
    file = null; pdfDoc = null; donor = null; pages = [];
    gridEl.innerHTML = "";
    clearBtn.classList.add("hidden");
  });

  runBtn.addEventListener("click", async () => {
    if (!pages.length) { U.toast(U.t("err.needFiles"), "err"); return; }
    const p = U.progress();
    runBtn.disabled = true;
    try {
      if (!donor) donor = await U.loadPdfLib(file);
      const out = await PDFLib.PDFDocument.create();
      const copied = await out.copyPages(donor, pages.map((p) => p.src - 1));
      copied.forEach((page, i) => {
        const userRot = pages[i].rot;
        if (userRot) page.setRotation(PDFLib.degrees((page.getRotation().angle + userRot) % 360));
        out.addPage(page);
      });
      p.show(100, U.t("progress.done"));
      const bytes = await out.save();
      $("#resultMeta").textContent = U.t("organize.pages", { n: pages.length }) + " · " + U.fmtSize(bytes.length);
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => U.download(bytes, U.t("organize.outname"));
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      runBtn.disabled = false;
      setTimeout(() => p.hide(), 800);
    }
  });
})();
