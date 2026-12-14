# P14 - Verification, Testing, and Reconciliation

> Implementation status: IN PROGRESS
> Completion scope: QUALIFICATION
> Updated: 2026-12-14 (Asia/Calcutta)
> Release: OPEN

## 1. Purpose and entry

Own all deferred test authoring/execution, integration/concurrency/security checks, browser/visual/accessibility/assistive-technology qualification, workload measurement, evidence, formal acceptance/traceability reconciliation, target/recovery qualification and final release disposition.

Ordinary entry requires P00–P13 implementation DONE. Earlier targeted qualification is allowed only when explicitly requested by the user. Historical PASS results remain their original scoped observations; their presence does not mean this phase has begun a new runtime run. Phase IN PROGRESS reflects those carried records.

P12 source owns known implementation hardening; P13 source owns deployment preparation. Required stock/security/accessibility behavior remains implemented in its source phase. P14 fixes discovered defects through those normal owners and reruns affected checks. Deployment, publication, real backup/restore/reset and external actions retain their action-specific permission and target safeguards.

Current authorized pass (2026-12-11): complete available local qualification on codex/p14-local-qualification from main 0ff79ae. User deferred final merge, real portfolio captures and unavailable external gates. Dummy panels must be labeled illustrative placeholders, never capture evidence. P14 and release remain OPEN.

Latest integration override (2026-12-14): the user explicitly requested committing current changes, consolidating both P14 branches and merging into main. Consolidation900c273 and main integration62c454c are complete. This supersedes only the earlier integration deferral, not any missing qualification, real screenshot, external or release gate. P14 remains IN PROGRESS; release remains OPEN.

## 2. Reading set and migration

Read [AGENTS](../../../AGENTS.md), [protocol](../AGENT_PROTOCOL.md), [D34 testing](../../34_Testing_Strategy_and_Test_Data.md), [D35 deployment](../../35_Deployment_and_Environment_Standards.md), [D36 recovery](../../36_Monitoring_Backup_and_Recovery.md), [D37 traceability](../../37_Requirements_Traceability_Matrix.md), the selected task's source implementation/contracts and existing tests.

[MIGRATION_INDEX.md](MIGRATION_INDEX.md) links every original task to its P14 owner and all 44 source sprint/phase registers. [MIGRATION_MAP.json](MIGRATION_MAP.json) records exact legacy check/criterion identities and initial row hashes/results for migration auditing. Original IDs are not reused as new identities. New evidence uses Evidence/P14/<P14-task>/<UTC>-rNN/; explicitly mapped historical source evidence stays at its original path and scope.

## 3. Sprint register

| Sprint | Source / responsibility |
| --- | --- |
| [P14-S01](P14-S01_P00_Qualification.md) | P00 qualification |
| [P14-S02](P14-S02_P01_Qualification.md) | P01 qualification |
| [P14-S03](P14-S03_P02_Qualification.md) | P02 qualification |
| [P14-S04](P14-S04_P03_Qualification.md) | P03 qualification |
| [P14-S05](P14-S05_P04_Qualification.md) | P04 qualification |
| [P14-S06](P14-S06_P05_Qualification.md) | P05 qualification |
| [P14-S07](P14-S07_P06_Qualification.md) | P06 qualification |
| [P14-S08](P14-S08_P07_Qualification.md) | P07 qualification |
| [P14-S09](P14-S09_P08_Qualification.md) | P08 qualification |
| [P14-S10](P14-S10_P09_Qualification.md) | P09 qualification |
| [P14-S11](P14-S11_P10_Qualification.md) | P10 qualification |
| [P14-S12](P14-S12_P11_Qualification.md) | P11 qualification |
| [P14-S13](P14-S13_P12_Qualification.md) | P12 qualification |
| [P14-S14](P14-S14_P13_Qualification.md) | P13 qualification |
| [P14-S15](P14-S15_Final_Reconciliation_and_Release_Disposition.md) | Final reconciliation and release disposition |

Run source-phase qualification in source dependency order. P14-S13 carries the former P12 integrated/system/browser/AT/performance checks; P14-S14 carries the former P13 actual target/recovery/final smoke work. Reuse valid earlier source proof instead of duplicating runs; every inherited criterion must still be reviewed. S15 follows all required S01–S14 outcomes.

## 4. Completion and evidence

Each qualification task is DONE only when all its required result-bearing checks PASS with valid evidence and its actual records agree. Mocks cannot establish real transaction/concurrency, browser/AT, host or recovery correctness. Keep FAIL/NOT RUN visible. A complete implementation phase or successful aggregate command is not qualification PASS.

| Exit ID | Required outcome | Source | Evidence | Result | Remaining work |
| --- | --- | --- | --- | --- | --- |
| P14-EXIT-001 | All inherited procedures and applicable required branches qualified on the current candidate | P14-S01–S14; source contracts | NONE RECORDED | NOT RUN | Complete source and integrated qualification |
| P14-EXIT-002 | All requirements, release gates, handoffs and progress reconciled without unsupported readiness claims | P14-S15-T001; D37; REL checklist | NONE RECORDED | NOT RUN | Complete final acceptance review |

Phase exits need evidence under P14-S15-T001. All sprints and phase exits must pass before P14 DONE. Release readiness additionally follows the existing REL checklist and actual target/action scope.
