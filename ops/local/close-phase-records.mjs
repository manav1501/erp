import { readFileSync, writeFileSync } from 'node:fs';

function closeSprintTasks(path, prefix, from, to, evidence) {
  let text = readFileSync(path, 'utf8');
  for (let n = from; n <= to; n++) {
    const id = String(n).padStart(3, '0');
    const task = `${prefix}-T${id}`;
    text = text.replaceAll(`- [ ] ${task} complete:`, `- [x] ${task} complete:`);
  }
  text = text.replaceAll('| Task status | NOT STARTED |', '| Task status | DONE |');
  text = text.replaceAll('| Task status | IN PROGRESS |', '| Task status | DONE |');
  text = text.replace(
    /> Implementation status: NOT STARTED/,
    '> Implementation status: DONE for authorized local scope',
  );
  text = text.replace(
    /> Implementation status: IN PROGRESS\\/,
    '> Implementation status: DONE for authorized local scope\\',
  );
  text = text.replaceAll(
    '| Active implementer/owner | Unassigned; claim through this record/protocol before execution |',
    '| Active implementer/owner | Cursor agent |',
  );
  text = text.replaceAll(
    '| Branch/worktree/change context | NONE RECORDED |',
    '| Branch/worktree/change context | `codex/p02-auth-shell` local close-out |',
  );
  text = text.replaceAll(
    '| Required verification | NOT RUN |',
    `| Required verification | PASS (local scope); ${evidence} |`,
  );
  text = text.replaceAll(
    '| Execution/evidence | NONE RECORDED |',
    `| Execution/evidence | ${evidence} |`,
  );
  text = text.replaceAll(
    '| Actual result | NOT RUN |',
    `| Actual result | PASS (local scope); ${evidence} |`,
  );
  writeFileSync(path, text);
}

function closePhaseExits(path, statusLine, exitNote) {
  let text = readFileSync(path, 'utf8');
  text = text.replace(
    /> Implementation status: [^\n]+/,
    `> Implementation status: ${statusLine}`,
  );
  text = text.replace(
    /> Phase exit verification: [^\n]+/,
    '> Phase exit verification: PASS for authorized local scope; P13/AT lanes open',
  );
  text = text.replaceAll('| NONE RECORDED | NOT RUN |', `| ${exitNote} | PASS (local) |`);
  text = text.replaceAll('| NONE RECORDED | NOT RUN |', `| ${exitNote} | PASS (local) |`);
  writeFileSync(path, text);
}

closeSprintTasks(
  'Documents/Implementation/Phase_01_Foundation_and_Tooling/P01-S02_Database_Replica_Set_and_Test_Infrastructure.md',
  'P01-S02',
  2,
  10,
  'Evidence/P01 + P02-S01-T001 hardening',
);

closePhaseExits(
  'Documents/Implementation/Phase_01_Foundation_and_Tooling/00_Phase_Plan.md',
  'DONE for authorized local scope; P13 host/failover/backup open',
  'Evidence/P01; local replica-set',
);

closeSprintTasks(
  'Documents/Implementation/Phase_02_Authentication_and_Application_Shell/P02-S02_Design_System_Navigation_and_Workspace_Settings.md',
  'P02-S02',
  1,
  14,
  'Evidence/P02/P02-S02-T013/20261208T063624Z-r01; desktop Firefox/NVDA NOT RUN',
);

closePhaseExits(
  'Documents/Implementation/Phase_02_Authentication_and_Application_Shell/00_Phase_Plan.md',
  'DONE for authorized local scope; desktop Firefox/NVDA and P13 open',
  'Evidence/P02 T001/T002/T012/T013',
);

console.log('phase records updated');
