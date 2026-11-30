<p align="center">
  <img src="frontend/public/images/sauda-mark.svg" width="88" height="88" alt="Sauda">
</p>

<h1 align="center">Sauda</h1>

<p align="center"><b>Your broker-agnostic trading desk for Indian markets</b></p>

<p align="center">
  <a href="License.md"><img alt="License: AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-E9A23B?style=flat-square&labelColor=0A0A0A"></a>
  <img alt="Python 3.12+" src="https://img.shields.io/badge/python-3.12%2B-E9A23B?style=flat-square&labelColor=0A0A0A">
  <img alt="Self-hosted" src="https://img.shields.io/badge/self--hosted-yes-E9A23B?style=flat-square&labelColor=0A0A0A">
</p>

*Sauda* (सौदा) is Hindi for a deal, a trade. Sauda is a self-hosted trading
platform that puts one login, one REST API and one live market feed in front of
30+ Indian brokers, so your charts, scripts, alerts and strategies do not have
to care which broker you use. It runs on your own computer or server; your
broker keys never leave it.

Based on OpenAlgo, AGPL-3.0 — see NOTICE.md.

![Architecture](docs/architecture-diagram.svg)

## What you get

| Desk | Where | What it does |
| --- | --- | --- |
| Unified broker API | `/api/v1/` | One request shape for orders, positions, funds, quotes, depth, history and option chains on every broker. TradingView, Amibroker, ChartInk, Excel, Python and AI agents all talk to it. |
| Live feed | `ws://…:8765` | Normalised LTP, quote and market depth streamed from your broker. |
| Charting terminal | `/trading` | Chart-based trading with indicators, drawing tools and on-chart orders (built on the vendored `sauda-charts`). |
| Options & portfolio tools | `/tools` | Option chain, Greeks, OI tracker, max pain, vol surface, GEX, IV smile, straddles, strategy builder, portfolio and SIP backtesters. |
| Flow | `/flow` | No-code strategy canvas: triggers, indicators, conditions and orders as nodes. |
| Python strategies | `/python` | In-browser editor; scripts run on IST schedules as isolated processes. |
| SaudaScript | `/trading` | A small trading language for studies and strategies, compiled in the browser and run on the server. |
| Strategy module & RMS | `/strategy` | Multi-leg strategies with stops, targets, trailing and daily limits. |
| Scalping terminal | `/scalping` | Keyboard-driven index-option scalping. |
| Sandbox (analyzer) | everywhere | Rehearse anything against real market data with ₹1 crore of sandbox capital, realistic charges and auto square-off. |
| **Order Guard** | everywhere | New in Sauda: a daily order cap, a daily max-loss stop and market-hours checks in front of the live broker. See below. |
| Alerts | Telegram, WhatsApp, Slack, Discord | Order and price alerts on the channels you already use. |

### Order Guard

Automated strategies fail in predictable ways: a loop that re-enters every bar,
a webhook that fires twice, a script that keeps averaging into a losing trade.
Order Guard is a safety net in front of the live broker, configured in `.env`
and **off until you turn it on**:

```ini
ORDER_GUARD_MAX_ORDERS_PER_DAY='40'   # cap on new live orders per IST day
ORDER_GUARD_MAX_DAILY_LOSS='5000'     # ₹; stop new positions once day P&L <= -5000
ORDER_GUARD_SESSION_CHECK='warn'      # off | warn | block orders sent while the exchange is closed
```

- Once a limit is hit, orders that would **add** exposure are refused with a
  clear message for the rest of the day. Orders that only **reduce or close** a
  position still go through, so you are never locked into a trade.
- The session check uses Sauda's exchange calendar (NSE/BSE/MCX holidays,
  special sessions and per-exchange timings). Use `warn` if you place
  after-market orders.
- It covers place, smart, basket, split and options orders sent through the API,
  the UI, Flow and the scalping terminal. It never places, modifies or cancels
  anything by itself, and sandbox orders are never counted or blocked.
