# V ACADEMY V6 — Repair & Completion Plan

This plan separates **verified code**, **implemented documentation/workspace fixes**, and **work requiring product-owner input**. Do not mark a task complete unless code has been changed and a test/evidence is recorded.

## Status key
- `[x]` Implemented or verified in this package
- `[ ]` Not yet implemented
- `[[AI_AGENT_FILL: ...]]` The next developer/AI must inspect the source, make a grounded decision, implement, and record evidence. Do not invent requirements.

## P0 — Blockers before real student data or public launch
- [x] Preserve the local-first course as a standalone experience and disclose its current storage behavior.
- [x] Preserve the API foundation, environment sample, and existing test suite.
- [ ] Connect frontend course state to authenticated backend progress endpoints (with offline/error fallback and conflict policy).
  - [[AI_AGENT_FILL: inspect app.js state schema and API routes; design a migration and sync strategy; specify merge behavior for local vs server records; implement; test logged-out, online, offline, expired-session and conflict cases. Do not silently discard local progress.]]
- [ ] Implement end-to-end account flow (registration policy, login, logout, session expiry, recovery plan).
  - [[AI_AGENT_FILL: decide recovery mechanism with owner; do not invent email/SMS provider or credentials.]]
- [ ] Validate deployment security: HTTPS/proxy, restrictive CORS, secrets, admin rotation, rate limiting, log handling, dependency audit.
  - [[AI_AGENT_FILL: deployment target, allowed production origin(s), proxy model, and secret-management choice are unknown; ask owner or leave deployment disabled.]]
- [ ] Privacy and data lifecycle: notice, consent if needed, data minimization, retention, deletion, export, incident handling.
  - [[AI_AGENT_FILL: jurisdiction, student age range, legal basis, retention period, and responsible organization require owner/legal confirmation. Never invent.]]
- [ ] Penetration test and abuse-case review before real accounts.
- [ ] Backup/restore drill for database and verification of recovery.

## P1 — Learning quality and product completeness
- [ ] Review AI course for correctness, level, learning objectives, source references, accessibility, and misconceptions.
  - [[AI_AGENT_FILL: course audience/age, expected prerequisite level, language style, and curriculum standards are not confirmed. Inspect content and propose edits for approval.]]
- [ ] Add practical capstone project with rubric, clear deliverables, and safe beginner scope.
- [ ] Expand formative checks and test coverage; add misconception-specific feedback where supported by answers.
- [ ] Add browser-based end-to-end tests for the complete learning flow.
- [ ] Establish accessibility review (keyboard, screen reader, contrast, zoom, reduced motion).

## P2 — Dashboard features (build only after core is stable)
- [ ] Courses: real course catalog and course status sourced from one authoritative model.
- [ ] Progress: live account-backed data, not preview analytics.
- [ ] Library: real curated resources with author/source/license metadata.
- [ ] Projects: working project submission/feedback flow or clearly labeled static showcase.
- [ ] Community: moderation, reporting, privacy and anti-abuse design before launch.
- [ ] Calendar: real event data and timezone handling.
- [ ] Achievements: verified completion criteria and server-backed state.
- [ ] Settings/help: implemented settings and support route or clearly marked unavailable.
  - [[AI_AGENT_FILL: decide each feature's requirements with owner; avoid shipping dead links or pretending preview cards are functional.]]

## P3 — Scalability and maintainability
- [ ] Evaluate moving SQL.js file persistence to a production database suited to concurrency (e.g. PostgreSQL) after deployment requirements are known.
- [ ] Replace per-process in-memory rate limiting if multi-instance deployment is needed.
- [ ] Add structured, privacy-aware logs and monitoring/alerting.
- [ ] Add API versioning, automated migration strategy, dependency update policy, and CI.
- [ ] Add content versioning and admin content preview/history.
- [ ] Add upload/media pipeline only after storage, size, access, retention, and malware scanning requirements are chosen.

## Verified checks from the supplied workspace
- Backend unit tests previously reported 9 passing (5 security + 4 learning tests). Re-run `npm test` in the backend directory to reproduce.
- Syntax checks were previously recorded for the main backend files and dashboard scripts.
- Full install, route integration, browser automation, deployment, load, restore, and penetration tests are not verified by this archive.

## Definition of done for release candidate
A release candidate must have: all P0 decisions resolved; frontend/API integration tests passing; automated browser smoke tests; tested backup/restore; security/privacy review; real deployment config (not example values); no misleading active buttons; and an owner-approved course-content review. Attach test output and deployment notes to `QA_REPORT.md`.
