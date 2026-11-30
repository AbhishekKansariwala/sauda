# Security Policy

Sauda holds broker credentials and can place real orders, so security reports
are welcome and taken seriously.

## Supported versions

Only the latest commit on `main` receives fixes. Please update before reporting.

## Reporting a vulnerability

Do not open a public issue with exploit details.

1. Use GitHub's private vulnerability reporting: open
   https://github.com/AbhishekKansariwala/sauda/security/advisories/new
   ("Report a vulnerability").
2. If that is not available to you, open an issue at
   https://github.com/AbhishekKansariwala/sauda/issues titled
   "Security: request private contact" **without** technical details, and a
   private channel will be arranged.

Please include the affected component (REST API, WebSocket feed, a broker
plugin, the web UI, an installer), steps to reproduce, the impact you expect,
and a suggested fix if you have one.

You can expect an acknowledgement within a few days. Fixes are released as soon
as they are ready; with your permission you will be credited in the fix commit.

## Scope

In scope: authentication, session and API-key handling, CSRF/CORS/CSP, access
to broker credentials or tokens, order placement without authorisation, code
execution through strategies or uploads, and the installers' server hardening.

Out of scope: vulnerabilities in a broker's own API, attacks that need an
already-compromised host, and denial of service against an instance you
operate yourself.

## Running Sauda safely

- Keep `.env` and the `db/` folder private; they contain the keys that encrypt
  stored credentials.
- Expose Sauda to the internet only behind HTTPS (the Ubuntu and Docker
  installers set this up) and use a strong administrator password with TOTP.
- Rotate your Sauda API key if it may have leaked, and turn on Order Guard
  limits before running automated strategies on a live account.
