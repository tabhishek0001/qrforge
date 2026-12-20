# QRForge Hub browser release preparation

## Canonical application

- The single deployable browser application lives in `browser/`.
- `browser/index.html` is the only declared entry point.
- Root `index.html` is a convenience redirect, not a second application build.
- UI and QR generation dependencies are bundled locally. No runtime CDN or remote font requests are required.
- The Hub browser manifest declares static mode and an empty capability list. No PHP, API, payment, email, analytics or server capability is requested.

## Restricted-origin storage

Hub embeds browser applications in an opaque-origin sandbox. QRForge uses three explicit storage modes:

- **Hub customer mode:** the iframe sends a narrow read/write message to its exact parent window. The parent accepts messages only from that iframe's opaque origin and a per-page random nonce, then calls the authenticated Hub endpoint with the Hub session and CSRF token. Hub rechecks current product entitlement on every operation.
- **Hub customer data at rest:** Hub stores the saved QR library per product and account, encrypted with AES-256-GCM. The product slug and user ID are authenticated as additional data. The service enforces 30 entries and a 64 KB total payload limit.
- **Preview / restricted mode:** no customer storage bridge is injected. QRForge uses disposable in-memory storage; preview data cannot read or overwrite customer records.
- **Standalone mode:** local storage is used when the browser permits it.

The Wi-Fi save confirmation remains mandatory before saved payload or form data is read and persisted. It identifies whether data is going to encrypted Hub account storage, local browser storage, or temporary memory.

The Hub storage implementation is in Hub PR #90. The current production rollout prerequisites were confirmed by the operator on 2026-12-12: migration `phase25_qrforge_customer_storage_migration` is applied and `HUB_APP_STORAGE_SECRET` is configured. The secret value must never be committed to this repository. A successful browser-level customer-storage smoke test is still required before treating persistence as production-verified.

## Bundled dependencies

- Bootstrap 5.3.3 CSS
- Font Awesome Free 6.7.2 CSS and WOFF2 fonts
- QR Code Generator JavaScript pinned to upstream commit `83b7e8fe3fddd3b0368dbafd6ce56995bd25e3c8`

See `browser/vendor/THIRD-PARTY-NOTICES.md` and `browser/vendor/licenses/`.

## Release gates still required

1. Run `npm run check` on the GitHub-hosted Ubuntu runner.
2. Add browser-level tests for all 11 payload formats, rendering, PNG/SVG export, responsive layout, storage-denied mode and Wi-Fi warning cancellation.
3. Inspect keyboard navigation, focus states, contrast and mobile layout.
4. Verify the browser package works with network access blocked.
5. Verify customer storage persists across reloads and devices, while preview remains disposable and isolated.
6. Publish a stable semantic version only after all checks pass.
7. Synchronize the exact stable tag to Hub in a reviewed PR. Do not create a Hub release snapshot from this development branch.
