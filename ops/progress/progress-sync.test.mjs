import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { readModel, validateModel, deriveState, evidenceError } from './progress-model.mjs';

const impl = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../Documents/Implementation',
);
const baseline = readModel(impl);
const fresh = () => structuredClone(baseline);
function refresh(model) {
  for (const s of model.sprints) s.header = s.status = deriveState(s.tasks);
  for (const p of model.phases) p.header = p.status = deriveState(p.sprints);
}

test('current migration preserves coverage, procedures and original results', () => {
  assert.deepEqual(validateModel(baseline, { auditMigration: true }), []);
  assert.equal(baseline.migration.tasks.length, 403);
  assert.equal(baseline.migration.registers.length, 44);
});

test('implementation can complete while its P14 checks remain NOT RUN', () => {
  const m = fresh();
  const source = m.tasks.find((t) => t.kind === 'IMPLEMENTATION' && t.status === 'NOT STARTED');
  const route = m.migration.tasks.find((r) => r.sourceTask === source.id);
  assert(m.checks.some((c) => c.owner === route.qualificationTask && c.result === 'NOT RUN'));
  source.status = 'DONE';
  source.checked = true;
  refresh(m);
  assert.deepEqual(validateModel(m), []);
});

test('qualification cannot complete with pending required checks', () => {
  const m = fresh();
  const t = m.tasks.find(
    (t) => t.kind === 'QUALIFICATION' && t.checks.some((c) => c.result === 'NOT RUN'),
  );
  t.status = 'DONE';
  t.checked = true;
  refresh(m);
  assert(validateModel(m).some((e) => e.includes(`${t.id}: qualification DONE`)));
});

test('duplicate inherited check definitions are rejected', () => {
  const m = fresh();
  m.checks.push(structuredClone(m.checks.find((c) => c.resultBearing)));
  assert(validateModel(m).some((e) => e.startsWith('Duplicate check:')));
});

test('lost inherited procedures cannot disappear from qualification', () => {
  const m = fresh(),
    lost = m.checks.find((c) => c.mapping && c.resultBearing);
  m.checks = m.checks.filter((c) => c !== lost);
  assert(validateModel(m).some((e) => e.includes(`${lost.id}: migrated check missing`)));
});

test('broken and duplicate migration routes are rejected', () => {
  const m = fresh();
  m.migration.tasks[0].qualificationFile = 'missing.md';
  m.migration.tasks.push(structuredClone(m.migration.tasks[1]));
  const errors = validateModel(m);
  assert(errors.some((e) => e.includes('broken qualification migration')));
  assert(errors.some((e) => e.includes('Duplicate source migration')));
});

test('historical evidence is accepted only for its explicitly mapped source task', () => {
  const m = fresh(),
    a = m.checks.find((c) => c.result === 'PASS');
  assert.equal(evidenceError(a, m), null);
  const other = m.checks.find((c) => c.result === 'PASS' && c.owner !== a.owner);
  a.evidence = other.evidence;
  assert(evidenceError(a, m));
});

test('PASS requires an existing timestamped evidence target', () => {
  const m = fresh(),
    a = m.checks.find((c) => c.result === 'PASS');
  a.evidence = '[missing](../Evidence/P14/' + a.owner + '/20991231T000000Z-r01/README.md)';
  assert(validateModel(m).some((e) => e.startsWith(a.id + ': missing valid')));
});

test('reassigned check ownership and missing acceptance criteria are rejected', () => {
  const m = fresh(),
    a = m.checks.find((c) => c.mapping && c.resultBearing);
  a.owner = 'P14-S15-T001';
  m.criteria = m.criteria.slice(1);
  const errors = validateModel(m);
  assert(errors.some((e) => e.includes('missing or reassigned')));
  assert(errors.some((e) => e.includes('acceptance criterion lost')));
});

test('initial audit catches altered results without preventing later legitimate qualification updates', () => {
  const m = fresh(),
    c = m.checks.find((c) => c.mapping && c.result === 'NOT RUN');
  c.row = c.row.replace('NOT RUN', 'FAIL');
  c.result = 'FAIL';
  assert(!validateModel(m).some((e) => e.includes('migrated procedure/result changed')));
  assert(
    validateModel(m, { auditMigration: true }).some((e) =>
      e.includes('migrated procedure/result changed'),
    ),
  );
});

test('source routing stubs are excluded from active task counts', () => {
  assert.equal(baseline.records.filter((t) => t.kind === 'MIGRATED').length, 173);
  assert(baseline.tasks.every((t) => t.kind !== 'MIGRATED'));
});

test('BLOCKED and mismatched status headers remain visible', () => {
  assert.equal(deriveState([{ status: 'BLOCKED' }, { status: 'NOT STARTED' }]), 'BLOCKED');
  const m = fresh();
  m.sprints[0].header = 'NOT STARTED';
  assert(validateModel(m).some((e) => e.includes('header NOT STARTED differs from derived DONE')));
});
