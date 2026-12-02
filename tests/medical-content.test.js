const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const articles = [
  { slug: "kidney-stones-urine-color", checks: [/blockage/i, /انسداد/] },
  { slug: "blood-in-urine-hematuria", checks: [/even if it happens once/i, /حتى لو ظهر مرة واحدة/] },
  { slug: "chronic-kidney-disease-urine-signs", checks: [/eGFR/, /UACR/, /at least 3 months/i, /3 أشهر على الأقل/] },
  { slug: "foamy-urine-proteinuria", checks: [/albumin-to-creatinine ratio/i, /UACR/, /نسبة الألبومين إلى الكرياتينين/] },
  { slug: "kidney-infection-pyelonephritis", checks: [/sepsis/i, /الإنتان/, /Seek medical care right away/i] },
  { slug: "iga-nephropathy-urine", checks: [/kidney biopsy/i, /خزعة الكلى/, /KDIGO 2025/] },
  { slug: "uti-symptoms-urine-color", checks: [/urine culture/i, /زرعه/, /flank or back pain/i] },
];

for (const article of articles) {
  test(`${article.slug} has evidence-linked bilingual medical content`, () => {
    const html = fs.readFileSync(path.join(root, "articles", `${article.slug}.html`), "utf8");
    const main = html.match(/<main>([\\s\\S]*?)<\\/main>/i)?.[1] || "";
    assert.equal((main.match(/<h1\\b/gi) || []).length, 1, "one descriptive H1 is required");
    assert.match(main, /class="panel references"/, "topic-specific references are required");
    assert.match(main, /lang="ar" dir="rtl"/, "Arabic content must remain available");
    assert.match(main, /This article is for general education/i, "medical disclaimer is required");
    assert.ok((main.match(/target="_blank" rel="noopener noreferrer"/g) || []).length >= 4, "at least two external sources should be linked bilingually");
    for (const pattern of article.checks) assert.match(main, pattern, `missing clinical safety/content marker: ${pattern}`);

    const schemaText = html.match(/<script type="application\\/ld\\+json">([\\s\\S]*?)<\\/script>/i)?.[1];
    assert.ok(schemaText, "Article JSON-LD is required");
    const graph = JSON.parse(schemaText);
    const articleNode = graph["@graph"].find((node) => node["@type"] === "Article");
    assert.ok(articleNode, "Article schema node is required");
    assert.equal(articleNode.dateModified, "2026-12-02");
  });
}

test("React article data provides references for every article", () => {
  const source = fs.readFileSync(path.join(root, "source/client/src/content/site.ts"), "utf8");
  for (const article of articles) {
    const start = source.indexOf(`slug: "${article.slug}"`);
    assert.notEqual(start, -1, `missing source article ${article.slug}`);
    const end = source.indexOf("\\n  },", start);
    assert.notEqual(end, -1, `unterminated source article ${article.slug}`);
    assert.match(source.slice(start, end), /references: \\[/, `missing source references for ${article.slug}`);
  }
  const detail = fs.readFileSync(path.join(root, "source/client/src/pages/ArticleDetail.tsx"), "utf8");
  assert.match(detail, /article\\.references\\.map/, "React article page must render references");
});

test("about page states the editorial and medical-review limitations", () => {
  const about = fs.readFileSync(path.join(root, "about.html"), "utf8");
  assert.match(about, /does not currently claim review or endorsement by a named medical professional/i);
  assert.match(about, /لا يدعي الموقع حالياً مراجعة أو اعتماداً من مختص طبي محدد/);
});
