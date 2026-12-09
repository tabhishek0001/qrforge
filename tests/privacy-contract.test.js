"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");

const source = fs.readFileSync("assets/js/app.js", "utf8");
const readme = fs.readFileSync("README.md", "utf8");
const start = source.indexOf("function saveCurrent()");
const end = source.indexOf("\n  function loadSaved", start);
assert.ok(start >= 0 && end > start, "saveCurrent must exist");
const saveFunction = source.slice(start, end);
const warning = saveFunction.indexOf("state.type === \"wifi\"");
const persistence = saveFunction.indexOf("const items = readSaved()");
assert.ok(warning >= 0 && persistence > warning, "Wi-Fi warning must run before reading/writing saved entries");
assert.match(saveFunction, /network name and password/i, "Wi-Fi warning must identify the sensitive data");
assert.match(saveFunction, /local storage/i, "Wi-Fi warning must disclose the storage location");
assert.match(readme, /Wi-Fi QR code also stores its network name and password/i, "README must disclose saved Wi-Fi credentials");
console.log("QRForge privacy contract checks passed.");
