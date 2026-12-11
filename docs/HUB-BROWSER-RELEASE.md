# QRForge Hub browser release preparation

## Canonical application

- The single deployable browser application lives in `browser/`.
- `browser/index.html` is the only declared entry point.
- Root `index.html` is a convenience redirect, not a second application build.
- UI and QR generation dependencies are bundled locally. No runtime CDN or remote font requests are required.
- The Hub browser manifest declares static mode and an empty capability list. No PHP, API, payment, email, analytics or server capability is requested.

## Restricted-origin storage

Hub embeds browser applications in an opaque-origin sandbox. QRForge first probes browser local storage. If the browser denies access, it uses an in-memory adapter and displays a visible notice explaining that saved entries are cleared on reload or close. This prevents a storage exception from breaking the studio and avoids sharing preview data with the normal product origin.

The Wi-Fi save confirmation remains mandatory before the saved payload or form data is read and persisted. It explicitly describes whether data will be stored persistently in local storage or temporarily in memory.

## Bundled dependencies

- Bootstrap 5.3.3 CSS
- Font Awesome Free 6.7.2 CSS and WOFF2 fonts
- QR Code Generator JavaScript pinned to upstream commit `83b7e8fe3fddd3b0368dbafd6ce56995bd25e3c8`

See `browser/vendor/THIRD-PARTY-NOTICES.md` and `browser/vendor/licenses/`.

## Release gates still required

1. Run `npm run check` on the Windows self-hosted runner.
2. Add browser-level tests for all 11 payload formats, rendering, PNG/SVG export, responsive layout, storage-denied mode and Wi-Fi warning cancellation.
3. Inspect keyboard navigation, focus states, contrast and mobile layout.
4. Verify the browser package works with network access blocked.
5. Publish a stable semantic version only after all checks pass.
6. Synchronize the exact stable tag to Hub in a reviewed PR. Do not create a Hub release snapshot from this development branch.
