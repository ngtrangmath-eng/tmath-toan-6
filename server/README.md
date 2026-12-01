# TMATH AI TUTOR

The hosted build combines the existing Vite client in `dist/client` with a Worker
in `dist/server/index.js`. The same Site ID and public audience are retained.
All existing labs, lessons, login routes, games and videos remain client assets.

Build: `npm run build`. Tests: `npm test`.

## Server configuration

Configure `OPENAI_API_KEY` as a **secret** through Sites runtime settings using the
OpenAI Developers secure setup flow. Never put it in Vite variables, HTML, Git,
the hosting manifest, client requests or browser storage.
`OPENAI_MODEL` is optional; the default is `gpt-6-luna`.

The `TMATH_AI_DB` D1 binding is provisioned through `.openai/hosting.json`.
The checked-in Drizzle migration creates only rotating, pseudonymous quota counters.
It does not store conversations, names, email addresses or student records.
After a secret change, redeploy the saved version to apply the environment revision.

Until a working key is configured, `/api/tutor/status` reports `configured:false`
and the UI uses the teacher knowledge index. “AI đang trực tuyến” appears only
after an actual successful Responses API reply, never merely from key presence.

## Retrieval and privacy

Server retrieval uses the published teacher lesson files, approved question bank,
solutions (only on explicit solution requests), assessment metadata and the nine
existing Studio entries. No model-supplied URL or source ID is trusted: citations
are intersected with actual retrieved records. Supplemental content is labeled.
The client separately reads the currently authorized curriculum, including edits.
Offline replies are clearly labeled lookup results, not simulated AI generation.

History is scoped to the current user and lesson/question in sessionStorage,
bounded to 30 messages and expires after 24 hours or tab closure. New Conversation
clears it. Only the last ten text turns, lesson ID and question ID go to the
server; provider requests use `store:false`. Email and phone patterns are redacted
before forwarding. No account name, class roster or student profile is forwarded.
Assessment mode disables tutoring. No teacher message is sent without the learner
clicking the report action while signed in.

Public AI requests require matching Origin and a trusted Site identity or edge IP,
are bounded in size and duration, and are limited to 4 per minute / 20 per day per
daily pseudonym and 300 per day Site-wide. Quota failure fails closed to lookup.
The arithmetic tool uses a bounded parser, with no eval, JavaScript or shell access.

## Database development

The initial migration was generated with the versions pinned in `db/package.json`.
For a schema change, install that isolated tooling with `npm install --prefix db`,
then run `npm --prefix db run generate`. Commit the new SQL and Drizzle metadata.
Never change an applied migration or create its tables during request handling.

## Verification limits

Unit tests cover retrieval, source allowlists, calculator arithmetic, request
validation, quota, provider errors, UI fallback and assessment lock. Passing
mocked tests does not verify a live API key or model access. Verify those with a
bounded live request after secure key setup; report any unverified connection.
