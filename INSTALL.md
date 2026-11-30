# Installing Sauda

Detailed guides live under [`docs/`](docs/INDEX.md):

- [Local installation and first start](docs/userguide/04-installation/README.md)
- [Administrator and broker setup](docs/userguide/05-first-time-setup/README.md)
- [Ubuntu server with Nginx and HTTPS](docs/installation-guidelines/getting-started/ubuntu-server-installation.md)
- [Docker](DOCKER_README.md) and [docs/docker](docs/docker/README.md)
- [Optional gthread worker](docs/gthread/README.md)

## Local quick start

Install Git, Python 3.12 or newer and [uv](https://docs.astral.sh/uv/), then:

```bash
git clone https://github.com/AbhishekKansariwala/sauda.git
cd sauda
uv run app.py
```

`uv run` creates a virtual environment, installs the dependencies (including the
vendored `sdk/` and `saudascript-py/` packages) and starts Sauda at
http://127.0.0.1:5000. Create your administrator account, sign in and configure
your broker under **Broker Configuration**.

A fresh checkout writes `.env` with unique security keys on first start. Keep
`.env` together with the `db/` folder when you back up, upgrade or move an
installation: the keys encrypt data stored in the database.

To configure everything up front instead, copy `.sample.env` to `.env` and fill
in the broker and security settings before the first start.

### Without uv

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt    # run from the repository root
python app.py
```

## Safety settings worth turning on

Order Guard is off by default. Before running automated strategies against a
live account, consider setting these in `.env`:

```ini
ORDER_GUARD_MAX_ORDERS_PER_DAY='40'
ORDER_GUARD_MAX_DAILY_LOSS='5000'
ORDER_GUARD_SESSION_CHECK='warn'
```

See the README for what each one does.

## Frontend development

The repository ships a built frontend in `frontend/dist`, so Node.js is only
needed to change the UI. Use a Node version allowed by `frontend/package.json`:

```bash
cd frontend
npm ci
npm run dev        # Vite dev server on http://localhost:5173
npm run build      # rebuild frontend/dist
```

## Production

Use the Ubuntu or Docker guides. Gunicorn runs exactly one worker process
(eventlet by default, gthread optional); the development command above uses
plain threads.
