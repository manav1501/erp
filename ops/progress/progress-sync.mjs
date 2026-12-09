#!/usr/bin/env node
// Progress sync for Documents/Implementation.
//
// Sprint and phase records are the source of truth. This script:
//   --write  regenerates the derived regions of PROGRESS.md (totals, phase and sprint
//            tables, and the checklist index) and one checklist file per phase under
//            Documents/Implementation/Checklists/ (PXX_Checklist.md);
//            tables and the granular checkbox list) and then runs the consistency checks;
//   --check  runs the same checks and fails if PROGRESS.md is out of date or any record
//            is inconsistent. This is the default when no flag is given.
//
// Exit code 1 means at least one ERROR (record inconsistency or stale PROGRESS.md).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const IMPL = path.join(REPO, 'Documents', 'Implementation');
const PROGRESS = path.join(IMPL, 'PROGRESS.md');
const WRITE = process.argv.includes('--write');

const PHASE_NOTES = {
  P00: 'Recorded content/contract PASS only; runtime not credited',
  P01: 'Aggregate `EV-P01-EXIT` observations are supporting only; per-row binding in progress; P13 host/failover/backup separate',
  P02: 'Aggregate `EV-P02-EXIT` observations are supporting only; manual NVDA+Edge NOT RUN',
  P03: 'Aggregate `EV-P03-EXIT` observations are supporting only; manual NVDA+Edge NOT RUN',
  P04: 'Not started; not claimed',
  P05: 'Not started',
  P06: 'Not started',
  P07: 'Not started',
  P08: 'Not started',
  P09: 'Not started',
  P10: 'Not started',
  P11: 'Not started',
  P12: 'Not started',
  P13: 'Not started',
};

