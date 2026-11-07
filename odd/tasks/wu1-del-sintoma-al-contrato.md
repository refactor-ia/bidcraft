# WU1 — From symptom to contract

Epic E1: accept results through evidence, not appearance. Clusters: C1, C2, C3;
C4 supports continuity. Prepared outside the live; execution has not started.

For the next live, start with the [innit-test / SSH environment plan](entorno-live.md).
Its remote access decisions support this unit; successful audio integration is not
required to investigate the HTTP lookup error.

## Specs

- S1: Approved scenario: “Caso candidato para WU1: el presupuesto inexistente que devuelve 404 con un mensaje de validación de exportación. Ya tenemos un antecedente concreto, pero durante el live mostramos su procedencia y comprobamos el escenario; no fingimos descubrirlo por primera vez.”
- S2: Approved learning outcome: “Trabajar un comportamiento concreto: delimitar lo esperado, delegar una solución y contrastarla con pruebas, revisión y QA.”
- S3: Scope boundary: “Solo planificación: no ejecuto la app, no hago pruebas ni creo issues o cambios de implementación.” Execution is reserved for a live, per the constitution; this plan is not permission to run it now.
- S4: The unit must demonstrate problem framing, bounded agent autonomy, proportionate evidence and Juan's acceptance. It may close didactically with an unresolved problem without claiming technical success.

## Tasks

- T1 [S1, S3] — live opening: reconcile current source and prior evidence; reproduce the missing-budget public response with disposable state; done (live 2026-11-06, see L3).
- T2 [S1, S2, S4] — contract decision: agree the expected status, code and message; identify behavior to preserve and narrow allowed edit surfaces; done (option A, see L4).
- T3 [S2, S4] — bounded agent implementation: observe a failing public-interface test for the agreed rule, implement the scoped correction and run applicable regression checks; done (RED/GREEN, 355/355, commit 742bf3a).
- T4 [S2, S4] — review and QA: Gentle AI reviewers/RDD plus Cortex QA/test; functional checks proportional to the actual affected surface; done (approved native review, acknowledged; see L6).
- T5 [S1–S4] — human decision and live closing: accept technically or close didactically, record evidence and limits, propose rather than automatically create follow-up work; done (accepted live 2026-11-07, see L7).

## Learning question

How do we distinguish a technically plausible response from a correct contract, and direct agents toward a verifiable correction without reading every line?

The deliverable is one coherent case from symptom to decision. Tests, implementation and review are tasks of this unit, not separate units or episodes. It may span several lives.

## Known antecedent, not a new live discovery

The [off-live baseline report](../baseline-verificable.md) records GET after deleting a fictional budget returning HTTP 404 with:

```json
{"code":"EXPORT_CLIENT_INVALID","message":"Revisá los datos del cliente antes de exportar."}
```

That was observed outside a live, contrary to the intended project workflow. Disclose its provenance. Its recorded source is commit `570ac820196eaf41f5fc1d238daa4d7f7369a4f0`; it is not proof of the state at the future live.

## Entry conditions and decision gates

- Execution starts only during a live with Juan directing the work.
- Confirm the actual version and relevant uncommitted changes; preserve unrelated work.
- Use fictional disposable data and an isolated database. No mail, NaN, remote deployment or real-user data is needed.
- Reproduce the response before treating it as a current defect. If it changed, report that and decide whether this case still teaches the intended lesson; do not manufacture a failure.
- The exact replacement code/message and missing-versus-invalid identifier behavior remain decisions for T2. The plan is prepared for framing and reproduction, not yet contribution-ready for implementation.
- Before delegating a writer, identify narrow repository-relative allowed edit surfaces from the actual call path. No blanket permission to rewrite shared errors.

## Scope and exclusions

In scope: the missing-budget lookup response, its agreed contract, focused public-interface evidence, any strictly necessary local change, and applicable documentation/help updates.

Out of scope: a wholesale error-system rewrite, unrelated endpoint changes, new infrastructure, authentication, users, deployment, provider calls or unrequested refactors. If a shared helper is involved, identify its consumers and preserve their contracts; broaden scope only through Juan's decision.

## Technical acceptance criteria

