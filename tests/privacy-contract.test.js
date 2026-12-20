"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const source = fs.readFileSync("browser/assets/js/app.js", "utf8");
const html = fs.readFileSync("browser/index.html", "utf8");
const app = fs.readFileSync("browser/assets/js/app.js", "utf8");
const readme = fs.readFileSync("README.md", "utf8");
const manifest = JSON.parse(fs.readFileSync(".browser-app-manifest.json", "utf8"));

const start = source.indexOf("function saveCurrent()");
const end = source.indexOf("\n  function loadSaved", start);
assert.ok(start >= 0 && end > start, "saveCurrent must exist");
const saveFunction = source.slice(start, end);
const warning = saveFunction.indexOf('state.type === "wifi"');
const persistence = saveFunction.indexOf("const items = await readSaved()");
assert.ok(warning >= 0 && persistence > warning, "Wi-Fi warning must run before saved records are read or written");
assert.match(saveFunction, /network name and password/i);
assert.match(source, /temporary memory for this open session/i);
assert.match(source, /local storage on this device/i);
assert.match(source, /const fallbackStorage = new Map\(\)/);
assert.match(source, /window\.localStorage/);
assert.match(source, /temporary memory and clear when this page is reloaded or closed/i);
assert.match(source, /function storageDestination\(\)/);
assert.match(source, /Save to Doc Sansar account/);
assert.match(source, /Save for this session/);
assert.match(source, /QR code saved for this session only/);
assert.match(html, /Saved entries sync only when you choose to save them/);
assert.match(html, /Generated locally; saved entries use the selected storage mode/);
assert.doesNotMatch(source, /\blocalStorage\.(?:getItem|setItem|removeItem)/);
assert.match(readme, /Saving a Wi-Fi QR code stores its network name and password/i);
assert.match(readme, /in-memory storage/i);
assert.equal(manifest.schema_version, 1);
assert.equal(manifest.product, "qrforge");
assert.equal(manifest.app.mode, "static");
assert.equal(manifest.app.entry, "browser/index.html");
assert.match(app, /new URLSearchParams\(window\.location\.search\)/);
assert.match(app, /chooseType\(requestedType\)/);
assert.deepEqual(manifest.app.capabilities, []);
assert.match(html, /DOC SANSAR/);
assert.match(html, /Doc Sansar QRForge home/);
assert.match(html, /A Doc Sansar tool/);
assert.match(appCss, /--brand:#059669/);
assert.doesNotMatch(appCss, /#6d5ce7|#5948d5|#806eff/);
for (const resource of ["vendor/bootstrap/bootstrap.min.css", "vendor/fontawesome/css/all.min.css", "vendor/qrcode-generator/qrcode.js", "assets/css/app.css", "assets/js/app.js"]) {
  assert.ok(html.includes(resource), "browser entry must load local resource: " + resource);
}
assert.doesNotMatch(html, /<(?:script|link)[^>]+(?:src|href)=["']https?:\/\//i);

const appCss = fs.readFileSync("browser/assets/css/app.css", "utf8");

const bootstrapCss = fs.readFileSync("browser/vendor/bootstrap/bootstrap.min.css", "utf8");
const fontAwesomeCss = fs.readFileSync("browser/vendor/fontawesome/css/all.min.css", "utf8");

const fieldsBlock = source.match(/const fields = \{([\s\S]*?)\n  \};/);
assert.ok(fieldsBlock, "all QR payload fields must be declared");
const payloadTypes = [...fieldsBlock[1].matchAll(/^    ([a-z]+): \[/gm)].map(match => match[1]).sort();
assert.deepEqual(payloadTypes, ["email", "event", "location", "phone", "sms", "text", "upi", "url", "vcard", "whatsapp", "wifi"].sort(), "all 11 supported payload types must remain available");
assert.match(source, /function downloadPng\(\)/);
assert.match(source, /function downloadSvg\(\)/);
assert.match(source, /state\.canvas\.toBlob/);
assert.match(source, /image\/svg\+xml;charset=utf-8/);
assert.match(html, /id="downloadPng"/);
assert.match(html, /id="downloadSvg"/);
assert.match(html, /id="storageNotice"/);
assert.match(html, /Analytics[\s\S]*?SOON/);
assert.match(html, /Bulk generator[\s\S]*?SOON/);
for (const [name, css] of [["app", appCss], ["Bootstrap", bootstrapCss], ["Font Awesome", fontAwesomeCss]]) {
  assert.doesNotMatch(css, /@import\s+(?:url\()?\s*["']?https?:\/\//i, name + " CSS must not import remote stylesheets");
  assert.doesNotMatch(css, /url\(\s*["']?https?:\/\//i, name + " CSS must not load remote assets");
}
assert.match(fontAwesomeCss, /\.\.\/webfonts\//, "Font Awesome fonts must resolve from the bundled package");


assert.match(source, /channel: "hub-app-storage"/);
assert.match(source, /parentStorageReady && parentStorageNonce === data\.nonce/, "duplicate parent initialization must not start concurrent storage migrations");
assert.match(source, /event\.source !== window\.parent/);
assert.match(source, /https:\/\/docsansar\.com/);
assert.match(source, /requestParentStorage\("read"\)/);
assert.match(source, /requestParentStorage\("write"/);
assert.match(source, /your encrypted Doc Sansar account storage/);
assert.match(source, /temporary memory for this open session/);
assert.match(source, /parentStoragePending/);
const clearSaved = source.slice(source.indexOf('$("#clearSaved")'), source.indexOf('$("#menuToggle")'));
assert.match(clearSaved, /if \(!\(await writeSaved\(\[\]\)\)\) return;/, "clear-all must stop when account storage rejects the deletion");
assert.ok(clearSaved.indexOf("await writeSaved([])") < clearSaved.indexOf('showToast("Saved codes cleared.")'), "clear-all success feedback must follow a successful account write");

console.log("QRForge browser package and privacy contract checks passed.");
