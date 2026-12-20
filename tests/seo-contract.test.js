"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = fs.readFileSync("index.html", "utf8");
assert.match(root, /<title>Free QR Code Generator/);
assert.match(root, /name="robots" content="index,follow"/);
assert.match(root, /tools\/qr-code-generator\//);
const tools = [
  ["qr-code-generator","url"],["url-qr-code-generator","url"],["text-qr-code-generator","text"],
  ["wifi-qr-code-generator","wifi"],["whatsapp-qr-code-generator","whatsapp"],["email-qr-code-generator","email"],
  ["phone-qr-code-generator","phone"],["sms-qr-code-generator","sms"],["vcard-qr-code-generator","vcard"],
  ["upi-qr-code-generator","upi"],["location-qr-code-generator","location"],["event-qr-code-generator","event"]
];
for (const [slug,type] of tools) {
  const file = path.join("tools",slug,"index.html");
  assert.ok(fs.existsSync(file), "Missing indexable tool page: " + file);
  const html = fs.readFileSync(file,"utf8");
  assert.match(html, /<title>[^<]+<\/title>/, slug + " must have a unique title");
  assert.match(html, /name="description"/, slug + " must have a meta description");
  assert.match(html, /rel="canonical"/, slug + " must declare canonical URL");
  assert.match(html, /name="robots" content="index,follow/, slug + " must be indexable");
  assert.match(html, /application\/ld\+json/, slug + " must have structured data");
  assert.match(html, /FAQPage/, slug + " must have FAQ structured data");
  assert.ok(html.includes("browser/index.html?type=" + type), slug + " must deep-link to the matching generator");
  assert.match(html, /How to create your QR code/);
  assert.match(html, /Explore more QR tools/);
}
console.log("QRForge SEO landing page contracts passed.");
