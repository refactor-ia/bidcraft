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
- L5: Native review review-f3908b582459a373 (lenses readability+reliability, tier medium): one CRITICAL R3-001 — the synchronous FAB focus on valid submit blurred the still-mounted description input, re-tainting the reset descriptionTouched and showing a spurious error on reopen. Fixed as its own commit (setTimeout focus after dialog unmount); suite 366/366, svelte-check 0 after fix. Targeted validator approved the correction; acknowledgement burned (authority consumed). Six advisory (non-blocking) findings recorded below, no tasks created automatically:
  - R2-dialog-state-false-affordance (WARNING): nextAddDialogOpen exposes a 'submit, appended=false' branch handleAddItem never calls (early-return pattern instead).
  - R2-item-limit-dual-render (WARNING): itemLimitMessage rendered in two places (table hint + dialog field-error) without a comment noting the intentional dual placement.
  - R2-lost-invariant-ref (SUGGESTION): the removed INV-07 tag was not carried to the new focus line.
  - R2-settimeout-unexplained (SUGGESTION): the deferred focus in openAddDialog lacks a comment naming the timing constraint (dialog not yet in DOM).
  - R3-002 (WARNING): dialog uses the static open attribute, not showModal(): no focus trap, Esc only works while focus is inside the dialog.
  - R3-003 (WARNING): tests cover only the pure helper; no DOM-level test proves the T1 journey (button opens dialog, focus moves, Esc closes).
- L6: Maintainer reported the dialog "quedó raro" (screenshot, live 2026-12-04); diagnosis matched advisory R3-002: the static `open` attribute rendered a non-modal dialog (not centered, no backdrop). Fixed: `showModal()` with bind:this + onclose state sync (Esc native, focus trap, ::backdrop applies); the manual Escape keydown handler was removed. Suite 366/366, svelte-check 0, build OK. Advisory R3-002 resolved by this change.
- L7: Maintainer disliked the floating button + centered modal; requested a side menu. Synced design system (design/system.md + design/system.html from src/app.css) and produced 3 artboards under design/wu3-add-item-drawer/ (01 classic right drawer, 02 bottom sheet, 03 preview drawer), adversarially reviewed by Cortex (cortex-adversarial-tester): verdict 01 > 02 > 03 for the repeated-add job. Findings applied: form semantics + button types, aria-describedby/role=status wiring, ghost focus rings, sheet anchored to section width + max-height/dvh + real backdrop, preview overflow-wrap, row2 mobile collapse, eyebrow 12px, maxlength, reduced-motion collapse of all durations. Cross-cutting production requirements recorded (not mockup gaps): Enter loop, live confirmation after add, forced-colors fallback, post-submit state.
- L8: Implemented artboard 02-bottom-sheet (chosen by maintainer via canvas handoff): the dialog is now a bottom sheet anchored to the section width (45rem), bottom-4, centered with -translate-x-1/2, rounded-main, surface bg, upward fly (y:48), max-height 100dvh-2rem with overflow-y auto; header row with card-title + btn-icon close; fields in one row (1fr 7rem 9rem, collapsing below 560px); footer with Cancelar + submit. Native dialog/showModal kept (focus trap, Esc, ::backdrop). Verified: 366/366, svelte-check 0, build OK; dev server up at 127.0.0.1:3100 for canvas compare.
- L9: Maintainer accepted the bottom sheet visually ("ahora si quedo divino", live 2026-12-04); shipped as f51f4e1. WU3 closed: implemented, reviewed (review-f3908b582459a373, one bounded correction), and maintainer-accepted with the chosen artboard 02. Branch accumulated ~1272 lines (WU1+WU2+WU3+design docs); delivery shape still a maintainer decision.
