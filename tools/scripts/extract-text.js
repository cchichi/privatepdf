(function () {
  "use strict";
  const U = PPDF.util;
  const $ = (s) => document.querySelector(s);
  const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let file = null, totalPages = 0, extracted = "";

  const listEl = $("#fileList"), previewEl = $("#textPreview");
  const clearBtn = $("#clearBtn");

  U.makeDropzone($("#dropzone"), { accept: "application/pdf,.pdf", multiple: false, onFiles: (fs) => setFile(fs[0]) });

  async function setFile(f) {
    if (!f) return;
    if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") { U.toast(U.t("err.type", { name: f.name }), "err"); return; }
    try {
      file = f;
      totalPages = (await U.loadPdfLib(f)).getPageCount();
      renderFile();
      extract();
    } catch (err) { U.toast(U.t("err.corrupt", { name: f.name }), "err"); }
  }

  function renderFile() {
    listEl.innerHTML = "";
    clearBtn.classList.toggle("hidden", !file);
    if (!file) { previewEl.classList.add("hidden"); return; }
    const el = document.createElement("div");
    el.className = "file-item";
    el.innerHTML = `<span class="fi-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h9l5 5v13H5z"/><path d="M8.5 12h7M8.5 15.5h7"/></svg></span>
      <div class="fi-meta"><div class="fi-name">${escapeHtml(file.name)}</div><div class="fi-sub">${U.fmtSize(file.size)} · ${U.t("files.pages", { n: totalPages })}</div></div>
      <div class="fi-actions"><button class="mini-btn danger">✕</button></div>`;
    el.querySelector(".mini-btn").onclick = () => {
      file = null; extracted = "";
      previewEl.classList.add("hidden");
      document.querySelector(".result-box").classList.remove("show");
      renderFile();
    };
    listEl.appendChild(el);
  }

  clearBtn.addEventListener("click", () => {
    file = null; extracted = "";
    previewEl.classList.add("hidden");
    document.querySelector(".result-box").classList.remove("show");
    renderFile();
  });

  $("#copyBtn").addEventListener("click", async () => {
    const ta = $("#textContent");
    try {
      await navigator.clipboard.writeText(ta.value);
    } catch (e) {
      ta.removeAttribute("readonly"); ta.select(); document.execCommand("copy"); ta.setAttribute("readonly", "");
    }
    U.toast(U.t("et.copied"), "ok");
  });

  async function extract() {
    const p = U.progress();
    try {
      const doc = await U.loadPdfJsDoc(file);
      const all = [];
      for (let i = 1; i <= doc.numPages; i++) {
        p.show(Math.round((i / doc.numPages) * 100), `${i} / ${doc.numPages}`);
        const page = await doc.getPage(i);
        const tc = await page.getTextContent();
        const lines = [];
        let cur = "", lastY = null, prev = null;
        tc.items.forEach((it) => {
          if (!("str" in it) || it.str === "") { prev = it; return; }
          const y = Math.round(it.transform[5] / 2) * 2;
          let s = it.str;
          if (cur && prev && it.transform[4] - (prev.transform[4] + prev.width) > 1 &&
            !/\s$/.test(cur) && !/^\s/.test(s)) s = " " + s;
          if (lastY === null || Math.abs(y - lastY) <= 2) { cur += s; if (lastY === null) lastY = y; }
          else { lines.push(cur); cur = s; lastY = y; }
          prev = it;
        });
        if (cur) lines.push(cur);
        all.push(lines.join("\n"));
      }
      extracted = all.join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
      $("#textContent").value = extracted;
      $("#charCount").textContent = U.t("et.chars", { n: extracted.length });
      if (!extracted) U.toast(U.t("et.empty"), "err");
      previewEl.classList.remove("hidden");
      $("#resultMeta").textContent = U.t("et.chars", { n: extracted.length });
      document.querySelector(".result-box").classList.add("show");
      $("#downloadBtn").onclick = () => {
        const blob = new Blob([extracted], { type: "text/plain;charset=utf-8" });
        U.download(blob, U.t("et.outname"));
      };
    } catch (err) {
      console.error(err);
      U.toast(U.t("err.corrupt", { name: file.name }), "err");
    } finally {
      setTimeout(() => p.hide(), 600);
    }
  }
})();
