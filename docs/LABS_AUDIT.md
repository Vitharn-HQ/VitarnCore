# VitarnCore audit — 2026-12-30

Base source: `8bbd7197955a1aca6c42137164ac0a54cf541133`. Review branch: `labs-audit-2026-12-30`.

## Original defects

- Claimed all 100 projects completed, 100% success, arbitrary code lines, CPU/memory, network speed and security status without measuring any.
- Backend listed only 10 records but claimed 100; frontend ignored fetched project props and used its own duplicate 10-record list.
- Missing `HTTPException` import produced a server exception instead of a 404 for an unknown project.
- No API outage feedback or response validation; unrestricted CORS with credentials and wildcard origins.
- Browsing required API fetches even though all information was static; the hardcoded service ports did not establish running services.

## Repairs

- Reconciled exactly 100 public Labs repo metadata entries from current organization inventory (excluding private main website and unrelated private repos), with stable IDs, actual public links and Under review status.
- Preserved earlier IDs 1–10 of existing project names; no invented running ports, timestamps, certification or operational controls.
- Frontend defaults to offline JSON, supports search, category filtering, responsive cards and direct source links. Optional monitored local API transport is explicit; outage falls back to the bundled catalog.
- Read-only API serves identical data; valid 404, local-only default bind and restricted CORS, counts derived from metadata. Unknown metrics remain null.
- Updated dependencies to tested pins; included npm lockfile.
- Replaced inaccurate README/abstract with actual setup, architecture, test commands and known limitations.

## Verification evidence

1. `npm run build` (Node 24.24.0, Vite 5.4.21) passed on the final repaired frontend, 2,602 transformed modules.
2. `PYTHONDONTWRITEBYTECODE=1 python -m unittest discover -s tests -v` from code/backend passed 5/5: 100 unique entries, known detail + missing 404, truthful counts, runtime scope, health and local CORS. FastAPI 0.141.1, Pydantic 2.13.4, HTTPX 0.28.1.
3. Actual isolated Chromium static build: displayed all 100 cards; exact project search and source link; restricted concept no source link; category filter/reset; 390px mobile no horizontal overflow; zero backend requests, external traffic and JavaScript page errors.
4. Actual optional local integration: Vite proxy on loopback 3009 and FastAPI on loopback 8009 returned HTTP 200 and displayed all 100 projects. Stopped API process deliberately; frontend recovered complete static catalog with a visible outage fallback. No JS errors; local processes terminated after tests.

## Limits

This is a functioning metadata catalog and read-only API prototype, not infrastructure command center, deployment automation, process monitoring, security product or evidence that every listed repo works. Review and merge approval are separate. No deployment or default branch changes were made.

