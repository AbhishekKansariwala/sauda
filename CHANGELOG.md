# Changelog

All notable changes to Sauda are recorded here.

## Unreleased

First release of Sauda.

- New product identity: Sauda, "your broker-agnostic trading desk for Indian
  markets", with a black-and-gold theme (dark by default), a new logo, favicon
  and PWA manifest.
- **Order Guard**: optional daily cap on live orders, daily max-loss stop and
  market-session checks (off, warn or block) in front of the live broker.
  Orders that only reduce or close a position are always allowed.
- The Python SDK (`sdk/`, `sauda_sdk`), the charting library
  (`frontend/vendor/sauda-charts`), the SaudaScript compiler
  (`frontend/vendor/sauda-script`) and engine (`saudascript-py/`) ship inside
  the repository.
- Every page footer links to the source code of the running instance
  (AGPL-3.0 section 13).
- Environment variables are prefixed `SAUDA_*`; the default database is
  `db/sauda.db`.
