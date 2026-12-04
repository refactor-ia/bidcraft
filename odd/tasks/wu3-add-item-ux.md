# WU3 — Add-item form accessibility (floating add button)

Epic E2: one change, a defensible scope. Clusters C1/C4.
Selected in live 2026-12-04 from issue #3 (maintainer report, live 2026-11-06).

## Specs

- S1: Finding this fixes (issue #3, verbatim intent from maintainer report): "Si te fijas las linas del presupuest cargadas quedan arriba del form donde cargo las lineas nuevas" — with a loaded budget (~50 rows), the "Agregar ítem" form renders below the items table, so every new item requires scrolling to the bottom.
- S2: Maintainer decision, live 2026-12-04 (option 3 of the offered scope): a floating add button that opens the add-item form in a dialog/modal from anywhere on the page.
- S3: Behavior to implement: a floating button (visible while the items section is relevant) opens a dialog containing the existing add-item form (same fields: Descripción, Cantidad, Precio unitario; same validation, same MAX_ITEMS limit message, same submit behavior). Adding an item from the dialog appends to the table and closes (or clearly confirms) the dialog. The inline form below the table is removed or superseded per implementation, without changing item add/remove/validation semantics.
- S4: Scope: UI journey only. No API change, no change to item validation rules, no change to streaming parse behavior (streamed items keep appending to the table as today).
- S5: Accessibility: the dialog must be operable with keyboard alone (open, type, submit, close/Esc), with focus management (focus moves into the dialog on open, returns to the floating button on close) and an accessible name for the button and dialog.

## Tasks

- T1 [S1–S5] — RED test: failing route/component test demonstrating that the add-item form is reachable without scrolling to the bottom (floating button + dialog open).
- T2 [S1–S5] — implement: floating add button + dialog hosting the add-item form; keyboard/focus behavior per S5.
- T3 [S1–S5] — regression suite + svelte-check green; no other behavior changes.

## Log

- L1: Issue #3 finding (live 2026-11-06), recorded in roadmap v7 as WU3's first concrete case.
- L2: Maintainer selected the floating-button approach (option 3) over sticky form (1) and relocating the form above the table (2), live 2026-12-04.
- L3: TDD evidence (parent, observed live 2026-12-04): RED 3 failed (nextAddDialogOpen undefined) -> GREEN; suite 366/366; svelte-check 0 errors 0 warnings; build OK. Floating button (fixed bottom-right) + native `<dialog>` hosting the same fields; submit-valid closes + returns focus to the FAB; Esc/Cancelar close; invalid submit stays open with inline errors. Item limit message kept under the table.
- L4: Slice boundary: feat/budget-not-found reached ~764 authored lines across 9 commits since main (WU1+WU2+WU3+docs). WU3's commit is its own review candidate; delivery shape (single PR vs chained) decided by maintainer when publishing.
