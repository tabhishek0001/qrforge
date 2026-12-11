"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const source = fs.readFileSync("browser/assets/js/app.js", "utf8");
const html = fs.readFileSync("browser/index.html", "utf8");
const readme = fs.readFileSync("README.md", "utf8");
const manifest = JSON.parse(fs.readFileSync(".browser-app-manifest.json", "utf8"));

const start = source.indexOf("function saveCurrent()");
const end = source.indexOf("\n  function loadSaved", start);
assert.ok(start >= 0 && end > start, "saveCurrent must exist");
const saveFunction = source.slice(start, end);
const warning = saveFunction.indexOf('state.type === "wifi"');
const persistence = saveFunction.indexOf("const items = readSaved()");
assert.ok(warning >= 0 && persistence > warning, "Wi-Fi warning must run before saved records are read or written");
assert.match(saveFunction, /network name and password/i);
assert.match(saveFunction, /temporary memory for this open session/i);
assert.match(saveFunction, /local storage on this device/i);
assert.match(source, /const fallbackStorage = new Map\(\)/);
assert.match(source, /window\.localStorage/);
assert.match(source, /temporary memory because browser storage is restricted/i);
assert.doesNotMatch(source, /\blocalStorage\.(?:getItem|setItem|removeItem)/);
assert.match(readme, /Saving a Wi-Fi QR code stores its network name and password/i);
assert.match(readme, /in-memory storage/i);
assert.equal(manifest.schema_version, 1);
assert.equal(manifest.product, "qrforge");
assert.equal(manifest.app.mode, "static");
assert.equal(manifest.app.entry, "browser/index.html");
assert.deepEqual(manifest.app.capabilities, []);
for (const resource of ["vendor/bootstrap/bootstrap.min.css", "vendor/fontawesome/css/all.min.css", "vendor/qrcode-generator/qrcode.js", "assets/css/app.css", "assets/js/app.js"]) {
  assert.ok(html.includes(resource), "browser entry must load local resource: " + resource);
}
assert.doesNotMatch(html, /<(?:script|link)[^>]+(?:src|href)=["']https?:\/\//i);
console.log("QRForge browser package and privacy contract checks passed.");