const problems = [];
const err = (msg) => problems.push(`ERROR ${msg}`);
const box = (v) => (v ? 'x' : ' ');
const stateOfHeader = (s) => {
  if (!s) return 'MISSING';
  if (s.startsWith('DONE')) return 'DONE';
  if (s.startsWith('IN PROGRESS')) return 'IN PROGRESS';
  if (s.startsWith('NOT STARTED')) return 'NOT STARTED';
  if (s.startsWith('BLOCKED')) return 'BLOCKED';
  return 'UNKNOWN';
};
const cellsOf = (line) => line.split('|').map((s) => s.trim());
const short = (s, n = 110) => {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  const cut = t.slice(0, n);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 60 ? cut.lastIndexOf(' ') : n)}…`;
};

// ---------- parse sprint records ----------------------------------------------------------
function parseSprint(dirName, file) {
  const base = path.basename(file);
  const sprintId = base.match(/^(P\d\d-S\d\d)_/)[1];
  const title = base.replace(/^P\d\d-S\d\d_/, '').replace(/\.md$/, '').replace(/_/g, ' ');
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  const headerLine = lines.find((l) => l.startsWith('> Implementation status:')) || '';
  const headerState = stateOfHeader(headerLine.replace('> Implementation status: ', '').trim());

  const tasks = [];
  const byId = new Map();
  let cur = null;
  for (const l of lines) {
    const h = l.match(/^### (P\d\d-S\d\d-T\d{3})\s*$/);
    if (h) {
      cur = { id: h[1], sprintId, title: '', status: null, box: null, file, dirName };
      if (!byId.has(cur.id)) {
        byId.set(cur.id, cur);
        tasks.push(cur);
      } else {
        cur = null;
      }
      continue;
    }
    if (/^(## |### )/.test(l)) {
      cur = null;
      continue;
    }
    if (!cur) continue;
    if (!cur.title) {
      const t = l.match(/^\*\*(.+)\*\*\s*$/);
      if (t) cur.title = t[1].trim();
    }
    const s = l.match(/^\| Task status \| (DONE|IN PROGRESS|NOT STARTED|BLOCKED)\b/);
    if (s && cur.status === null) cur.status = s[1];
    const b = l.match(/^- \[([ xX])\] (P\d\d-S\d\d-T\d{3}) complete/);
    if (b && cur.box === null) cur.box = b[1] !== ' ';
  }
  for (const t of tasks) {
    if (t.status === null) t.status = 'NOT STARTED';
  }

  const acs = new Map();
  const verifies = new Map();
  const exits = new Map();
  for (const l of lines) {
    if (!l.startsWith('|')) continue;
    const c = cellsOf(l);
    const id = c[1] || '';
    let m = id.match(/^(P\d\d-S\d\d-T\d{3})-AC-\d+$/);
    if (m && !acs.has(id)) {
      acs.set(id, { id, task: m[1], name: c[2] || '' });
      continue;
    }
    m = id.match(/^(P\d\d-S\d\d-T\d{3})-VERIFY-\d+/);
    if (m) {
      const vid = id.match(/^P\d\d-S\d\d-T\d{3}-VERIFY-\d+/)[0];
      if (!verifies.has(vid)) {
        const res = (c[5] || '').match(/^(PASS|FAIL|NOT RUN)\b/);
        verifies.set(vid, {
          id: vid,
          task: m[1],
          title: id.slice(vid.length).replace(/^\s*(?:-|—|–)\s*/, '').trim() || vid,
          acRefs: c[2] || '',
          result: res ? res[1] : 'UNKNOWN',
          rawResult: c[5] || '',
          evidence: c[6] || '',
          file,
        });
      }
      continue;
    }
    m = id.match(/^(P\d\d-S\d\d-EXIT-\d+)$/);
    if (m && !exits.has(m[1])) {
      const res = (c[5] || '').match(/^(PASS|FAIL|NOT RUN)\b/);
      exits.set(m[1], { id: m[1], label: short(c[2] || ''), result: res ? res[1] : 'UNKNOWN', rawResult: c[5] || '' });
    }
  }
  return { sprintId, title, headerLine, headerState, tasks, acs, verifies, exits, file, dirName };
}

// ---------- parse phase plans --------------------------------------------------------------
function parsePhase(dirName) {
  const dir = path.join(IMPL, dirName);
  const planFile = path.join(dir, '00_Phase_Plan.md');
  const text = fs.readFileSync(planFile, 'utf8');
  const lines = text.split(/\r?\n/);
  const headerLine = lines.find((l) => l.startsWith('> Implementation status:')) || '';
  const exits = [];
  const seen = new Set();
  for (const l of lines) {
    if (!l.startsWith('|')) continue;
    const c = cellsOf(l);
    const m = (c[1] || '').match(/^(P\d\d-EXIT-\d+)$/);
    if (m && !seen.has(m[1])) {
      seen.add(m[1]);
      const res = (c[5] || '').match(/^(PASS|FAIL|NOT RUN)\b/);
      exits.push({ id: m[1], label: short(c[2] || ''), result: res ? res[1] : 'UNKNOWN', rawResult: c[5] || '' });
    }
  }
  const sprintFiles = fs
    .readdirSync(dir)
    .filter((f) => /^P\d\d-S\d\d_.*\.md$/.test(f))
    .sort();
  return {
    id: `P${dirName.slice(6, 8)}`,
    dirName,
    title: dirName.replace(/^Phase_\d\d_/, '').replace(/_/g, ' '),
    headerLine,
    headerState: stateOfHeader(headerLine.replace('> Implementation status: ', '').trim()),
    planFile,
    exits,
    sprints: sprintFiles.map((f) => parseSprint(dirName, path.join(dir, f))),
  };
}

// ---------- model -------------------------------------------------------------------------
const phaseDirs = fs
  .readdirSync(IMPL, { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^Phase_\d\d_/.test(d.name))
  .map((d) => d.name)
  .sort();
const phases = phaseDirs.map(parsePhase);
const sprints = phases.flatMap((p) => p.sprints);
const tasks = sprints.flatMap((s) => s.tasks);
const taskById = new Map(tasks.map((t) => [t.id, t]));

// Attach ACs and VERIFY rows to their task by ID prefix (rows may live outside task blocks).
const allVerifies = new Map();
const allAcs = new Map();
for (const s of sprints) {
  for (const [id, v] of s.verifies) if (!allVerifies.has(id)) allVerifies.set(id, v);
  for (const [id, a] of s.acs) if (!allAcs.has(id)) allAcs.set(id, a);
}
for (const t of tasks) {
  t.acs = [...allAcs.values()].filter((a) => a.task === t.id);
  t.verifies = [...allVerifies.values()].filter((v) => v.task === t.id);
  t.acStates = t.acs.map((a) => {
    const re = new RegExp(`${a.id}(?!\\d)`);
    const citing = t.verifies.filter((v) => re.test(v.acRefs));
    return { ...a, citing: citing.length, pass: citing.length > 0 && citing.every((v) => v.result === 'PASS') };
  });
}
for (const v of allVerifies.values()) {
  if (!taskById.has(v.task)) err(`${v.id} references unknown task ${v.task} (${path.basename(v.file)})`);
}
for (const a of allAcs.values()) {
  if (!taskById.has(a.task)) err(`${a.id} references unknown task ${a.task}`);
}

// ---------- checks ----------------------------------------------------------------------
// Derived states. A task is DONE on its own record. A sprint is DONE only when every task is DONE
// and every sprint exit row is PASS (AGENT_PROTOCOL section 10.1). A phase is DONE only when every
// sprint is DONE and every phase exit row is PASS.
function sprintDerived(s) {
  const exits = [...s.exits.values()];
  const tasksDone = s.tasks.every((t) => t.status === 'DONE');
  if (tasksDone && exits.length > 0 && exits.every((e) => e.result === 'PASS')) return 'DONE';
  const started = s.tasks.some((t) => t.status === 'DONE' || t.status === 'IN PROGRESS');
  return tasksDone || started ? 'IN PROGRESS' : 'NOT STARTED';
}
function phaseDerived(p) {
  const ss = sprints.filter((s) => s.dirName === p.dirName);
  if (ss.every((s) => sprintDerived(s) === 'DONE') && p.exits.length > 0 && p.exits.every((e) => e.result === 'PASS')) return 'DONE';
  return ss.some((s) => sprintDerived(s) !== 'NOT STARTED') ? 'IN PROGRESS' : 'NOT STARTED';
}

function evidenceExists(v) {
  const raw = (v.evidence.match(/\]\(([^)]+)\)/) || v.evidence.match(/(Evidence\/[^\s|)]+)/) || [])[1];
  if (!raw) return { ok: false, why: 'no evidence link' };
  const link = raw.replace(/[;,.]+$/, '');
  const cands = [path.resolve(path.dirname(v.file), link), path.resolve(IMPL, link)];
  const found = cands.find((p) => fs.existsSync(p));
  if (!found) return { ok: false, why: `evidence link not found: ${link}` };
  if (!/[\\/]P\d\d-S\d\d-T\d{3}[\\/]/.test(link)) return { ok: false, why: `evidence is not per-task: ${link}` };
  if (!new RegExp(`[\\\\/]${v.task}[\\\\/]`).test(link)) return { ok: false, why: `evidence belongs to another task: ${link}` };
  if (!/\d{8}T\d{6}Z-r\d{2}/.test(link)) return { ok: false, why: `evidence has no run timestamp: ${link}` };
  return { ok: true };
}

for (const t of tasks) {
  const allPass = t.verifies.length > 0 && t.verifies.every((v) => v.result === 'PASS');
  if (t.status === 'DONE' && !allPass) err(`${t.id} is DONE but its VERIFY rows are not all PASS (${t.verifies.filter((v) => v.result !== 'PASS').map((v) => v.id.split('-VERIFY-')[1]).join(', ') || 'no rows'})`);
  if (t.status === 'DONE' && !t.box) err(`${t.id} is DONE but its sprint checkbox is [ ]`);
  if (t.status !== 'DONE' && t.box) err(`${t.id} checkbox is [x] but status is ${t.status}`);
  if (t.verifies.length === 0) err(`${t.id} has no VERIFY rows`);
}
for (const v of allVerifies.values()) {
  if (v.result === 'UNKNOWN') err(`${v.id} has unrecognised result "${v.rawResult.slice(0, 40)}"`);
  if (v.result === 'PASS') {
    const e = evidenceExists(v);
    if (!e.ok) err(`${v.id} is PASS but ${e.why}`);
  }
}
for (const p of phases) {
  if (p.headerState !== phaseDerived(p)) err(`${p.id} header says "${p.headerState}" but its sprints and phase exits derive "${phaseDerived(p)}" (${path.basename(p.planFile)})`);
}
for (const s of sprints) {
  if (s.headerState !== sprintDerived(s)) err(`${s.sprintId} header says "${s.headerState}" but its tasks and sprint exits derive "${sprintDerived(s)}"`);
}

// ---------- derived values --------------------------------------------------------------
const countStates = (arr) => ({
  DONE: arr.filter((x) => x === 'DONE').length,
  IP: arr.filter((x) => x === 'IN PROGRESS').length,
  NS: arr.filter((x) => x === 'NOT STARTED').length,
  BLOCKED: arr.filter((x) => x === 'BLOCKED').length,
});
const phaseState = (p) => phaseDerived(p);
const sprintState = (s) => sprintDerived(s);
const verifyCounts = (arr) => ({
  total: arr.length,
  pass: arr.filter((v) => v.result === 'PASS').length,
  notRun: arr.filter((v) => v.result === 'NOT RUN').length,
  fail: arr.filter((v) => v.result === 'FAIL').length,
});
const taskStatuses = tasks.map((t) => t.status);
const sc = countStates(taskStatuses);
const sprintStates = sprints.map(sprintState);
const phaseStates = phases.map(phaseState);
const allVer = verifyCounts([...allVerifies.values()]);
const allAc = [...allAcs.values()];
const acPass = tasks.flatMap((t) => t.acStates).filter((a) => a.pass).length;
const exitAll = phases.flatMap((p) => p.exits);
const sprintExitAll = sprints.flatMap((s) => [...s.exits.values()]);

// ---------- generated regions -----------------------------------------------------------
function totalsBody() {
  const rows = [
    '| Inventory | Total | NOT STARTED | IN PROGRESS | BLOCKED | DONE |',
    '| --- | --- | --- | --- | --- | --- |',
    `| Atomic tasks | ${tasks.length} | ${sc.NS} | ${sc.IP} | ${sc.BLOCKED} | ${sc.DONE} |`,
    `| Phases | ${phases.length} | ${phaseStates.filter((x) => x === 'NOT STARTED').length} | ${phaseStates.filter((x) => x === 'IN PROGRESS').length} | 0 | ${phaseStates.filter((x) => x === 'DONE').length} |`,
    `| Sprints | ${sprints.length} | ${sprintStates.filter((x) => x === 'NOT STARTED').length} | ${sprintStates.filter((x) => x === 'IN PROGRESS').length} | 0 | ${sprintStates.filter((x) => x === 'DONE').length} |`,
    '',
    '| Check rows (VERIFY) | Total | PASS | NOT RUN | FAIL |',
    '| --- | --- | --- | --- | --- |',
    `| VERIFY rows | ${allVer.total} | ${allVer.pass} | ${allVer.notRun} | ${allVer.fail} |`,
    `| Acceptance criteria (derived: all citing VERIFY rows PASS) | ${allAc.length} | ${acPass} | ${allAc.length - acPass} | 0 |`,
    `| Sprint exit rows | ${sprintExitAll.length} | ${sprintExitAll.filter((e) => e.result === 'PASS').length} | ${sprintExitAll.filter((e) => e.result === 'NOT RUN').length} | ${sprintExitAll.filter((e) => e.result === 'FAIL').length} |`,
    `| Phase exit rows | ${exitAll.length} | ${exitAll.filter((e) => e.result === 'PASS').length} | ${exitAll.filter((e) => e.result === 'NOT RUN').length} | ${exitAll.filter((e) => e.result === 'FAIL').length} |`,
    '',
    '_Generated by `ops/progress/progress-sync.mjs`. Do not edit by hand._',
  ];
  return rows.join('\n');
}

function phasesBody() {
  const rows = [
    '| Phase | Authored tasks | DONE / IN PROGRESS / NOT STARTED | Phase exits PASS | Current state | Boundary |',
    '| --- | --- | --- | --- | --- | --- |',
  ];
  for (const p of phases) {
    const st = sprints.filter((s) => s.dirName === p.dirName).flatMap((s) => s.tasks.map((t) => t.status));
    const c = countStates(st);
    const link = `[${p.id}](${p.dirName}/00_Phase_Plan.md)`;
    rows.push(`| ${link} | ${st.length} | ${c.DONE} / ${c.IP} / ${c.NS} | ${p.exits.filter((e) => e.result === 'PASS').length} / ${p.exits.length} | ${phaseState(p)} | ${PHASE_NOTES[p.id]} |`);
  }
  return rows.join('\n');
}

function sprintsBody() {
  const rows = [
    '| Sprint | Tasks | DONE / IN PROGRESS / NOT STARTED | VERIFY PASS / total | Sprint exits PASS | State |',
    '| --- | --- | --- | --- | --- | --- |',
  ];
  for (const s of sprints) {
    const c = countStates(s.tasks.map((t) => t.status));
    const vc = verifyCounts(s.tasks.flatMap((t) => t.verifies));
    const ex = [...s.exits.values()];
    const rel = `${s.dirName}/${path.basename(s.file)}`;
    rows.push(`| [${s.sprintId}](${rel}) | ${s.tasks.length} | ${c.DONE} / ${c.IP} / ${c.NS} | ${vc.pass} / ${vc.total} | ${ex.filter((e) => e.result === 'PASS').length} / ${ex.length} | ${sprintState(s)} |`);
  }
  return rows.join('\n');
}

function checklistBody(only) {
  const out = [];
  out.push('Legend: `[x]` is true, `[ ]` is false. Boxes are generated from the owning records: a task box follows the sprint `Task status`; an AC box is true when every VERIFY row citing it is PASS; a VERIFY box is true only for `PASS` with a per-task evidence link (checked by `--check`); exit boxes follow the `Result` column of the owning exit table.');
  out.push('');
  out.push('Do not tick boxes by hand. Change the owning record (sprint `Task status`, checkbox, VERIFY `Actual result` and evidence link, or exit `Result`), then run `node ops/progress/progress-sync.mjs --write`.');
  out.push('');
  for (const p of [only]) {
    const st = sprints.filter((s) => s.dirName === p.dirName).flatMap((s) => s.tasks.map((t) => t.status));
    const c = countStates(st);
    out.push(`### ${p.id} · ${p.title}`);
    out.push('');
    out.push(`- [${box(phaseState(p) === 'DONE')}] **Phase ${p.id} DONE** — tasks DONE ${c.DONE}/${st.length}, status \`${phaseState(p)}\``);
    for (const e of p.exits) out.push(`- [${box(e.result === 'PASS')}] \`${e.id}\` · ${e.label} — \`${e.result}\``);
    out.push('');
    for (const s of p.sprints) {
      const sc2 = countStates(s.tasks.map((t) => t.status));
      out.push(`#### ${s.sprintId} · ${s.title}`);
      out.push('');
      out.push(`- [${box(sprintState(s) === 'DONE' && [...s.exits.values()].every((e) => e.result === 'PASS'))}] **Sprint ${s.sprintId} DONE** — tasks DONE ${sc2.DONE}/${s.tasks.length}, status \`${sprintState(s)}\``);
      for (const e of s.exits.values()) out.push(`- [${box(e.result === 'PASS')}] \`${e.id}\` · ${e.label} — \`${e.result}\``);
      out.push('');
      for (const t of s.tasks) {
        const vp = t.verifies.filter((v) => v.result === 'PASS').length;
        out.push(`##### ${t.id} · ${t.title}`);
        out.push('');
        out.push(`- [${box(t.status === 'DONE')}] **Task ${t.id} DONE** — status \`${t.status}\`, VERIFY PASS ${vp}/${t.verifies.length}`);
        out.push('  - AC');
        for (const a of t.acStates) out.push(`    - [${box(a.pass)}] \`${a.id}\` · ${short(a.name, 150)}`);
        out.push('  - VERIFY');
        for (const v of t.verifies) out.push(`    - [${box(v.result === 'PASS')}] \`${v.id}\` · ${short(v.title, 150)} — \`${v.result}\``);
        out.push('');
      }
    }
  }
  return out.join('\n');
}

