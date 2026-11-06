# BidCraft: current local baseline

## Identity and scope

Application source: commit `570ac820196eaf41f5fc1d238daa4d7f7369a4f0`. At verification, no tracked differences were reported in `src`, package manifests/lockfile or the inspected Svelte/Vite/TypeScript configurations. The workspace also contains uncommitted governance documents and pre-existing README edits and instruction-file deletions; this is not a clean-worktree certification.

Environment: Node v24.21.0, pnpm 11.21.0, local Linux environment, `pdftotext` available. Dependencies installed with `pnpm install --frozen-lockfile --ignore-scripts` (exit 0); no dependency upgrade. Checks were local, not against the historical remote deployment.

## Observed results

| Check | Result | Evidence |
|---|---|---|
| `pnpm check` | exit 0; 0 errors, 0 warnings | baseline job-2 |
| `pnpm test` | exit 0; 353 tests across 18 files passed | baseline job-2 |
| `pnpm build` | exit 0; Node adapter output | baseline job-2 |
| Public HTTP budget flow | exit 0; assertions below passed | baseline job-3 |

Build reported `node:sqlite` as an external dependency, an empty env chunk and plugin timing diagnostics. These did not fail the build. Successful startup and SQLite requests under the recorded Node runtime provide narrower runtime evidence, not compatibility with other Node versions.

The HTTP exercise started the built Node server on loopback with an ephemeral port and a temporary SQLite database. Its explicit child environment supplied no integration credentials. The server was terminated and disposable directory removed afterward. No send, parse, transcribe or speak endpoints were called.

1. GET collection: 200 and empty list.
2. POST fictional client and one item (quantity 2, unit price 1500 cents): 201.
3. GET created budget: 200; complete response matched the saved response, including item cents.
4. GET collection: exactly that budget.
5. POST quantity 0: 422 with code `QUANTITY_INVALID`; collection remained exactly unchanged afterward. Internal counters were not checked.
6. DELETE created budget: 200, `{"ok":true}`.
7. GET deleted budget: 404, with the response below.
8. GET collection: empty again.

Observed 404 body:

```json
{"code":"EXPORT_CLIENT_INVALID","message":"Revisá los datos del cliente antes de exportar."}
```

The HTTP status correctly indicates absence, but its code/message describe export-client validation instead. This is a reproducible mismatch between request context and error communication; no fix was attempted.

## Historical reconciliation

- `README.md` still describes an implementation-pending benchmark. Existing local edits were preserved; it was not rewritten in this unit.
- `EVIDENCE.md` records a previous static benchmark. It does not certify today's Node backend.
- `.ai/constitution.md` is explicitly historical; root `constitution.md` governs current work.
- Historical roadmap host/load measurements remain scoped to their recorded scenarios. Local passing checks do not revalidate the remote host, NaN capacity or past milestones.
- Fullstack task T5 status and its recorded wiring are inconsistent. Presence of code does not establish completion of every original criterion; no historical task was closed by inference.

## Limits

No browser interaction, visual/keyboard accessibility, browser PDF download, email delivery, NaN integrations, backup/restore, concurrency, authentication or remote deployment was verified. This public HTTP flow is not UI E2E coverage. No general completeness or production-readiness claim follows from it.

## Proposed next learning scenario

**An HTTP failure can have the right status and the wrong meaning.** Use the observed GET-after-delete 404 response to show why green tests do not establish correct error communication.

Proposed work unit, not yet approved for implementation: define the missing-budget error contract; reproduce this response in a public-route test; use agent implementation, Gentle AI/RDD review and Cortex QA to verify the scoped change and preservation of unrelated errors. Inspect shared error handling before deciding its exact edit surface. Do not expand into a wholesale error-system rewrite.

The finding is recorded here; no automatic follow-up issue or implementation task was created.
