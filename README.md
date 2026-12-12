# AriaProof CLI & Accessibility CI Helper (`https://ariaproof.com`)

Zero-dependency CLI & CI/CD helper for AriaProof — rendered-DOM WCAG 2.2 AA & European Accessibility Act (EAA) scanner with VPAT 2.5 INT reports.

- **Website & Live App:** https://ariaproof.com
- **OpenAPI 3.1 Spec:** https://ariaproof.com/openapi.json
- **Health Endpoint:** https://ariaproof.com/healthz

## Quick Start (Zero Dependencies, Node >= 20)

```bash
git clone https://github.com/anthonymorey/ariaproof-cli.git
cd ariaproof-cli
node index.mjs --help
node index.mjs health
```

## Available Commands

| Command | Endpoint | Description |
| --- | --- | --- |
| `health` | `GET /healthz` | Check live AriaProof API health |
| `sandbox` | `POST /v1/auth/sandbox` | Provision an instant trial workspace & Bearer key |
| `audit` | `POST /v1/aria/audit` | Run a rendered-DOM WCAG 2.2 AA & EU EAA audit (pass --url https://example.com) |
| `attest` | `GET /v1/aria/attest` | Read 12-point manual accessibility attestation |

## CI/CD Accessibility Gate (No Overlay Widget Required)

Run rendered-DOM WCAG 2.2 AA & European Accessibility Act checks directly from your terminal or CI pipeline:

```bash
ARIAPROOF_API_KEY=ap_live_... node index.mjs audit --url https://yoursite.com
```

## Authentication

Set `ARIAPROOF_API_KEY` in your environment using the Bearer workspace key from **https://ariaproof.com** (or mint a trial sandbox key with `node index.mjs sandbox`).

## License

MIT
