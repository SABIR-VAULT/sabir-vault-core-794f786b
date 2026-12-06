import { test } from "node:test";
import { strict as assert } from "node:assert";
import { validLegalDemoRequest } from "./legal-demo";

const request = { name: "Jane Smith", contact: "@lawfirm", practice: "UK litigation" };

test("legal demo requests require a name", () => {
  assert.equal(validLegalDemoRequest({ ...request, name: " " }), false);
});
test("legal demo requests require Telegram, phone or email contact", () => {
  assert.equal(validLegalDemoRequest({ ...request, contact: " " }), false);
  assert.equal(validLegalDemoRequest(request), true);
  assert.equal(validLegalDemoRequest({ ...request, contact: "+380501234567" }), true);
  assert.equal(validLegalDemoRequest({ ...request, contact: "lawyer@example.com" }), true);
});
test("legal demo requests require practice area or jurisdiction", () => {
  assert.equal(validLegalDemoRequest({ ...request, practice: " " }), false);
});