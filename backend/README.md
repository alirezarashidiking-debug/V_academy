# V ACADEMY Backend v2 — API foundation

This is a separate API foundation, included with V5. The V5 course UI still uses local storage; this API is **not yet wired into the course UI**.

## Run locally
1. Install Node.js 20+.
2. In this directory: `npm install`
3. Copy `.env.example` to `.env` and set a unique admin username and password (16+ characters). Keep `.env` private. Set `ALLOW_REGISTRATION=true` only if you intend to open registration.
4. Load variables into your shell (or use your own env-file loader), then run `npm start`.
   - Linux/macOS: `export $(grep -v '^#' .env | xargs)` (simple values only) then `npm start`.
   - Windows PowerShell: set each variable in the environment, then `npm start`.
5. Open `tester.html` from a local static server (such as `python -m http.server 8000`) and set the API URL.

## API
- `GET /health`
- `POST /api/auth/register` — disabled by default; opt-in via `ALLOW_REGISTRATION=true`
- `POST /api/auth/login` — students: `{phone,password}`; admin: `{username,password}`
- `POST /api/auth/logout` — bearer token
- `GET /api/categories`, `GET /api/lessons`, `GET /api/lessons/:slug`, `GET /api/progress`, `PUT /api/progress/:slug` — student session
- `GET/POST /api/admin/categories`, `GET/POST/PUT/DELETE /api/admin/lessons` — admin session

## Security notes / limitations
- Passwords use bcrypt; session tokens are random, hashed before storage and time-limited. Logout revokes the current token.
- Admin bootstrap credentials are environment variables; no default password or plaintext admin JSON is used. Bootstrap happens only on an empty admin record; it does not silently reset an existing account.
- CORS is allow-list based; JSON input is capped; API routes are rate-limited; security headers and validation are applied.
- The SQLite database is powered by sql.js and atomically persisted to a file. This is suitable for a small prototype, not a high-concurrency or high-availability production service. The limiter is in-memory and does not work across multiple server instances.
- Use HTTPS behind a properly configured proxy in production, set a restrictive origin list, monitor logs, rotate credentials, back up data, and review security before accepting real students.
- Markdown content is returned as raw Markdown. A consuming client must render it with a vetted sanitizer (e.g. DOMPurify) and never trust raw HTML from lessons.
- Do not use real personal/student data until privacy, consent, retention and deletion requirements are addressed.
- No claim of cloud deployment, production security certification, Firebase integration, browser-side course synchronization or penetration testing is made.

Run `npm test` for basic validation tests.
