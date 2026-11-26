# AI / Developer Handoff — V ACADEMY V6

## Mission
Finish V ACADEMY V6 using the included codebase and `PROJECT_REPAIR_PLAN.md`. Prioritize working, tested core learning flow over adding new dashboard sections. Preserve the existing Persian RTL branding and supplied artwork unless a concrete bug requires change.

## Rules for unresolved information
- Anything marked `[[AI_AGENT_FILL: ...]]` is an explicit investigation task.
- Inspect the relevant source files and gather evidence before deciding.
- If the missing information is a product/legal/deployment decision, ask the project owner. Do not fabricate provider credentials, hosting, legal jurisdiction, student audience, policies, or acceptance criteria.
- Where waiting for owner input is unavoidable, implement safe defaults only if clearly documented, and keep the affected feature disabled.
- Never claim a feature, security check, integration, deployment, or test is complete unless it is implemented and verified.
- Do not remove or overwrite existing learner progress. Migrations must be reversible or include backups.

## Recommended order
1. Re-run existing backend tests and syntax checks; record the results.
2. Inspect frontend local progress schema in `app.js` and API contracts in `backend/src/server.js`.
3. Draft integration design: auth/session UX, local-to-server migration, offline mode, conflict resolution, sign-out behavior.
4. Implement API client and connect course progress only after the migration/conflict plan is approved or safe defaults are explicitly documented.
5. Add route and browser tests for registration/login/logout, lesson fetch, progress sync, session expiry, offline mode, and error states.
6. Audit dashboard navigation. Make working pages functional; clearly label unavailable sections and remove misleading interactions.
7. Review learning content and add a practical capstone with safe instructions, rubric, and feedback.
8. Review security/privacy/deployment checklist. Ask owner for missing decisions. Do not deploy or ingest real learner data before approvals.
9. Update `QA_REPORT.md`, `README.md`, and `PROJECT_REPAIR_PLAN.md` with evidence, not optimistic claims.

## Unknowns requiring owner confirmation
- [[AI_AGENT_FILL: target learner age/audience and prerequisite knowledge]]
- [[AI_AGENT_FILL: hosting provider, deployment URL, production allowed origins]]
- [[AI_AGENT_FILL: whether sign-up is open, invite-only, or manually provisioned]]
- [[AI_AGENT_FILL: account recovery channel/provider]]
- [[AI_AGENT_FILL: data retention, deletion/export requirements, privacy notice owner]]
- [[AI_AGENT_FILL: which dashboard sections are required for first launch]]
- [[AI_AGENT_FILL: course standards, desired depth, content reviewer]]

## Commands
Backend checks (Node.js 20+):
```sh
cd backend
npm install
npm test
node --check src/server.js
node --check src/db.js
node --check src/security.js
node --check src/learning.js
```
Run locally only with private, unique credentials and never commit `.env` or database files.
