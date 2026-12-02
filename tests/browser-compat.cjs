const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const prefix = "/urine-color-guide";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === prefix || pathname === prefix + "/") pathname = "/";
  else if (pathname.startsWith(prefix + "/")) pathname = pathname.slice(prefix.length);
  let relative = pathname.replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(root, relative);
  if (!target.startsWith(root + path.sep) && target !== path.join(root, "index.html")) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    res.writeHead(404).end("Not found");
    return;
  }
  res.setHeader("Content-Type", types[path.extname(target)] || "application/octet-stream");
  res.setHeader("Cache-Control", "no-store");
  fs.createReadStream(target).pipe(res);
});

(async () => {
  await new Promise((resolve) => server.listen(4179, "127.0.0.1", resolve));
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [360, 390, 768, 1365]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: width < 500 ? 2 : 1 });
      const pageErrors = [];
      page.on("pageerror", (error) => pageErrors.push(error.message));
      await page.addInitScript(() => {
        window.__phase4CLS = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__phase4CLS += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.route("https://pagead2.googlesyndication.com/**", (route) => route.abort());
      await page.goto("http://127.0.0.1:4179/urine-color-guide/", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(1600);
      const metrics = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        cls: window.__phase4CLS || 0,
        heroLoaded: !!document.querySelector(".hero-image")?.naturalWidth,
        adWidths: [...document.querySelectorAll(".ad-container")].map((node) => Math.round(node.getBoundingClientRect().width)),
      }));
      assert.ok(metrics.document <= metrics.viewport + 1, "horizontal overflow at " + width + "px: " + JSON.stringify(metrics));
      assert.ok(metrics.heroLoaded, "hero WebP failed to load at " + width + "px");
      assert.ok(metrics.adWidths.every((value) => value > 0), "ad slot has zero width at " + width + "px");
      assert.ok(metrics.cls < 0.25, "unexpected layout shift at " + width + "px: " + metrics.cls);
      assert.deepEqual(pageErrors, [], "browser runtime errors at " + width + "px");
      await page.close();
      console.log("PASS responsive viewport " + width + "px " + JSON.stringify(metrics));
    }

    const article = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await article.goto("http://127.0.0.1:4179/urine-color-guide/articles/kidney-stones-urine-color.html", { waitUntil: "domcontentloaded" });
    await article.waitForTimeout(700);
    const articleMetrics = await article.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      featureImageLoaded: !!document.querySelector(".article-feature-image img")?.naturalWidth,
    }));
    assert.ok(articleMetrics.scrollWidth <= articleMetrics.width + 1, "article page overflows horizontally");
    assert.ok(articleMetrics.featureImageLoaded, "article feature WebP failed to load");
    await article.close();
    console.log("PASS article mobile viewport " + JSON.stringify(articleMetrics));
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
