const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("source and published pages allow browser zoom", () => {
  for (const file of ["index.html", "source/client/index.html"]) {
    const html = read(file);
    assert.match(html, /name="viewport" content="width=device-width, initial-scale=1\.0"/);
    assert.doesNotMatch(html, /maximum-scale|user-scalable\s*=\s*no/i);
  }
});

test("editorial image references use WebP and defer non-critical images", () => {
  const content = read("source/client/src/content/site.ts");
  assert.match(content, /const assetBase = .*assets\/images/);
  assert.match(content, /image: `\$\{assetBase\}\/[^`]+\.webp`/);
  assert.doesNotMatch(content, /assets\/images\/[^"`]+\.(?:png|jpe?g)/i);
  assert.match(read("source/client/src/components/ArticleCard.tsx"), /loading="lazy" decoding="async"/);
  assert.match(read("source/client/src/pages/Home.tsx"), /loading="eager" fetchPriority="high"/);
  assert.match(read("source/client/src/pages/ArticleDetail.tsx"), /loading="eager" fetchPriority="high"/);
});

test("AdSense waits for a visible, stable non-zero slot before its single push", () => {
  const source = read("source/client/src/components/AdUnit.tsx");
  assert.match(source, /new ResizeObserver\(schedulePush\)/);
  assert.match(source, /requestAnimationFrame/);
  assert.match(source, /firstWidth < 120/);
  assert.match(source, /Math\.abs\(currentWidth - firstWidth\) > 1/);
  assert.match(source, /pushed\.current/);
  assert.doesNotMatch(source, /setIsUnfilled|return null/);
  assert.match(source, /data-ad-slot=\{config\.slot\}/);
  const published = read("assets/index-phase4.js");
  assert.match(published, /new ResizeObserver\(N\)/);
  assert.match(published, /x<120/);
  assert.match(published, /Math\.abs\(I-x\)>1/);
});

test("AdSense containers reserve layout space and cannot widen the viewport", () => {
  const css = read("source/client/src/index.css");
  const published = read("assets/index-phase4.css");
  for (const sheet of [css, published]) {
    assert.match(sheet, /overflow-x:\s*clip/);
    assert.match(sheet, /\.ad-wrap\s*\{[^}]*min-height:\s*116px/s);
    assert.match(sheet, /\.ad-container\s*\{[^}]*min-height:\s*90px/s);
    assert.match(sheet, /min-width:\s*0/);
  }
});

test("PWA manifest is scoped to the GitHub Pages project and declares an app icon", () => {
  for (const file of ["manifest.webmanifest", "source/client/public/manifest.webmanifest"]) {
    const manifest = JSON.parse(read(file));
    assert.equal(manifest.start_url, "/urine-color-guide/");
    assert.equal(manifest.scope, "/urine-color-guide/");
    assert.ok(manifest.icons.some((icon) => icon.src === "/urine-color-guide/assets/images/urine-guide-mark.png"));
  }
});

test("all source article cover paths are WebP", () => {
  const content = read("source/client/src/content/site.ts");
  const imagePaths = [...content.matchAll(/image:\s*`\$\{assetBase\}\/([^\`]+)`/g)].map((match) => match[1]);
  assert.ok(imagePaths.length >= 7, "expected all seven article cover images");
  assert.ok(imagePaths.every((file) => file.endsWith(".webp")));
  for (const file of imagePaths) assert.ok(fs.existsSync(path.join(root, "assets/images", file)), "missing published image: " + file);
});
