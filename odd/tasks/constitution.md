# Work unit: establish the BidCraft constitution

Approved governance baseline for the didactic project. Documentation only;
no application behavior, deployment, or historical milestone closure is authorized here.

## Specs

- S1: User approved the proposed constitution and historical-document treatment: “si a todo”. Root `constitution.md` is the current authority; `.ai/constitution.md` remains benchmark history.
- S2: “nadie va a usar este sistema en producción, nadie real. Es un proyecto netamente acotado a fines didacticos”. “nosotros vamos a trabjar solamente en los lives este proyecto”.
- S3: “Siempre vamos a trabajar con ODD como tareas, siempre vamos a usar roadmaps (usando la skill de cortex para esto), siempre las revisiones las vamos a hacer con los reviewers de gentle-ai, mas RDD y además usando cortex qa/test. Todo el manejo de PR's, issues, etc vamos a apoyarnos en las skills de cortex para maintainers.”
- S4: “Los roadmaps vas a ver que usan las tareas ODD y aparte quiero separarlos en workunits válidas y coherentes. Además de usar epics o incluso clusters por dominio”. Clusters and epics are optional when useful, as subsequently approved.
- S5: “siempre van a ser datos descartables, voy a usar mis datos ya que por ejemplo los mails con presupuestos tienen que llegar a un correo real. Pero después son todas cosas inventadas”.
- S6: “se puede cerrar sin implementar solución. La idea es ir resolviendo cada bloqueo en el live mismo pero podemos seguir avanzando igual”. Technical acceptance and didactic closure remain distinct.

## Tasks

- T1 [S1–S6] — inline documentation: establish authority and append roadmap coordination; commit: not requested; status: done.
- T2 [S1–S6] — structural checks and evidence: verify document links, required provisions and historical preservation; commit: not requested; status: done (bounded documentary checks; native low-risk approval without independent reviewer lenses).

## Log

- L1: “si a todo” — approval of the preceding constitution proposal, root authority and retention of the former constitution as history.
- L2: Existing benchmark constitution conflicts with the current backend and persistence. Historical restrictions are not silently carried forward. Existing roadmap revisions remain untouched.
- L3: This bounded documentation unit does not reconcile all historical tasks, alter M1–M3, authorize runtime changes, or create remote issues/PRs.
- L4: Structural verification passed: git diff --check, local constitution links, exact preservation of the benchmark body, and append-only preservation of the roadmap. No application tests were run because this unit changes documentation only.
- L5: Initially, native assessment was unassessable because intended untracked files required selection. Inspect included pre-existing deletions of .ai/KICKSTART.md and AGENTS.md and edits to README.md. Review was not started on that mixed candidate.
- L6: User authorized isolation: “si hacelo”. A detached worktree at .review-worktrees/constitution contains only the four task files over the base commit. The original index remained empty and pre-existing changes were preserved.
- L7: Native START with explicit lenses was rejected at preflight because the provider classified this documentation-only candidate as low risk. The corrected ordinary START used the provider's low-risk route. Lineage review-768e44b21bcf5ac9 approved the isolated candidate; acknowledgement returned authority burned for target sha256:d50687cc78ff3a34d3816e68136dffe531fa22773f386b3b3a2fd8ad6a7894c2. No independent reviewer lenses ran. This is native approval, not an independent-review claim.
- L8: Cortex evidence auditor assessed S1–S6: no severe candidate-caused blocker; S4 has only local task/roadmap linkage rather than fuller decomposition. No cortex qa run, app tests, or runtime verification was executed. Reviewer treated prior structural checks as recorded evidence, not independently rerun checks.
- L9: Exact equality of all four isolated files with the original checkout was checked before this status update. This appended tracking evidence is later than the approved snapshot and is not represented as part of its consumed authority. The isolated reviewed snapshot remains unchanged. No commit, push or remote issue was created.