1. Juan approves the lookup error contract before implementation.
2. A public-interface test demonstrates the original discrepancy, then passes against the correction. Assert the agreed HTTP status and complete error response.
3. A successful lookup still returns its saved fictional budget unchanged. A rejected missing-budget lookup does not mutate the publicly observable saved data.
4. If shared code changes, verify affected existing contracts with focused regression coverage and applicable differential checks; do not assume they are unchanged.
5. Run relevant checks against the exact candidate. Report commands, outcomes and omissions rather than inheriting historical green results.
6. Complete agreed Gentle AI/RDD review and Cortex QA/test. Native consent and review authority remain binding. If the provider omits reviewer lenses for a low-risk candidate, disclose that rather than claiming independent review occurred; resolve any mismatch with the agreed review requirement explicitly.
7. Juan accepts the evidence. If any required criterion remains unproved, do not label the implementation verified.

## Didactic simplifications and alternative closure

A public HTTP scenario with disposable SQLite may replace a full UI journey when it answers the agreed question. Explain that this does not establish UI copy, browser behavior, PDF correctness, integration behavior or production readiness.

If time, tooling or evidence is insufficient, close the live with the reproduced observation, hypothesis, attempted work and open limits. Record what remains without presenting a fix as accepted or creating follow-up tasks automatically. No off-stream implementation is implied.

## Presentation prompts

- What did we actually observe, and what are we only assuming?
- What does the agent need to know, and what is it not authorized to change?
- Which check answers which question? Why is an agent's summary not enough?
- What makes Juan accept, reject or defer the result?

## Log

- L1: User accepted preparation of WU1 with "si dale"; implementation and app checks remain reserved for lives.
- L2: No application execution or technical acceptance evidence was produced while preparing this plan.
- L3 (live 2026-11-06): T1 reproduced in live against the innit-test deployment: created disposable budget id 22 (PRES-990001), GET 200, DELETE 200, then GET returned 404 with `{"code":"EXPORT_CLIENT_INVALID","message":"Revisá los datos del cliente antes de exportar."}`; GET of an invented id reproduced the same body. List returned to empty count; no unrelated writes.
- L4 (live 2026-11-06): T2 contract decided by maintainer: option A, scoped to the lookup path only. Expected contract: 404 with `{"code":"BUDGET_NOT_FOUND","message":"El presupuesto PRES-XXXXXX no existe o fue eliminado."}` (message interpolates the requested budget number). Validation 422s keep `EXPORT_CLIENT_INVALID`. Broader audit of the generic error code is recorded as a finding only; no automatic task.
- L5 (live 2026-11-06): Gentle AI review finding R3-001 (CRITICAL, reliability): the implementation shipped a fixed message without the identifier the recorded contract interpolates. Correction accepted: `notFoundResponse(identifier)` interpolates the requested id from the URL (the PRES number of a missing budget is unknowable), message form "El presupuesto <id> no existe o fue eliminado." Callers in `[id]/+server.ts` and `[id]/send/+server.ts` pass the requested id; lookup tests pin the interpolated wording.
- L6 (live 2026-11-07): Native review completed and approved. First lineage review-c310102e6bfea2a3 ended correction_required on R3-001; bounded 30-line correction applied, committed by amend (742bf3a), provider-directed recover to review-5ef4108ab48db92b (disposition scope_changed, maintainer-approved); successor lineage approved with lenses risk+reliability and its acknowledgement burned. Advisory WARNINGs R1-001 (risk, http.ts 30-35) and R3-001 (reliability, lookup test) are recorded as findings-only for later work; no automatic tasks. Suite 355/355, svelte-check 0 errors throughout.
- L7 (live 2026-11-07): T5 technical acceptance by maintainer: browser DevTools fetch on the deployed innit-test build returned 404 `{"code":"BUDGET_NOT_FOUND","message":"El presupuesto 9999999 no existe o fue eliminado."}`, matching the agreed contract. Dictation verified by maintainer earlier in the live (L4 environment fix). New UI findings (form keeps loaded client data after deleting the loaded budget; silent stale state instead of an error) recorded as findings-for-WU2, no automatic tasks.