// ---------- PROGRESS.md regions ---------------------------------------------------------
// ---------- per-phase checklist files and PROGRESS index ---------------------------------
const CHECKLIST_DIR = path.join(IMPL, 'Checklists');
const checklistPath = (p) => path.join(CHECKLIST_DIR, `${p.id}_Checklist.md`);
function phaseChecklistFile(p) {
  return `# ${p.id} granular checklist\n\n> Generated by \`ops/progress/progress-sync.mjs\` from the ${p.id} phase plan and its sprint records. Do not edit by hand. Index: [PROGRESS section 13](../PROGRESS.md#13-granular-checklist).\n\n${checklistBody(p)}\n`;
}
function checklistIndexBody() {
  const rows = [
    'Each phase has its own generated checklist file. Boxes come from the owning records and must not be ticked by hand. To change a box, change its owning record (sprint `Task status` and checkbox, VERIFY `Result` and evidence link, or exit `Result`), then run `node ops/progress/progress-sync.mjs --write`.',
    '',
    '| Phase | Checklist | Tasks DONE | VERIFY PASS / total | Phase exits PASS |',
    '| --- | --- | --- | --- | --- |',
  ];
  for (const p of phases) {
    const st = sprints.filter((s) => s.dirName === p.dirName).flatMap((s) => s.tasks.map((t) => t.status));
    const c = countStates(st);
    const vs = verifyCounts(sprints.filter((s) => s.dirName === p.dirName).flatMap((s) => s.tasks.flatMap((t) => t.verifies)));
    rows.push(`| ${p.id} | [${p.id}_Checklist.md](Checklists/${p.id}_Checklist.md) | ${c.DONE} / ${st.length} | ${vs.pass} / ${vs.total} | ${p.exits.filter((e) => e.result === 'PASS').length} / ${p.exits.length} |`);
  }
  rows.push('');
  rows.push('_Generated by `ops/progress/progress-sync.mjs`. Do not edit by hand._');
  return rows.join('\n');
}