- A refused order gets HTTP 403 with a message naming the limit; warnings (for example an order sent outside market hours in `warn` mode) are returned in the order response under `warnings`.

## Supported brokers

5paisa (Standard and XTS), Alice Blue, Angel One, Arrow, CompositEdge,
Definedge, Delta Exchange, Dhan (live and sandbox), Firstock, Flattrade, Fyers,
Groww, HDFC Securities, HDFC Sky, IBulls, IIFL, IIFL Capital, IndMoney,
JainamXTS, Kotak Neo, Motilal Oswal, mStock, Nubra, Nuvama, Paytm Money,
Pocketful, RMoney, Rupeezy, Sahi, Samco, Shoonya (Finvasia), Tradejini,
TradeSmart, Upstox, Wisdom Capital, Zebu and Zerodha.

Every plugin speaks the same API shapes. Exchange coverage, login method,
market-data entitlement and optional features such as GTT still depend on the
broker and your account.

## Quick start

Requirements: Python 3.12+, [uv](https://docs.astral.sh/uv/), Git. About 2 GB
RAM and 1 GB disk.

```bash
git clone https://github.com/AbhishekKansariwala/sauda.git
cd sauda
uv run app.py
```

Open http://127.0.0.1:5000, create the administrator account, then add your
broker under **Broker Configuration**. On first start Sauda writes a `.env` with
fresh security keys; to keep the broker settings in `.env` instead, copy
`.sample.env` to `.env` and fill it in before starting.

- Full installation guide: [INSTALL.md](INSTALL.md)
- Docker: [DOCKER_README.md](DOCKER_README.md)
- Ubuntu server with Nginx and HTTPS: [docs/installation-guidelines](docs/installation-guidelines/getting-started/ubuntu-server-installation.md)

## Using the API

```python
# pip install -e ./sdk   (the Python SDK ships in this repository)
from sauda_sdk import api

client = api(api_key="your-sauda-api-key", host="http://127.0.0.1:5000")
client.placeorder(strategy="demo", symbol="SBIN", exchange="NSE",
                  action="BUY", quantity=1, price_type="MARKET", product="MIS")
```

Every endpoint is documented in [docs/api](docs/api/), and ready-made Bruno and
Postman collections live in [collections/](collections/).

## Project layout

```
app.py              Flask app entry point
blueprints/         web routes and UI APIs
restx_api/          the public REST API (/api/v1)
services/           order, data, risk and Order Guard logic
broker/<name>/      one plugin per broker
websocket_proxy/    the live feed server
database/           SQLite models (db/sauda.db by default)
frontend/           React 19 + Vite app (frontend/dist is committed)
frontend/vendor/    vendored sauda-charts and sauda-script packages
sdk/                vendored Python SDK (sauda_sdk)
saudascript-py/     server-side SaudaScript engine
docs/               user guide, API reference, design notes
```

## Development

```bash
uv sync --dev
uv run pytest test/test_order_guard.py      # one suite; see CONTRIBUTING.md for the rest

cd frontend
npm ci
npm run dev           # http://localhost:5173, proxies to the Flask app
npm run test:run && npm run lint && npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/engineering-guide.md](docs/engineering-guide.md).

## Disclaimer

Sauda is software, not investment advice. Trading in securities and derivatives
involves risk of loss. Test strategies in the sandbox first, and check that your
use of automated orders complies with your broker's terms and the applicable
exchange and SEBI rules. Order Guard is a convenience, not a guarantee.

## Support

Questions, bugs and ideas: [GitHub issues](https://github.com/AbhishekKansariwala/sauda/issues).
Security reports: see [SECURITY.md](SECURITY.md).

## License

Sauda is free software under the [GNU AGPL-3.0](License.md). If you run a
modified version for other people over a network, you must offer them its
source code. Third-party components and their licenses are listed in
[NOTICE.md](NOTICE.md).

© 2026 Abhishek Kansariwala
