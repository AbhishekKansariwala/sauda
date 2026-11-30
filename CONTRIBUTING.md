# Contributing to Sauda

Thanks for helping. Sauda is a self-hosted, broker-agnostic trading desk for
Indian markets, and contributions of every size are welcome: bug reports, fixes,
broker plugins, documentation and UI work.

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).
Questions and proposals go to [GitHub issues](https://github.com/AbhishekKansariwala/sauda/issues).

## Ground rules

- **One fix or one feature per pull request.** Small, focused PRs get reviewed
  quickly; mixed ones do not.
- **Never commit secrets**: `.env`, API keys, broker tokens, `db/` files, logs.
- **Orders are real money.** Anything on the order path needs tests, and a
  change in behaviour needs a clear note in the PR description.
- **No auto-trading by default.** New features that place or change orders must
  be opt-in.
- Read [docs/engineering-guide.md](docs/engineering-guide.md) before touching
  databases, threads, WebSockets or subprocesses: it records the invariants
  that are not visible from the code.

## Setting up

Requirements: Python 3.12+, [uv](https://docs.astral.sh/uv/), Git, and Node.js
(version per `frontend/package.json`) if you work on the UI.

```bash
git clone https://github.com/<you>/sauda.git
cd sauda
uv sync --dev                 # backend + dev tools, installs sdk/ and saudascript-py/
cp .sample.env .env           # optional; first start creates one otherwise
uv run app.py                 # http://127.0.0.1:5000
```

Frontend:

```bash
cd frontend
npm ci
npm run dev                   # http://localhost:5173, proxies API calls to Flask
```

## Tests

Backend:

```bash
uv run pytest test/test_order_guard.py -v        # a single suite
uv run pytest test/ -x -q                        # everything (slow; some suites need broker credentials)
```

The CI workflow (`.github/workflows/ci.yml`) lists the suites that run without
broker credentials. Add your new test file there.

Frontend:

```bash
cd frontend
npm run lint          # Biome
npx tsc -b            # type check
npm run test:run      # Vitest
npm run build         # production build into frontend/dist
```

`frontend/dist` is committed so that users can run Sauda without Node.js. If
your PR changes the UI, rebuild it and commit the result in the same PR.

## Style

- Python: `uv run ruff check` and `uv run ruff format` (line length 100).
- TypeScript/React: Biome (`npm run check` formats and fixes).
- Write comments that explain *why*; the code already says *what*.

## Adding a broker

Each broker is a plugin under `broker/<name>/`:

```
broker/<name>/
├── api/            auth_api.py, order_api.py, data.py, funds.py
├── database/       master_contract_db.py   (symbol master download)
├── mapping/        order_data.py, transform_data.py   (Sauda <-> broker formats)
├── streaming/      <name>_adapter.py        (live feed, optional)
└── plugin.json     display name, login method, capabilities
```

Start from a similar broker (for example `zerodha`, `dhan`, or one of the XTS
brokers) and follow [docs/broker-integration-guide.md](docs/broker-integration-guide.md)
and the detailed notes in [skills/broker-integration](skills/broker-integration/).
Symbols must use Sauda's symbol format ([docs/userguide/symbol-format](docs/userguide/symbol-format/)).

## Pull requests

1. Fork, create a branch from `main` (`fix/…`, `feat/…`, `docs/…`).
2. Make the change with tests, run the checks above.
3. Open the PR with: what changed, why, how you tested it, and screenshots for
   UI changes.

By contributing you agree that your contribution is licensed under the
[AGPL-3.0](License.md), the license of the project.