const REGIONS = [
  { name: 'TOTALS', header: '| Inventory | Total |', body: totalsBody },
  { name: 'PHASES', header: '| Phase | Authored tasks |', body: phasesBody },
  { name: 'SPRINTS', header: '| Sprint | Tasks |', body: sprintsBody },
];
const CHECK_BEGIN = '<!-- BEGIN:CHECKLIST -->';
const CHECK_END = '<!-- END:CHECKLIST -->';
const CHECK_HEADING = '## 13. Granular checklist';

function applyRegions(text) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  let out = text;
  for (const r of REGIONS) {
    const begin = `<!-- BEGIN:${r.name} -->`;
    const end = `<!-- END:${r.name} -->`;
    const body = r.body();
    if (out.includes(begin)) {
      const a = out.indexOf(begin);
      const b = out.indexOf(end);
      if (b < 0) throw new Error(`${r.name} end marker missing`);
      out = out.slice(0, a) + begin + eol + body.split('\n').join(eol) + eol + out.slice(b);
    } else {
      const lines = out.split(/\r?\n/);
      const i = lines.findIndex((l) => l.startsWith(r.header));
      if (i < 0) throw new Error(`${r.name}: table header not found in PROGRESS.md`);
      let j = i;
      while (j < lines.length && lines[j].startsWith('|')) j++;
      lines.splice(i, j - i, begin, ...body.split('\n'), end);
      out = lines.join(eol);
    }
  }
  const body = checklistIndexBody();
  if (out.includes(CHECK_BEGIN)) {
    const a = out.indexOf(CHECK_BEGIN);
    const b = out.indexOf(CHECK_END);
    if (b < 0) throw new Error('CHECKLIST end marker missing');
    out = out.slice(0, a) + CHECK_BEGIN + eol + body.split('\n').join(eol) + eol + out.slice(b);
  } else {
    out = out.replace(/\s*$/, '') + eol + eol + CHECK_HEADING + eol + eol + CHECK_BEGIN + eol + body.split('\n').join(eol) + eol + CHECK_END + eol;
  }
  return out;
}

