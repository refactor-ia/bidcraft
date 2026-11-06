# BidCraft constitution

This is the governing document for the current BidCraft project. It records human-approved principles and technical constraints, not proof that the application satisfies them. The [benchmark constitution](.ai/constitution.md) is historical and does not govern current work.

## 1. Purpose and scope

BidCraft is an exclusively didactic project, worked on during live streams. It demonstrates how Juan works with agentic development at InnIT: framing problems, supplying context, delegating, questioning decisions, and accepting results through evidence rather than reading every generated line.

There are no real users, production-service commitments, or obligation to reach production readiness. Scenarios advance where they contribute learning, not to complete a predetermined architecture or infrastructure checklist.

Didactic simplifications are valid. State what was simplified, what was omitted, and what the demonstration cannot establish. Technical rigor serves understanding, not ceremony. Delivery is taught through the live work itself; implementation is not prepared off-stream merely to explain it afterward.

## 2. Human responsibility and agent autonomy

- Delegate execution, not product judgment or acceptance. Juan retains the final decision.
- Understand the problem, foundations, contracts and flows; require evidence proportional to the claim and risk. Human line-by-line reading is not mandatory. Inspect code when risk or inconsistency calls for it.
- Agents may make local adjustments necessary to meet the agreed scope. Independent improvements, dependency changes outside that scope, and architectural changes must be proposed before implementation.
- A conflict with this constitution must be surfaced for Juan's decision before departing from it. Agents must not silently reinterpret or bypass a rule.
- Approved amendments update this document and record their rationale in the corresponding task or issue. Remembered decisions are revisable, not eternal.

## 3. Work organization

Always use roadmaps, coherent work units and ODD tasks, including for small changes. Scale the detail to the task, not the obligation to record it.

- Use the Cortex ODD roadmap skill to coordinate approved outcomes, work units, dependencies and readiness. Preserve approved revisions; append changes rather than rewriting history.
- A work unit delivers an understandable, verifiable outcome. Do not split work arbitrarily by line count or mix unrelated improvements.
- ODD tasks carry the work unit's scope, acceptance criteria, checks and evidence. The roadmap links to them instead of duplicating detailed state.
- Use epics for objectives spanning several units and domain clusters when grouping adds clarity. Neither is mandatory for every change.
- Before implementation, state the problem, scope, behavior to preserve and how the result will be checked. A short task can be sufficient; larger scenarios need fuller specifications.
- Use Cortex maintainer skills for issue intake, triage, PR management and delivery decisions. A plan is not blanket permission to publish, merge or deploy.

## 4. Ecosystem, review and verification

Use Juan's real ecosystem: Pi, Gentle AI, Engram, CodeGraph and the available models. Teach how work is conducted, not tool internals. Explain a tool only where it clarifies the method or decision.

Assign models and agents by function, capability and impact, not price or strength alone. Delimit delegated work and its acceptance criteria. Tool configuration and individual model names are operational choices, not permanent constitutional guarantees.

- Use Gentle AI reviewers and RDD for reviews, together with Cortex QA/test for quality work. Respect native consent, authority and candidate bindings; this document does not grant them.
- Static checks, automated tests, independent review and human functional QA address different questions. No single layer replaces the others. Select checks proportionally and make omissions explicit.
- Use representative scenarios and preserve existing behavior outside the agreed change. Review behavior and contracts, not just whether code looks plausible.
- Record the version or candidate, environment, relevant non-secret configuration, scenario, expected result, observed result and unverified limits.
- Green tests, agreement among agents and polished completion summaries do not constitute human acceptance. Evidence from a different candidate or environment does not certify the current one.

## 5. Technical baseline and constraints

The current implementation uses Svelte 5, SvelteKit, strict TypeScript, Tailwind CSS, Vite, Vitest, jsPDF and the Node adapter. It has a server backend, local SQLite persistence via `node:sqlite`, NaN integrations and Postmark mail delivery. These are observed implementation choices, not a mandate to add infrastructure or preserve every dependency forever. Exact dependencies belong in `package.json` and `pnpm-lock.yaml`.

The source currently identifies Node 24 for SQLite; the supported runtime is not yet formalized in package engines. Do not claim runtime compatibility without checking it.

Approved technical principles:

- Keep domain rules independent of the UI framework. UI and PDF must derive monetary results from a single domain calculation.
- Use integer cents as the monetary source of truth; preserve the applicable rounding and formatting contract.
- Validate inputs at relevant boundaries, treat untrusted content safely, and keep credentials on the server and out of artifacts and live output.
- Preserve accessibility and verify relevant user flows and PDF output. Automated checks alone do not establish visual, keyboard or document usability.
- Justify new infrastructure and operational dependencies with a documented technical decision and consequences. Do not add them to appear production-ready.

Tax rates, identifier formats, exact messages and other functional details belong in their specifications, not as immutable constitutional principles. Historical benchmark bans on backend, persistence and external integrations do not apply to the current project.

## 6. Data and external effects

Business data is invented and disposable. Do not use private customer or third-party information. Juan may use his own details for integration checks, including a real email address to receive fictional budgets; that does not make those details public.

Synthetic content can produce real effects. Keep email recipients and other external actions within the agreed scenario. Never expose credentials, tokens or secrets in source, evidence, memory or broadcasts.

Restoration, isolation and concurrency can be demonstrated with controlled scenarios. Report exactly what they establish; a successful exercise is not a general production-readiness guarantee.

## 7. Closure and continuity

Distinguish two outcomes:

- **Implemented and verified:** agreed scope and acceptance criteria are met, applicable checks and agreed reviews are complete, and Juan accepts the evidence.
- **Closed as a didactic experience:** learning and evidence are recorded, but a defect, incomplete implementation or missing verification may remain. Do not present it as a verified solution.

Try to resolve blockers during the live, but unresolved technical problems do not prohibit proceeding to another learning scenario. Record findings; create follow-up tasks only when Juan chooses to address them.

At each live's opening, reconcile the actual repository with the ODD task, roadmap and recorded decisions. At closing, record what was checked, what remains open and the proposed next step. Keep this brief and proportional. Memory supports continuity; it does not replace code or test evidence.

## References

- [Current roadmap and historical evidence](odd/tasks/roadmap-corrida-didactica.md)
- [Constitution work unit](odd/tasks/constitution.md)
- [Revisar código no es leer código](https://barbat.dev/blog/revisar-codigo-no-es-leer-codigo/)
- [Cómo verificamos código generado por IA](https://barbat.dev/blog/como-verificamos-codigo-generado-por-ia-antes-de-produccion/)
- [Qué necesito de una IA para construir un producto real](https://barbat.dev/blog/que-necesito-de-una-ia-para-construir-un-producto-real/)
- [El modelo más fuerte no tiene que hacer todo](https://barbat.dev/blog/el-modelo-mas-fuerte-no-tiene-que-hacer-todo/)
