## Unreleased (judges/unlicensed-copy, 8 Dec 2026)

- Added app.rovo metadata to manifest.yml for the judges copy (required by Atlassian from 5 Jan 2027 for apps with rovo:mcp); same block as main (PR #10).
- Brought scripts/validate-manifest.cjs up to the main branch version so CI accepts app.rovo.
- Written with the Cursor agent CLI (model grok-4.7-low-fast) because Claude Code was at its usage limit until 11 Dec 2026. No Claude Code review of other-tool work, per the repository rule; documented here instead.
