#!/usr/bin/env node
// Independently compare the migrated inventory against the recorded pre-migration Git revision.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readModel, validateModel } from './progress-model.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const impl = path.join(root, 'Documents/Implementation');
const model = readModel(impl);
const revision = model.migration.sourceRevision;
const git = (...args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
const files = git('ls-tree', '-r', '--name-only', revision, '--', 'Documents/Implementation')
  .trim()
  .split('\n')
  .filter((f) => /Phase_\d{2}_[^/]+\/(?:00_Phase_Plan|P\d{2}-S\d{2}_[^/]+)\.md$/.test(f));
const normalize = (row, file) =>
  row.replace(/\[([^\n]*?)\]\(([^)\n]+)\)/g, (full, label, url) => {
    if (/^[a-z]+:/i.test(url)) return full;
    const [target, fragment] = url.split('#');
    let absolute = target ? path.resolve(path.dirname(file), target) : file;
    if (target && !fs.existsSync(absolute) && fs.existsSync(path.resolve(impl, target)))
      absolute = path.resolve(impl, target);
    return `[${label}](${path.relative(root, absolute).replace(/\\/g, '/')}${fragment ? '#' + fragment : ''})`;
  });
const rows = (text) =>
  text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((l) =>
      /^\| P\d{2}-(?:S\d{2}-)?(?:T\d{3}-VERIFY-\d+|EXIT-\d+|INTEGRATION-\d+|V\d+|ENTRY-\d+)/.test(
        l,
      ),
    );
const actualRows = new Map();
for (const file of model.sprints.filter((s) => s.phase === 'P14').map((s) => s.file)) {
  for (const row of rows(fs.readFileSync(file, 'utf8'))) {
    const key = normalize(row, file);
    actualRows.set(key, (actualRows.get(key) ?? 0) + 1);
  }
}
const errors = validateModel(model, { auditMigration: true });
const originalTasks = new Set();
let matched = 0;
for (const relative of files) {
  const file = path.join(root, relative),
    text = git('show', `${revision}:${relative}`);
  for (const m of text.matchAll(/^### (P\d{2}-S\d{2}-T\d{3})\s*$/gm)) originalTasks.add(m[1]);
  for (const row of rows(text)) {
    // Semicolon/range references in requirement cells are context, not check definitions.
    const id = row.split('|')[1].trim().match(/^\S+/)[0];
    if (
      /-EXIT-|-INTEGRATION-/.test(id) &&
      !/^P\d{2}-(?:S\d{2}-)?(?:EXIT|INTEGRATION)-\d+$/.test(id)
    )
      continue;
    const key = normalize(row, file),
      available = actualRows.get(key) ?? 0;
    if (!available) errors.push(`${relative}: original procedure/result not preserved: ${id}`);
    else {
      actualRows.set(key, available - 1);
      matched++;
    }
  }
}
const mapped = new Set(model.migration.tasks.map((t) => t.sourceTask));
for (const id of originalTasks)
  if (!mapped.has(id)) errors.push(`${id}: original task omitted from migration`);
for (const id of mapped)
  if (!originalTasks.has(id))
    errors.push(`${id}: migration source task absent at original revision`);
console.log(
  `Baseline: ${revision}; ${files.length} source phase/sprint files; ${originalTasks.size} original tasks`,
);
console.log(`Original procedure rows/results preserved: ${matched}`);
console.log(`Errors: ${errors.length}`);
for (const error of errors.slice(0, 60)) console.log(`  ERROR ${error}`);
process.exitCode = errors.length ? 1 : 0;
