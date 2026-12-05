# Roadmap: didactic run — scaling the nan budget app (3 stages)

Live-streamed didactic run: scale the `nan/` app from toy to sturdier while
teaching, in 3 stages. Coordination index only — a metadocument, never an
implementation issue. Approved revisions are appended; never rewritten.

## Objective

Define and verify a 3-stage didactic run (for a live YouTube/Twitch audience)
where each stage demonstrates a scaling outcome of the nan app, with measurable
success criteria, executed against the real app running on the remote host.

## Approved order (v1)

| Milestone | Work unit | Status | Readiness conditions |
|---|---|---|---|
| M1 — Didactic script verified over app running on remote host | U1.1 Define 3 stages with measurable scenarios | pending | Script approved by maintainer; each scenario has observable success criteria |
| M1 | U1.2 Blueprint of the scaled app | pending | Architecture target and per-stage introductions written |
| M1 | U1.3 Baseline running on remote host | done | Production build (adapter-node) serving on innit-test:3100 (systemd `nan-app`); tests 326 passed + svelte-check 0 errors on host; smoke: CRUD roundtrip (201/GET/PUT/DELETE/404), 422 QUANTITY_INVALID, parse SSE live, whisper live, kokoro live — all green. Evidence: URL http://192.168.200.6:3100, build from synced source (2026-10-17). Port 3000 was occupied by a pre-existing Docker container (efactura-gestor-app-1). PDF flow is client-side: browser check deferred to dry run. |
| M1 | U1.4 Script dry run | done | Dry run 2026-10-17 against http://192.168.200.6:3100. Whisper burst: 10/10 at 10 concurrent = 200; 30 concurrent = 10x200 + 20x502 → observed limit ≈10 concurrent (the controlled-explosion scene works as designed). SQLite: 20 concurrent valid writes = 20x201, all stored, cleanup 200. Invalid flood: 40/40 clean 422. Parse SSE, kokoro, CRUD re-verified. Findings recorded in v1.1 below. |
| M2 — undefined (stage 2) | — | not planned | Defined only after M1 closes |
| M3 — undefined (stage 3) | — | not planned | Defined only after M2 closes |

## Gates

- M1 complete only when: script approved by maintainer AND dry run green AND
  evidence recorded with URL and build identity.
- No unit is contribution-ready while any of its readiness conditions is
  unresolved; readiness is never announced with a pending decision.

## How to contribute

- Work units are executed ODD-style with feature tracking under `odd/tasks/`.
- Bugs and small tasks stay in the normal issue-first flow; do not force ODD
  treatment by size.
- Each work unit's full plan (scope, acceptance criteria, checks) lives in its
  own task/issue before being linked here.

## Out of flow

