# sauda-charts (vendored)

The canvas charting engine behind Sauda's charting terminal (`/trading`):
candles and other chart types, indicators, drawing tools, on-chart trading,
workspaces and a widget layer with toolbar and dialogs. Dependency-free; the
app imports it as `sauda-charts` (and sub-paths such as `sauda-charts/widget`)
through a `file:` dependency in `frontend/package.json`.

Only the prebuilt ES modules and type declarations in `dist/` are kept here.
Version 2.7.5. Apache-2.0: see `LICENSE`, `NOTICE` and, for the original
notices, `third_party/sauda-charts/` and `NOTICE.md` at the repository root.
