# Work unit: verifiable didactic baseline

Reconcile the current checkout with historical records and select one learning scenario.
Diagnostic scope only: no application fixes, production claims, remote deployment or external integration calls.

## Specs

- S1: Approved proposal: “Reconciliar repositorio y registros. Contrastar código, README, roadmap y tareas históricas. Marcar qué sigue vigente, qué es histórico y qué todavía no comprobamos, sin reabrir todo automáticamente.”
- S2: “Comprobar la línea base. Ejecutar check, tests y build; después recorrer un flujo representativo con datos inventados. Cualquier envío de correo se delimita por separado porque produce un efecto real.”
- S3: “Elegir el primer escenario didáctico. A partir de los resultados, seleccionar un problema que permita mostrar el ciclo completo: planteo → delegación → evidencia → revisión → decisión.”
- S4: “No arrancaría agregando usuarios, autenticación ni infraestructura.” User authorization: “dale”.

## Tasks

- T1 [S1] — read-only exploration: reconcile historical claims with current source; status: done; commit: not requested.
- T2 [S2] — inline checks: establish dependencies, run check/tests/build, execute a disposable public CRUD scenario if prerequisites permit; status: done; commit: not requested.
- T3 [S1–S4] — documentary synthesis and Cortex evidence assessment: record results, limitations and one proposed next unit; status: done; commit: not requested.

## Log

- L1: User accepted the baseline proposal with “dale”. No external email, NaN calls or remote-host verification are authorized in this unit.
- L2: Read-only exploration found README still describing implementation as pending; EVIDENCE.md documents an earlier static benchmark while source uses adapter-node and SQLite. Historical roadmap measurements are not current verification. Fullstack task T5 checkbox and recorded wiring disagree; no historical task was marked complete by inference.
- L3: Runtime observed: Node v24.21.0, pnpm 11.21.0, pdftotext available; node_modules initially absent. Frozen install without scripts succeeded. Existing user changes and constitution review worktree preserved.
- L4: check exited 0 (no errors/warnings), test exited 0 (353 tests / 18 files), build exited 0. Public HTTP smoke on built server with disposable SQLite exited 0: create, exact retrieval, invalid quantity rejected without changing public collection, delete, 404 and empty final list. No UI/browser or integration requests.
- L5: Recorded current evidence, reconciliation and limits in [baseline report](../baseline-verificable.md). GET after deletion returned 404 but code EXPORT_CLIENT_INVALID and export-related message. Proposed as next learning scenario; no behavioral fix or follow-up implementation task authorized.
- L6: Cortex evidence auditor assessed S1–S4 with no critical gap for the bounded conclusions; this was evidence assessment, not independent rerun or native review. No implementation-path cause is claimed for the observed mismatch. No application source changed; no native implementation review or independent reviewer verdict is claimed for this diagnostic unit.
