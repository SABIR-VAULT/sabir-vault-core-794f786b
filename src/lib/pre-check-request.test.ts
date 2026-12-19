import { test } from "node:test";
import { strict as assert } from "node:assert";
import { preCheckPayload, validPreCheckRequest } from "./pre-check-request";
import { switchLanguagePath } from "./localization";
import { pageHead } from "./seo";

const request = { name: "Test Owner", contact: "@example", task: "Reconcile 40 synthetic statements" };
test("consultation requires a name, contact and task note", () => {
  assert.equal(validPreCheckRequest(request), true);
  for (const key of ["name", "contact", "task"] as const) {
    assert.equal(validPreCheckRequest({ ...request, [key]: " " }), false);
  }
});
test("consultation accepts Telegram and email without treating Telegram as an email", () => {
  assert.equal(validPreCheckRequest({ ...request, contact: "owner@example.com" }), true);
  assert.equal("email" in preCheckPayload(request, "en"), false);
  assert.equal(preCheckPayload({ ...request, contact: " owner@example.com " }, "ua").email, "owner@example.com");
});
test("consultation payload retains the task and language", () => {
  const payload = preCheckPayload(request, "ua");
  assert.equal(payload.task, request.task);
  assert.equal(payload.language, "ua");
  assert.match(payload.subject, /Local Pre-Check Consultation/);
});
test("Local Pre-Check switches between the requested corresponding pages", () => {
  assert.equal(switchLanguagePath("/solutions/local-pre-check", "ua"), "/ua/solutions/local-pre-check");
  assert.equal(switchLanguagePath("/ua/solutions/local-pre-check", "en"), "/solutions/local-pre-check");
});
test("Local Pre-Check has localized canonical and alternate links", () => {
  for (const lang of ["en", "ua"] as const) {
    const head = pageHead("/solutions/local-pre-check", lang);
    assert.equal(head.links.find(link => link.rel === "canonical")?.href, `https://sabirvault.com${lang === "ua" ? "/ua" : ""}/solutions/local-pre-check`);
    assert.equal(head.links.find(link => link.hrefLang === "uk")?.href, "https://sabirvault.com/ua/solutions/local-pre-check");
  }
});
