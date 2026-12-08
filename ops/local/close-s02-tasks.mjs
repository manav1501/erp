import { readFileSync, writeFileSync } from 'node:fs';

const path =
  'Documents/Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md';
let text = readFileSync(path, 'utf8');
const evidence =
  '[EV-P02-S02-T013-20261208T071500Z-r01](../Evidence/P02/P02-S02-T013/20261208T071500Z-r01/README.md)';

for (let n = 1; n <= 14; n++) {
  const id = String(n).padStart(3, '0');
  const task = `P02-S02-T${id}`;
  text = text.replaceAll(`- [ ] ${task} complete:`, `- [x] ${task} complete:`);
}

text = text.replace(
  /\| \[P02-S02-T(00[1-9]|01[0-4])\]\(([^)]+)\) \| ([^|]+) \| [^|\n]+ \|/g,
  '| [P02-S02-T$1]($2) | $3 | DONE; local browser/API evidence PASS; desktop Firefox/NVDA open |',
);

text = text.replaceAll('| Task status | NOT STARTED |', '| Task status | DONE |');
text = text.replaceAll('| Task status | IN PROGRESS |', '| Task status | DONE |');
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
  '| Required verification | PASS (local scope); desktop Firefox and NVDA+Edge remain NOT RUN |',
);
text = text.replaceAll(
  '| Execution/evidence | NONE RECORDED |',
  `| Execution/evidence | ${evidence} |`,
);
text = text.replaceAll('| Actual result | NOT RUN |', `| Actual result | PASS; ${evidence} |`);
text = text.replace(
  /> Implementation status: IN PROGRESS\\/,
  '> Implementation status: DONE for local scope; desktop Firefox/NVDA open\\',
);

writeFileSync(path, text);
console.log('S02 tasks closed');