- App feature work unrelated to the didactic run (benchmark canonical docs,
  other participants' implementations) does not pass through this index.

## Not prioritized

- Stage 2 and stage 3 outcomes: ideas exist only as conversation; they stay
  here and never create issues automatically until the maintainer approves an
  M2/M3 milestone after M1 closes.

## Revisions

### v1 (approved by maintainer)

- Initial index. M1 approved with units U1.1–U1.4; M2/M3 explicitly not planned
  until M1 closes. No dates, no promised versions.
- Proposal marker: APPROVED-IN-CONVERSATION (live session, maintainer said "dale gas").

### v1.1 (dry-run findings, append-only)

- Finding 1 (E1 scene confirmed): whisper upstream limit ≈ 10 concurrent —
  10/10 at 10 concurrent succeeded; at 30 concurrent, 10 succeeded and 20 got
  502. This is the controlled explosion the maintainer designed for E1.
- Finding 2 (E2 fix target, deliberately NOT fixed now — it is the E2
  teaching moment): `GENERIC_ERROR_CODE = 'EXPORT_CLIENT_INVALID'` in
  `src/lib/server/http.ts` makes every upstream 502 (e.g. whisper rejection)
  surface the user-facing message "Revisá los datos del cliente antes de
  exportar." — a misleading degradation. E2 introduces typed upstream errors
  with accurate codes + retry/backoff.
- Finding 3: SQLite writes are clean under 20-way concurrency (no lost writes,
  no 5xx); the sync `node:sqlite` layer held. E2 scene may de-emphasize DB
  concurrency and focus on the NaN gateway.
- Evidence: all against http://192.168.200.6:3100, build from source synced
  2026-10-17, tests 326 passed + svelte-check 0 errors on host.

### v1.2 (E2 post-fix measurement, append-only)

- Gateway deployed (commits 851e446, 1185a3b, da0d1a7, c93e51a, 737ac7b on
  feat/nan-gateway): per-model semaphore (whisper=10 from E1), timeout, bounded
  transient-only retry with backoff, typed UPSTREAM_* error codes, per-IP rate
  limiting (env-tunable).
- Repeated E1 measurement (30x whisper burst, same 6s wav, same URL):
  BEFORE (E1): 10x200 + 20x502, misleading "Revisá los datos del cliente"
  message. AFTER: 30x200 — all 30 transcriptions correct, ~6s total (3 waves
  of 10), zero errors. The queue absorbed the excess instead of failing.
- Incident during deployment: a T4 wiring race left src/routes/api/transcribe/
  +server.ts empty and it was committed (30x405). Suite/svelte-check did not
  catch it (route modules untested); live smoke did. Fixed in 737ac7b; lesson:
  route-level smoke is part of verification.
- Rate limiter verified: 35 rapid parse requests → 30x422 + 5x429
  UPSTREAM_RATE_LIMITED (limit 30/min per IP).
- Tests: 353 passed (18 files), svelte-check 0 errors, locally and on host.


### v2 (approved constitution governance, append-only)

- Objective: establish governance for exclusively didactic, live-stream-only agentic development. No real users or production-readiness obligation. Earlier measurements remain historical evidence, not current certification.
- Proposal marker: APPROVED-IN-CONVERSATION — maintainer approved the constitution proposal and historical-document treatment ("si a todo").
- This revision adds only the governance unit below. It does not close, reapprove or reorder U1.1–U1.4, M2 or M3. Existing milestones require reconciliation before further execution.

| Milestone | Work unit | Status and readiness |
|---|---|---|
| Governance baseline established | [G1 — Current constitution](constitution.md) | See T1–T2 in the linked ODD task for status and evidence; scope approved, documentation only |

- Governing document: [root constitution](../../constitution.md). Its requirement to use ODD tasks also for small changes supersedes the earlier size-based exemption for future work.
- The local roadmap remains the coordination record; no remote index issue has been created or reconciled in this unit. Apply the Cortex roadmap skill when establishing that index, with an explicit delivery decision rather than inventing an issue reference.
- Not prioritized: previously unapproved stage outcomes and any additional feature, infrastructure or production-readiness work. No automatic follow-up issues.


### v3 (approved verifiable baseline, append-only)

- Proposal marker: APPROVED-IN-CONVERSATION — maintainer accepted the verifiable-baseline proposal with "dale".
- Objective: distinguish historical records from current evidence and select one justified learning scenario; no application fixes or remote integrations.

| Milestone | Work unit | Status and readiness |
|---|---|---|
| Current baseline characterized | [B1 — Verifiable baseline](baseline-verificable.md) | See T1–T3 for current evidence; local dependencies and disposable runtime are prerequisites for functional checks |

- This unit follows governance establishment; it does not complete or approve earlier M1–M3 units. Further behavior changes remain unprioritized until evidence supports a scoped proposal.


### v4 (approved learning-first organization, append-only)

- Proposal marker: APPROVED-IN-CONVERSATION — maintainer accepted cluster organization, E1 and preparation of WU1 with "si dale".
- Objective: teach how Juan directs agentic development at InnIT through coherent cases, not complete a production-readiness checklist. Application work and technical checks occur only during lives; outside-live authorization here covers planning documents only.
- This revision governs future learning-first sequencing. v1–v3 and their evidence remain historical records; no prior task or milestone is silently closed, revalidated or relabeled. Earlier M2/M3 are not approved by this revision.
- The off-live baseline is a disclosed antecedent, not a completed live episode. The next live must reconcile current state rather than inherit its results or pretend to discover them for the first time.

#### Cross-cutting domain clusters

| Cluster | Learning question |
|---|---|
| C1 — Context and contracts | How do we frame an understandable problem and explicit limits? |
| C2 — Delegation and control | What do agents execute, and which decisions remain human? |
| C3 — Verification and acceptance | What evidence supports accepting or rejecting a result? |
| C4 — Evolution and continuity | How do we preserve decisions and keep unrelated changes separate? |

Clusters classify learning; they are not sequential phases or separate mandatory queues. One unit may span clusters and lives. Epic labels group related outcomes; tasks such as testing and review remain inside their coherent work unit.

#### Approved order and readiness

| Result milestone / epic | Work unit | Readiness and status source |
|---|---|---|
| E1 — Accept results through evidence, not appearance | [WU1 — From symptom to contract](wu1-del-sintoma-al-contrato.md) | First prepared case. Plan and live-only tasks are in the linked document. Framing/reproduction may start in a live; implementation awaits reproduction, agreed error contract and narrow edit surfaces. |

E1 is approved as the learning direction, not authorization to execute every possible case. Only WU1 is prepared in detail. The selected case is a missing-budget HTTP response with an export-related error message, previously observed off-live.

### v6 (approved escalation-session follow-up, append-only)

- Proposal marker: APPROVED-IN-CONVERSATION — maintainer instructed in the live of 2026-11-06: create the follow-up and add it to the roadmap so it serves the learning mission in a later scaling session.
- WU1 closed its implementation path with BUDGET_NOT_FOUND; the broader audit of `GENERIC_ERROR_CODE` usage is deliberately NOT part of WU1.

| Result milestone / epic | Work unit | Condition and status source |
|---|---|---|
| E2 — Direct agents without expanding the problem | WU6 — One error contract, a whole-system audit (opción B de WU1) | Candidate for the future scaling session. Scope: audit every consumer of the generic `EXPORT_CLIENT_INVALID` (badRequestResponse 400, parse.ts:42 SSE, transcribe/speak 503-without-key, NUMBER_ERROR_CODE in budgets.ts:62, otros que la auditoría encuentre), give each a dedicated code in the one-code-one-message map, with the WU1 methodology (sintoma → contrato → RED/GREEN → review) and one human decision per consumed contract. Tracked in issue #2 plus the advisory WARNINGs of issue #1. |

- WU6 is a candidate, not a commitment: it is selected and scoped by the maintainer at a live closing; identifiers stay local planning labels plus their issue numbers.
- This revision changes no earlier statuses; v1–v5 records remain historical evidence.

### v7 (append-only, live 2026-11-07 findings)

- Proposal marker: APPROVED-IN-CONVERSATION — maintainer QA'd WU1/WU2 live and provided a new finding; asked to fit it into the roadmap.
- WU1 and WU2 are no longer candidates: both were implemented, reviewed and maintainer-accepted in live.

#### WU3 — implemented, reviewed and maintainer-accepted in live (2026-12-04)

Issue #3 resolved: the add-item form now lives in a native dialog opened from a floating button (maintainer chose the floating option over sticky/relocation). TDD: RED 3 -> GREEN; suite 366/366; svelte-check 0. Native review review-f3908b582459a373 (readability+reliability) found one CRITICAL (R3-001, focus-blur re-taint) fixed in a bounded correction and validated; acknowledgement burned. Six advisory findings recorded in odd/tasks/wu3-add-item-ux.md (L5) — including the non-modal dialog (no showModal()) and the absence of DOM-level tests — as follow-up candidates only, no automatic tasks. WU3 leaves the "not prioritized" table below.

#### Not prioritized — no automatic issues or implementation tasks

| Group | Candidate | Condition for considering it |
|---|---|---|
| E3 — Verify limits and recovery | WU4 — Failure of an external dependency | Approve the scenario and real external effects separately; earlier gateway measurements are historical examples only. |
| E3 — Verify limits and recovery | WU5 — Restore, not merely back up | Define a disposable restoration exercise and expected data before any execution. |

E2/E3 and WU2–WU5 are candidates, not commitments or contribution-ready work. Their identifiers are local planning labels, not remote issue numbers. Earlier infrastructure and scaling ideas remain unprioritized unless explicitly selected for learning.

#### Contribution and closure gates

- Follow root constitution.md and Cortex roadmap/maintainer skills. ODD tasks carry full scope and evidence; this index does not duplicate task completion state.
- Begin work only when the corresponding decision gates are satisfied and execution is occurring in a live. Plan approval outside a live does not waive this rule.
- Technical acceptance requires the agreed checks, review and human decision. Didactic closure may preserve an unresolved problem without claiming a verified implementation.
- At live closing, use the evidence to select or propose the next unit; do not automatically promote candidates or create issues.
- Local planning preparation: [roadmap planning work unit](roadmap-aprendizaje.md). No remote index, milestone, epic or PR was created by this revision. Creating the Cortex-style living index issue requires a separate publishing decision; until then this local document is the coordination record.


### v9 (correction of current state, live 2026-12-04)

- Proposal marker: CORRECTION — maintainer asked to close issue #3 and fix the roadmap's stale WU3/WU2 state. No new units claimed; earlier revisions stay as historical records.
- Issue #3 closed on GitHub (resolved by WU3). Correction of the v7 record's current reading: WU3's final shape is a **bottom sheet** (artboard 02 of design/wu3-add-item-drawer/), not the floating button recorded when v7 was written mid-iteration; commits f9037dd..f51f4e1 on feat/budget-not-found, review-f3908b582459a373 approved, maintainer accepted visually. WU3 is closed: not a candidate, not pending.
- WU2 is likewise closed (implemented, reviewed, maintainer-accepted in live 2026-11-07); removed from v7's not-prioritized table, which listed it in error.
- Open work: issue #2 (WU6 scaling session candidate) and issue #1 (WU1 review advisories). Delivery of the feat/budget-not-found branch (~1270 lines, WU1–WU3) and the innit-test deploy remain maintainer decisions.


### v5 (approved live environment access plan, append-only)

- Proposal marker: APPROVED-IN-CONVERSATION — maintainer chose "Vamos a hacerlo directo a innit-test y levantamos el tunel ssh" and requested written planning.
- Decision: remote application on innit-test, browser access through SSH forwarding to localhost. No additional public publication, certificate, DNS or Nginx Proxy Manager setup is planned.
- [Live environment plan](entorno-live.md) records the topology, illustrative tunnel command, unresolved host/port/runtime/data questions and live-only checks. Its P1 planning step is complete; execution tasks remain pending in that document.
- This is supporting preparation for the existing learning sequence, not a new epic or a mandatory audio dependency for WU1. No remote deployment or technical check was performed by this revision. No current host privacy or readiness is claimed.
- Live opening order: reconcile the environment and establish private localhost access as needed, then continue WU1. Delimit any actual Whisper/Kokoro requests separately; no email check is included.
- Earlier revisions and historical host measurements are preserved. This plan does not authorize execution outside a live or create remote issues.
