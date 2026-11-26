# V ACADEMY V6 — Persian RTL Learning Workspace

A Persian, RTL-first educational workspace. The AI learning path is the primary implemented course. Other dashboard tracks may remain preview or Coming Soon; check `QA_REPORT.md` before assuming any feature is live.


## Start the course frontend
Open `index.html` in a modern browser. For local development:
```sh
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Start the backend
Requires Node.js 20+. See `backend/README.md`. Never use example credentials or real student data during development.

## Workspace contents
- `index.html`, `styles.css`, `app.js`: AI course frontend and local progress.
- `dashboard.html`, `dashboard.css`, `dashboard.js`: dashboard workspace.
- `backend/`: separate API foundation, tests, API tester and environment template.
- `PROJECT_REPAIR_PLAN.md`: prioritized issues, status and release criteria.
- `AI_AGENT_HANDOFF.md`: instructions for the next developer/AI, with explicit unknowns.
- `QA_REPORT.md`: verified vs unverified status.


## Storage and privacy
Course progress currently remains in browser local storage. It is not account-linked or cloud-synced. The backend is separate and not wired to the course frontend. Do not enter real personal/student information until privacy, consent, retention, deletion, security and deployment have been reviewed.


## Current release state
**Development workspace — not ready for public launch or real learner data.** This package includes a remediation plan and clearly marked owner-dependent unknowns. See the repair plan before adding features.

## Firebase + imported lesson content

See `FIREBASE_SETUP_FA.md`. Replace values in `firebase-config.js`, enable Anonymous Auth and Firestore, and publish the provided rules. Lesson content is imported from the more complete v2 lessons package; V6-authored lesson content and quizzes were removed.


## Firebase and Admin Studio

- Firebase web config is in `firebase-config.js`.
- Student progress sync uses anonymous Authentication and Firestore.
- Admin lesson CRUD interface: `admin.html`.
- Publish `firestore.rules` from Firebase Console and create an `admins/{UID}` record with `active: true` after creating the email/password admin account.
- Setup guide (Persian): `FIREBASE_SETUP_FA.md`.
- GitHub Pages workflow: `.github/workflows/pages.yml` (Settings → Pages → GitHub Actions).

## Student authentication

- `auth.html` provides email/password login and student registration.
- Google login is intentionally not present.
- `auth-gate.js` requires a signed-in Firebase account for the student pages and adds a sign-out control.
- Enable Email/Password provider in Firebase Authentication. Anonymous auth is no longer used.
