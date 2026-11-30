# Sauda with Docker

One container runs the web app (port 5000) and the live market feed
(WebSocket, port 8765).

## Build and run

```bash
git clone https://github.com/AbhishekKansariwala/sauda.git
cd sauda
cp .sample.env .env        # optional: pre-fill broker keys and settings
docker compose up -d --build
```

Open http://127.0.0.1:5000 and create the administrator account.

Data lives in Docker volumes (database, logs, strategies, keys), so the
container can be rebuilt or upgraded without losing it.

## Everyday commands

```bash
docker compose logs -f sauda      # follow the logs
docker compose restart sauda      # restart
git pull && docker compose up -d --build   # upgrade
docker compose down               # stop (volumes are kept)
```

## Helper scripts

`install/docker-run.sh` (macOS/Linux) and `install/docker-run.bat` (Windows)
wrap the same steps and can generate `.env` for you. They expect an image named
`abhishekkansariwala/sauda:latest`; build it locally with
`docker build -t abhishekkansariwala/sauda:latest .` or publish your own and
edit the `IMAGE` line.

## Server installs

For a VPS with a domain and HTTPS, use `install/install-docker.sh` and read
[install/Docker-install-readme.md](install/Docker-install-readme.md). More
detail: [docs/docker](docs/docker/README.md).

## Help

Open an issue at https://github.com/AbhishekKansariwala/sauda/issues.
