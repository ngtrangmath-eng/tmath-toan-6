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

## Shared school administration

The production Sites and GitHub Pages builds use `src/data/shared.ts` and the
same `/api/school` service. The browser-only `LocalApi` remains available for
local development and its existing business rules run on the server through a
build-only content adapter. Neither the account database nor bootstrap account
is bundled into browser assets. An unavailable server produces a visible error;
the production client does not silently switch to a different local database.

`school_state` stores bounded JSON fragments. `school_revision` serializes each
state mutation with a compare-and-swap writer ID; all dependent writes use the
same guarded D1 batch. Conflicting requests reload and retry, including requests
handled by different Worker isolates. The implementation follows Cloudflare's
[transactional D1 batch contract](https://developers.cloudflare.com/d1/worker-api/d1-database/#batch).
Fragmenting state avoids the
[D1 row/string limit](https://developers.cloudflare.com/d1/platform/limits/).
This adapter is intended for a school deployment, with a bounded state load and
bounded requests; large archives should be exported before increasing scope.

Only method names in `school-methods.json` are callable. Each method still checks
its role and resource ownership. Progress patches cannot change their owning
student or forge completion dates. Teachers lose access to a class after its
owner is changed. Account/class/role changes invalidate affected sessions. A
student may keep up to five device sessions; changing a password revokes the
other sessions. Public game sessions have separate opaque keys and expire.

Configure runtime values through Sites, never source control:

- `TMATH_ALLOWED_ORIGINS`: exact comma-separated browser origins (GitHub Pages
  and this Site). CORS is an additional boundary; server-side authorization is
  required for every private operation.
- `TMATH_OWNER_EMAIL`: trusted Sites identity allowed to initialize a system
  without a configured bootstrap account.
- `TMATH_BOOTSTRAP_ACCOUNT`: canonical initial admin record with a salted PBKDF2
  password hash, not a plaintext password. Used only for an empty school DB.
  It must require a password change before any protected management operation.

The bootstrap password is generated once and delivered as a private local file,
kept outside the Git-tracked source. Administrators choose their own replacement
password on first login. Passwords, authorization headers and request bodies are
never logged by the school service. Public registration always creates a student
and requires the existing guardian-consent acknowledgement.

Existing browser data is preserved. An administrator may download the old local
DB as a TMath backup, preview the import and explicitly confirm it. The import
keeps account IDs, existing password hashes, class membership and learning
records; it reports username/ID conflicts without overwriting cloud records.
Old local admins are imported as teachers, not cloud administrators. Duplicate
display student codes are reassigned and reported in the preview. Sessions from
backups are never imported. Export and restore remain admin-only; restore must
retain the active current administrator and a safety copy of the prior state.
There is no automatic daily backup job configured.


## Browser registration migration

`importLegacyStudents` accepts at most 20 validated existing student registrations per call. It allocates new globally unique IDs and student codes, copies only the supported credential/profile fields, and never imports staff roles, classes, sessions, or arbitrary client state. Credential fingerprints make a repeated transfer idempotent even after a password change; username conflicts do not overwrite the existing account. The client leaves the original local database intact, including its learning records, and reports conflicts on the login page. Old devices must revisit the updated website to send their registrations.

A verified existing owner account may be migrated using the secret runtime bootstrap record with `mustChangePassword:false` to preserve the owner's self-chosen password. Generated temporary bootstrap credentials must use `mustChangePassword:true`. Neither record is committed or included in the deployment archive.
