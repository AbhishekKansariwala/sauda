# sauda-script (vendored)

SaudaScript is the small trading language used for studies and strategies in
Sauda's charting terminal. This package holds the compiler, the browser engine,
the editor integration (CodeMirror) and the chart adapter; the server-side
engine that runs compiled strategies lives in `saudascript-py/`.

`src/` is the TypeScript source, `dist/` the build the app imports, and
`spec/errors.json` the catalogue of compiler messages. The language reference
used by Sauda's tooling is in `skills/saudascript/`.

Version 0.9.0. Apache-2.0: see `LICENSE`, `NOTICE` and, for the original
notices, `third_party/sauda-script/` and `NOTICE.md` at the repository root.
