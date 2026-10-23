/* PrivatePDF service worker — offline-ready, update-friendly.
   HTML: network-first (deploys ship immediately, offline falls back to cache).
   Assets: cache-first (immutable vendor files). */
const CACHE = "privatepdf-v4";
const CORE = [
  "./", "index.html",
  "merge/", "split/", "organize/", "rotate/", "images-to-pdf/",
  "pdf-to-images/", "compress/", "watermark/", "page-numbers/", "extract-text/",
  "assets/css/style.css",
  "assets/js/config.js", "assets/js/i18n.js", "assets/js/common.js",
  "assets/vendor/pdf-lib.min.js", "assets/vendor/pdf.min.js",
  "assets/vendor/pdf.worker.min.js", "assets/vendor/jszip.min.js", "assets/vendor/heic2any.min.js",
  "assets/vendor/standard_fonts/FoxitDingbats.pfb", "assets/vendor/standard_fonts/FoxitFixed.pfb",
  "assets/vendor/standard_fonts/FoxitFixedBold.pfb", "assets/vendor/standard_fonts/FoxitFixedBoldItalic.pfb",
  "assets/vendor/standard_fonts/FoxitFixedItalic.pfb", "assets/vendor/standard_fonts/FoxitSerif.pfb",
  "assets/vendor/standard_fonts/FoxitSerifBold.pfb", "assets/vendor/standard_fonts/FoxitSerifBoldItalic.pfb",
  "assets/vendor/standard_fonts/FoxitSerifItalic.pfb", "assets/vendor/standard_fonts/FoxitSymbol.pfb",
  "assets/vendor/standard_fonts/LiberationSans-Regular.ttf", "assets/vendor/standard_fonts/LiberationSans-Bold.ttf",
  "assets/vendor/standard_fonts/LiberationSans-Italic.ttf", "assets/vendor/standard_fonts/LiberationSans-BoldItalic.ttf",
  "assets/img/favicon.svg", "manifest.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isHtml = e.request.mode === "navigate" ||
    (e.request.headers.get("accept") || "").indexOf("text/html") >= 0;
  if (isHtml) {
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      }).catch(() =>
        caches.match(e.request, { ignoreSearch: true }).then((h) => h || caches.match("./"))
      )
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const network = fetch(e.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      // stale-while-revalidate: instant from cache, refresh in background
      return hit || network;
    })
  );
});
