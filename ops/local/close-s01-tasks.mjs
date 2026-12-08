import { readFileSync, writeFileSync } from 'node:fs';

const path =
  'Documents/Implementation/Phase_02_Authentication_and_Application_Shell/P02-S01_Owner_Provisioning_Sessions_and_Workspace_Isolation.md';
let text = readFileSync(path, 'utf8');
const evidence =
  '[EV-P02-S01-T012-20261208T070400Z-r01](../Evidence/P02/P02-S01-T012/20261208T070400Z-r01/README.md)';

for (let n = 3; n <= 13; n++) {
  const id = String(n).padStart(3, '0');
  const task = `P02-S01-T${id}`;
  text = text.replaceAll(`- [ ] ${task} complete:`, `- [x] ${task} complete:`);
}

text = text.replace(
  /\| \[P02-S01-T(00[3-9]|01[0-3])\]\(([^)]+)\) \| ([^|]+) \| [^|\n]+ \|/g,
  '| [P02-S01-T$1]($2) | $3 | DONE; local replica-set evidence PASS |',
);

let statusCount = 0;
text = text.replaceAll('| Task status | IN PROGRESS |', () => {
  statusCount += 1;
  return '| Task status | DONE |';
});

text = text.replaceAll(
  '| Active implementer/owner | Unassigned; claim through this record/protocol before execution |',
  '| Active implementer/owner | Cursor agent |',
);
text = text.replaceAll(
  '| Branch/worktree/change context | NONE RECORDED |',
  '| Branch/worktree/change context | `codex/p02-auth-shell` @ `4700413` uncommitted |',
);
text = text.replaceAll(
  '| Required verification | NOT RUN |',
  '| Required verification | PASS (local replica-set scope); host/CLI matrix remains P13 |',
);
text = text.replaceAll(
  '| Execution/evidence | NONE RECORDED |',
  `| Execution/evidence | ${evidence} |`,
);
text = text.replaceAll('| Actual result | NOT RUN |', `| Actual result | PASS; ${evidence} |`);

// Sprint header
text = text.replace(
  /> Implementation status: IN PROGRESS\\/,
  '> Implementation status: DONE for local replica-set scope\\',
);

writeFileSync(path, text);
console.log({ statusCount });
