# WU2 — The form after deleting the loaded budget

Epic E1: contrast domain/API evidence with a UI journey. Clusters C1/C3/C4.
Selected in live 2026-11-07 from a finding observed by the maintainer.

## Specs

- S1: Decision of the maintainer, verbatim: "Yo te diría que me gusta mas la 1 con un mensaje duro de que si borra cagó .... el usuario tiene la capacidad, con un aviso previo, de tomar una decisión como esta."
- S2: Behavior to implement: when the user deletes **the budget currently loaded in the form**, the UI warns BEFORE deleting (hard confirmation naming the consequence), and after a confirmed deletion the **entire form resets to empty** (client fields, items, `savedBudgetId`, dirty state). The deletion itself keeps returning success.
- S3: Deleting a budget that is NOT the one loaded in the form must not touch the form.
- S4: Finding this fixes (observed live 2026-11-06 by maintainer): `handleBudgetDeleted` (`src/routes/+page.svelte:664`) only shows the success toast; the loaded form keeps stale client data with `savedBudgetId` pointing at the deleted row, silently. No error was surfaced.
- S5: Scope: UI journey only. No API change; `BUDGET_NOT_FOUND` stays as the server-side safety net. No error-system rewrite.
- S6: Maintainer decision live 2026-11-07 (option 1, verbatim intent): after a confirmed deletion, the budget picker must explicitly show that the budget no longer exists — a positive post-delete notice naming the deleted budget (e.g. "Presupuesto PRES-XXXXXX eliminado."), not silent list refresh, and not a persisted phantom state across reloads.

## Tasks

- T1 [S1–S5] — RED test: a failing component/route-level test demonstrating the stale-form behavior per this spec.
- T2 [S1–S5] — implement: pre-delete confirmation when the target is the loaded budget; full form reset after confirmed deletion; success toast retained.
- T3 [S1–S5] — regression suite + svelte-check green; no other behavior changes.
- T4 [S6] — RED test then implement the explicit post-delete notice in the picker (names the deleted budget), per L4.

## Log

- L1: Maintainer selected WU2 in live 2026-11-07 after WU1 closed; chose option 1 (empty form) with a prior hard warning (S1).
- L4 (live 2026-11-07): QA criteria collision surfaced: reload after delete cannot 404 because nothing persists the deleted id; maintainer chose option 1 — explicit post-delete notice in the picker (S6, T4) — over persisted phantom state, which was rejected as recreating the dead state WU2 removes.
- L2: Slice boundary: WU1 + docs reached ~440 committed lines on feat/budget-not-found. WU2's commit ac95eb1 is its own review candidate (base: b339723), kept separate from the WU1 review which already burned on 742bf3a.
- L3: TDD evidence (worker, observed by parent): RED 6 failed -> GREEN 6 passed; full suite 361/361; svelte-check 0. Native review review-212883eed8dc37c6 approved with lenses risk+reliability, acknowledgement burned; one advisory WARNING R3-1 (reliability, page.test.ts: pure-function coverage because no DOM test environment is installed; a future jsdom/testing-library addition should convert it into a mounted-component test) recorded as a finding only, no task. Maintainer decided not to deploy to innit-test yet; deployment is deferred to live closing or later.
- L5: T4 (S6) implemented as 6ca4d22: RED 2 failed -> GREEN; suite 363/363, svelte-check 0 (observed by parent). Native review not re-run for this 92-line delta: assess reports medium/under_budget (reviewDue false); disclosed deviation per acceptance-criteria practice, pattern already reviewed at ac95eb1. Review-focus flags kept as findings: (a) an error hides a still-live notice by design, (b) page-level generic 'Presupuesto eliminado.' toast coexists with the picker notice; UX consolidation is a decision for the maintainer.