function regionText(text, begin, end) {
  const a = text.indexOf(begin);
  const b = text.indexOf(end);
  if (a < 0 || b < 0) return null;
  return text
    .slice(a + begin.length, b)
    .replace(/\r\n/g, '\n')
    .replace(/^\n/, '')
    .replace(/\n$/, '');
}

const progressText = WRITE ? applyRegions(fs.readFileSync(PROGRESS, 'utf8')) : fs.readFileSync(PROGRESS, 'utf8');
if (WRITE) {
  fs.writeFileSync(PROGRESS, progressText, 'utf8');
  fs.mkdirSync(CHECKLIST_DIR, { recursive: true });
  for (const p of phases) fs.writeFileSync(checklistPath(p), phaseChecklistFile(p), 'utf8');
} else {
  for (const r of REGIONS) {
    const cur = regionText(progressText, `<!-- BEGIN:${r.name} -->`, `<!-- END:${r.name} -->`);
    if (cur === null) err(`PROGRESS.md is missing the ${r.name} region; run --write`);
    else if (cur !== r.body().replace(/\r?\n$/, '')) err(`PROGRESS.md ${r.name} region is out of date; run --write`);
  }
  const cur = regionText(progressText, CHECK_BEGIN, CHECK_END);
  if (cur === null) err('PROGRESS.md is missing the CHECKLIST region; run --write');
  else if (cur !== checklistIndexBody()) err('PROGRESS.md checklist index is out of date; run --write');
  for (const p of phases) {
    const f = checklistPath(p);
    if (!fs.existsSync(f)) err(`${path.basename(f)} is missing; run --write`);
    else if (fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') !== phaseChecklistFile(p)) err(`${path.basename(f)} is out of date; run --write`);
  }
}

// ---------- report --------------------------------------------------------------------------
const errors = problems.filter((p) => p.startsWith('ERROR'));
console.log(`Mode: ${WRITE ? 'write' : 'check'}`);
console.log(`Tasks: ${tasks.length} | DONE ${sc.DONE} | IN PROGRESS ${sc.IP} | NOT STARTED ${sc.NS} | BLOCKED ${sc.BLOCKED}`);
console.log(`Phases: ${phases.map((p) => `${p.id}=${phaseState(p)}`).join(' ')}`);
console.log(`VERIFY rows: ${allVer.total} | PASS ${allVer.pass} | NOT RUN ${allVer.notRun} | FAIL ${allVer.fail}`);
console.log(`Acceptance criteria satisfied: ${acPass}/${allAc.length}`);
console.log(`Errors: ${errors.length}`);
for (const p of errors.slice(0, 200)) console.log(`  ${p}`);
if (errors.length > 200) console.log(`  … ${errors.length - 200} more`);
process.exitCode = errors.length ? 1 : 0;
