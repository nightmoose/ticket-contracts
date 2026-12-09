# Changelog

## Unreleased (remove retired selftest handler, 9 Dec 2026)

- Removed the unused `src/forge/selftest.ts` handler (the webtrigger module was already removed in PR #6).
- Updated `docs/dev-verification.md`.
- Added improved Marketplace listing copy draft in `docs/marketplace/listing-copy.md` (draft only; the listing submitted 26 Nov 2026 was not edited or resubmitted).
- Added production listing screenshots (`docs/marketplace/v220-*.png`) cut from the demo recordings, with sources and crop notes in `docs/marketplace/README.md`.
- The code and docs removal above was written with the Cursor agent CLI (model grok-4.7-low-fast) because Claude Code was capped; no separate review by another tool is planned. The listing copy and screenshots are docs and media prepared with ffmpeg and `scripts/crop_listing.py`.

## Unreleased (PR #10, 8 Dec 2026)

- Added `app.rovo` metadata to `manifest.yml` (required by Atlassian from 5 Jan 2027 for apps with `rovo:mcp`).
- Added a CI check that `app.rovo` is present.
- Added `docs/judge-setup.md`.
- Updated README status and added a "Credits and disclosures" section.
- Written with the Cursor agent CLI; see `docs/fallback-note.md`.
