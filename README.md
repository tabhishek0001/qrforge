# QRForge

*A Doc Sansar browser tool.*

**Create. Customize. Connect.**

QRForge is a browser-first QR code studio for creating practical, scan-ready QR codes without requiring an account for basic use.

## MVP functionality

- 11 payload formats: URL, text, Wi-Fi, WhatsApp, email, phone, SMS, vCard, UPI payment, location and calendar event
- Live QR preview with configurable foreground/background colors, size and error correction
- PNG and SVG downloads
- Browser-side QR generation; payloads are not sent to a QRForge server
- Saved QR library with a clear Wi-Fi credential warning
- Responsive workspace

## Search-friendly QR tool pages

The root page is an indexable QR tool directory. Each of the 11 supported QR formats has a dedicated crawlable landing page under `tools/<tool-name>/`, with unique titles and descriptions, canonical paths, Open Graph metadata, WebApplication and FAQPage structured data, helpful instructions, internal links and a deep link that opens the matching generator mode. Keep the deployed site's sitemap and canonical host aligned with the actual production domain before launch.

## Browser application package

The deployable application is in `browser/`. Its dependencies are bundled locally under `browser/vendor/`; it does not require runtime CDN access, a PHP server or a database.

Open `browser/index.html` through a static HTTP server for local testing. The repository root `index.html` forwards to this canonical browser package.

## Storage and privacy

- In a standalone browser tab, saved QR entries use that browser profile's local storage when available.
- In the authenticated Hub customer shell, saved entries synchronize through a nonce-bound parent bridge to encrypted, account-scoped Hub storage. Access is rechecked by Hub on every read/write.
- In anonymous Hub preview or other restricted opaque-origin contexts, saved entries use temporary in-memory storage and clear when the page is reloaded or closed. Preview cannot access customer records.
- Saving a Wi-Fi QR code stores its network name and password with the saved record. QRForge asks for explicit confirmation before saving and identifies the storage destination; avoid saving Wi-Fi credentials on shared devices.
- Static QR payload generation happens locally in the browser. QRForge does not claim that a QR destination is safe; verify destinations before sharing.

## Validation

Run `npm run check` with Node.js 22. This checks JavaScript syntax and the privacy/storage contract tests.

## Status

The browser package is being prepared for Hub's immutable-release deployment contract. It is not yet approved for a stable production release. See [Hub browser release notes](docs/HUB-BROWSER-RELEASE.md).
