import { test } from "node:test";
import { strict as assert } from "node:assert";
import { PAGE_SEO, pageHead } from "./seo";

test("legal software is published December 6, 2026 on both localized leaves", () => {
  for (const lang of ["en", "ua"] as const) {
    const head = pageHead("/solutions/legal-assistant", lang);
    const script = head.scripts.find(entry => entry.type === "application/ld+json");
    assert.ok(script);
    const schema = JSON.parse(script.children);
    assert.equal(schema.datePublished, "2026-12-06");
    assert.equal(schema.operatingSystem, "Windows, macOS");
    assert.equal(schema.applicationCategory, "BusinessApplication");
    assert.equal(schema.url, `https://sabirvault.com${lang === "ua" ? "/ua" : ""}/solutions/legal-assistant`);
    assert.equal(schema.inLanguage, lang === "ua" ? "uk" : "en");
  }
});

test("warehouse article publication and modification dates are November 27, 2026", () => {
  const article = PAGE_SEO["/insights/barcode-scanner-warehouse-illusion"].article;
  assert.equal(article?.published, "2026-11-27");
  assert.equal(article?.modified, "2026-11-27");
});

test("AI agents article publication and modification dates are November 27, 2026", () => {
  const article = PAGE_SEO["/insights/why-ai-agents-hit-corporate-wall"].article;
  assert.equal(article?.published, "2026-11-27");
  assert.equal(article?.modified, "2026-11-27");
});

test("dashboards article is published December 3, 2026 with the exact requested titles", () => {
  const seo = PAGE_SEO["/insights/death-of-dashboards"];
  assert.equal(seo.article?.published, "2026-12-03");
  assert.equal(seo.title.en, "The Death of Dashboards: Why PowerBI Is Being Replaced");
  assert.equal(seo.title.ua, "Смерть дашбордів: чому ера PowerBI закінчується в AI-епоху");
});

test("warehouse article structured data uses the requested language and dates on both leaves", () => {
  for (const lang of ["en", "ua"] as const) {
    const head = pageHead("/insights/barcode-scanner-warehouse-illusion", lang);
    const script = head.scripts.find(entry => entry.type === "application/ld+json");
    assert.ok(script);
    const schema = JSON.parse(script.children);
    assert.equal(schema.inLanguage, lang === "ua" ? "uk" : "en");
    assert.equal(schema.datePublished, "2026-11-27");
    assert.equal(schema.dateModified, "2026-11-27");
  }
});