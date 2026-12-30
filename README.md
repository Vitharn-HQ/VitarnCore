# VitarnCore — educational project catalog dashboard

VitarnCore is a locally runnable concept dashboard for browsing a reconciled snapshot of 100 public Vitharn-HQ Labs repositories. It does not deploy, control, monitor or certify services. The existing private Vitharn website and unrelated organization repositories are not part of this project catalog.

## Static frontend (recommended)

Requires Node.js 18+ with npm. From the repository root:

```sh
cd code/frontend
npm ci
npm run dev
```

Visit http://127.0.0.1:3009. Browse, search, filter, and follow public repository links. No account, database, API or cloud service is required. Project status is "under review" until a separate project-specific review proves more. An unlinked concept is not an operational tool.

```sh
npm run build
npm run preview
```

Serve the generated `dist/` folder using a static web server. No fake CPU, memory, security, uptime, code-line or test-success figures are presented.

## Optional read-only local API

With Python 3.11+:

```sh
cd code/backend
python -m venv .venv
# Activate the environment for your OS, then:
python -m pip install -r requirements.txt
python main.py
```

The API listens on loopback port 8009, reads the same bundled catalog JSON, and exposes:
- GET /api/projects — the same 100-project metadata snapshot
- GET /api/projects/{id} — a single project; unknown IDs return 404
- GET /api/factory/stats — derived catalog counts; unmeasured metrics are null
- GET /api/system/status — status of this API process only
- GET /api/health — this API's health and project count

Optional frontend development mode: set `VITE_ENABLE_CATALOG_API=true` before starting Vite. The UI falls back to bundled metadata if the API is unavailable. API responses cannot replace the reviewed public source links. For deployed API use, configure an explicit same-origin API route and restrictive allowed origins; this prototype does not provide production authentication.

## Tests

From `code/backend` run `python -m unittest discover -s tests -v`. From `code/frontend` run `npm run build`. Testable scope: catalog count, unique entries, detail 404, metrics truthfulness, health, CORS, search/category filtering and offline static navigation.

## Known limitations

- The snapshot is manually refreshed when organization membership changes; it is not a live GitHub integration.
- Listed projects are educational concepts under assessment, not guaranteed to run or suitable for operational/medical/financial/security use.
- No source distribution, user accounts, payments, process management or network monitoring are implemented.
- Any live telemetry, service control, real source licensing, authentication and deployment workflows require their own design and validation before production.

