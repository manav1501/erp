import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const CHECK = /^P\d{2}-(?:S\d{2}-)?(?:T\d{3}-VERIFY-\d+|EXIT-\d+|INTEGRATION-\d+|V\d+|ENTRY-\d+)/;
export const qualification = (id) => id.startsWith('P14');
const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const state = (text) => text.match(/^(DONE|IN PROGRESS|NOT STARTED|BLOCKED)\b/)?.[1] ?? 'MISSING';

export function deriveState(tasks) {
  if (!tasks.length) return 'NOT STARTED';
  if (tasks.every((t) => t.status === 'DONE')) return 'DONE';
  if (tasks.some((t) => ['IN PROGRESS', 'DONE'].includes(t.status))) return 'IN PROGRESS';
  return tasks.some((t) => t.status === 'BLOCKED') ? 'BLOCKED' : 'NOT STARTED';
}

export function readModel(impl) {
  const migration = JSON.parse(
    read(path.join(impl, 'Phase_14_Verification_Testing_and_Reconciliation/MIGRATION_MAP.json')),
  );
  const model = {
    impl,
    migration,
    phases: [],
    sprints: [],
    records: [],
    tasks: [],
    checks: [],
    criteria: [],
  };
  const mappings = new Map(migration.checks.map((c) => [c.key, c]));
  for (const dir of fs
    .readdirSync(impl)
    .filter((d) => /^Phase_\d{2}_/.test(d))
    .sort()) {
    const phase = { id: `P${dir.slice(6, 8)}`, dir, sprints: [] };
    function parse(file, sprint) {
      const text = read(file);
      const headings = [...text.matchAll(/^### (P\d{2}-S\d{2}-T\d{3})\s*$/gm)];
      for (let i = 0; i < headings.length; i++) {
        const id = headings[i][1];
        const body = text.slice(headings[i].index, headings[i + 1]?.index ?? text.length);
        const task = {
          id,
          file,
          phase: phase.id,
          sprint: sprint?.id,
          kind:
            body.match(/^\| Work type \| (IMPLEMENTATION|QUALIFICATION|MIGRATED) \|$/m)?.[1] ??
            'MISSING',
          title: body.match(/^\*\*(.+)\*\*$/m)?.[1] ?? id,
          status: state(body.match(/^\| Task status \| (.*)$/m)?.[1] ?? ''),
          checked:
            body.match(new RegExp(`^- \\[([ xX])\\] ${id} complete`, 'm'))?.[1]?.toLowerCase() ===
            'x',
          checks: [],
          criteria: [],
        };
        model.records.push(task);
        if (task.kind !== 'MIGRATED') {
          model.tasks.push(task);
          sprint?.tasks.push(task);
        }
      }
      let currentOwner = null;
      const occurrences = new Map();
      for (const row of text.split('\n')) {
        const heading = row.match(/^### (P14-S\d{2}-T\d{3})\s*$/);
        if (heading) currentOwner = heading[1];
        if (!row.startsWith('|')) continue;
        const c = row.split('|').map((s) => s.trim());
        if (/^P\d{2}-S\d{2}-T\d{3}-AC-\d+$/.test(c[1]))
          model.criteria.push({ id: c[1], title: c[2], source: c[1].split('-AC-')[0] });
        if (!CHECK.test(c[1] ?? '')) continue;
        const id = c[1].match(/^\S+/)[0];
        // References such as "P01-EXIT-009/012; ..." in scope tables are not check definitions.
        if (
          /-EXIT-|-INTEGRATION-/.test(id) &&
          !/^P\d{2}-(?:S\d{2}-)?(?:EXIT|INTEGRATION)-\d+$/.test(id)
        )
          continue;
        const resultBearing = /-VERIFY-|-EXIT-|-INTEGRATION-/.test(id);
        const occurrenceBase = `${currentOwner}::${id}`;
        const occurrence = (occurrences.get(occurrenceBase) ?? 0) + 1;
        occurrences.set(occurrenceBase, occurrence);
        const key = resultBearing ? id : `${occurrenceBase}::${occurrence}`;
        const mapping = mappings.get(key);
        model.checks.push({
          id,
          key,
          file,
          row,
          mapping,
          resultBearing,
          owner: currentOwner ?? (id.startsWith('P14-EXIT-') ? 'P14' : null),
          result: resultBearing
            ? ((c[5] ?? '').match(/^(PASS|FAIL|NOT RUN)\b/)?.[1] ?? 'UNKNOWN')
            : null,
          evidence: /-EXIT-/.test(id) ? (c[4] ?? '') : (c[6] ?? ''),
          acRefs: c[2] ?? '',
        });
      }
      return state(text.match(/^> Implementation status: (.*)$/m)?.[1] ?? '');
    }
    phase.file = path.join(impl, dir, '00_Phase_Plan.md');
    phase.header = parse(phase.file);
    for (const name of fs
      .readdirSync(path.join(impl, dir))
      .filter((f) => /^P\d{2}-S\d{2}_.*\.md$/.test(f))
      .sort()) {
      const sprint = {
        id: name.slice(0, 7),
        phase: phase.id,
        file: path.join(impl, dir, name),
        tasks: [],
      };
      sprint.header = parse(sprint.file, sprint);
      sprint.status = deriveState(sprint.tasks);
      phase.sprints.push(sprint);
      model.sprints.push(sprint);
    }
    phase.status = deriveState(phase.sprints);
    model.phases.push(phase);
  }
  const tasks = new Map(model.tasks.map((t) => [t.id, t]));
  const routes = new Map(migration.tasks.map((t) => [t.sourceTask, t.qualificationTask]));
  for (const c of model.checks) tasks.get(c.owner)?.checks.push(c);
  for (const a of model.criteria) {
    tasks.get(a.source)?.criteria.push(a);
    tasks.get(routes.get(a.source))?.criteria.push(a);
  }
  const p14 = model.phases.find((p) => p.id === 'P14');
  if (p14?.status === 'DONE' && model.checks.some((c) => c.owner === 'P14' && c.result !== 'PASS'))
    p14.status = 'IN PROGRESS';
  return model;
}

export function evidenceError(check, model) {
  const source = model.migration.tasks.find((t) => t.qualificationTask === check.owner)?.sourceTask;
  const allowed = new Set([check.owner]);
  if (source && check.mapping && check.id.startsWith(`${source}-VERIFY-`)) allowed.add(source);
  if (check.owner === 'P14') allowed.add('P14-S15-T001');
  const links = [...check.evidence.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  if (check.mapping)
    links.push(...[...check.evidence.matchAll(/\b(Evidence\/[^\s|);,`]+)/g)].map((m) => m[1]));
  for (const link of links) {
    if (/^[a-z]+:/i.test(link)) continue;
    const target = path.resolve(
      link.startsWith('Evidence/') ? model.impl : path.dirname(check.file),
      link.split('#')[0],
    );
    const rel = path.relative(path.join(model.impl, 'Evidence'), target).replace(/\\/g, '/');
    if (rel.startsWith('../') || path.isAbsolute(rel)) continue;
    const owner = rel.match(/(?:^|\/)(P\d{2}-S\d{2}-T\d{3})(?:\/|$)/)?.[1];
    if (allowed.has(owner) && /\d{8}T\d{6}Z-r\d{2}(?:\/|$)/.test(rel) && fs.existsSync(target))
      return null;
  }
  return 'missing valid per-task timestamped evidence (only explicitly mapped legacy task evidence may be reused)';
}

export function validateModel(model, { auditMigration = false } = {}) {
  const errors = [],
    fail = (s) => errors.push(s);
  function unique(entries, label) {
    const seen = new Set();
    for (const e of entries) {
      if (seen.has(e.id)) fail(`Duplicate ${label}: ${e.id}`);
      seen.add(e.id);
    }
  }
  unique(model.records, 'task');
  unique(
    model.checks.map((c) => ({ id: c.key })),
    'check',
  );
  unique(model.criteria, 'criterion');
  unique(
    model.migration.tasks.map((t) => ({ id: t.sourceTask })),
    'source migration',
  );
  unique(
    model.migration.tasks.map((t) => ({ id: t.qualificationTask })),
    'qualification migration',
  );
  unique(
    model.migration.checks.map((c) => ({ id: c.key })),
    'check migration',
  );
  const records = new Map(model.records.map((t) => [t.id, t])),
    tasks = new Map(model.tasks.map((t) => [t.id, t]));
  const checks = new Map(model.checks.map((c) => [c.key, c]));
  const fileFor = (s) => path.resolve(model.impl, s);
  for (const r of model.migration.tasks) {
    const source = records.get(r.sourceTask),
      target = tasks.get(r.qualificationTask);
    if (source?.file !== fileFor(r.sourceFile)) fail(`${r.sourceTask}: broken source migration`);
    if (target?.kind !== 'QUALIFICATION' || target?.file !== fileFor(r.qualificationFile))
      fail(`${r.sourceTask}: broken qualification migration`);
    if (source && source.kind !== (r.disposition === 'moved' ? 'MIGRATED' : 'IMPLEMENTATION'))
      fail(`${r.sourceTask}: disposition disagrees with work type`);
    for (const id of r.verifyIds)
      if (checks.get(id)?.owner !== r.qualificationTask)
        fail(`${id}: missing or incorrect qualification owner`);
    for (const id of r.acceptanceIds)
      if (!model.criteria.some((a) => a.id === id)) fail(`${id}: acceptance criterion lost`);
  }
  for (const r of model.migration.registers)
    if (
      !fs.existsSync(fileFor(r.sourceFile)) ||
      tasks.get(r.qualificationTask)?.file !== fileFor(r.qualificationFile)
    )
      fail(`${r.source}: broken register migration`);
  for (const old of model.migration.checks) {
    const c = checks.get(old.key);
    if (!c || c.owner !== old.owner) {
      fail(`${old.id}: migrated check missing or reassigned`);
      continue;
    }
    if (
      auditMigration &&
      (createHash('sha256').update(c.row).digest('hex') !== old.originalRowSha256 ||
        (c.resultBearing && c.result !== old.originalResult))
    )
      fail(`${old.id}: migrated procedure/result changed`);
  }
  for (const t of model.records) {
    if (t.kind === 'MIGRATED') {
      if (!model.migration.tasks.some((r) => r.sourceTask === t.id && r.disposition === 'moved'))
        fail(`${t.id}: unmapped routing entry`);
      continue;
    }
    if (
      !['IMPLEMENTATION', 'QUALIFICATION'].includes(t.kind) ||
      qualification(t.id) !== (t.kind === 'QUALIFICATION')
    )
      fail(`${t.id}: invalid work type`);
    if (!['NOT STARTED', 'IN PROGRESS', 'BLOCKED', 'DONE'].includes(t.status))
      fail(`${t.id}: invalid status`);
    if (t.checked !== (t.status === 'DONE')) fail(`${t.id}: checkbox/status mismatch`);
    if (
      t.kind === 'IMPLEMENTATION' &&
      !model.migration.tasks.some((r) => r.sourceTask === t.id && r.disposition === 'split')
    )
      fail(`${t.id}: missing qualification companion`);
    if (t.kind === 'QUALIFICATION') {
      const required = t.checks.filter((c) => c.resultBearing);
      if (!required.length) fail(`${t.id}: no required qualification checks`);
      if (t.status === 'DONE' && !required.every((c) => c.result === 'PASS'))
        fail(`${t.id}: qualification DONE requires every required check PASS`);
    } else if (t.checks.length) fail(`${t.id}: qualification checks remain in implementation`);
  }
  for (const c of model.checks) {
    if (!path.basename(path.dirname(c.file)).startsWith('Phase_14_'))
      fail(`${c.id}: qualification definition outside P14`);
    if (!c.owner || (!tasks.has(c.owner) && c.owner !== 'P14'))
      fail(`${c.id}: unknown check owner`);
    if (c.resultBearing && c.result === 'UNKNOWN') fail(`${c.id}: invalid result`);
    if (c.result === 'PASS') {
      const error = evidenceError(c, model);
      if (error) fail(`${c.id}: ${error}`);
    }
  }
  for (const item of [...model.sprints, ...model.phases])
    if (item.header !== item.status)
      fail(`${item.id}: header ${item.header} differs from derived ${item.status}`);
  if (
    model.phases.find((p) => p.id === 'P14')?.status === 'DONE' &&
    model.checks.some((c) => c.owner === 'P14' && c.result !== 'PASS')
  )
    fail('P14: phase exits must PASS before completion');
  return errors;
}
