#!/usr/bin/env node
// Regenerates everything that is counted from the topic files:
//   README.md       numbers, topics table and follow-up progress (between the <!-- NAME:START/END --> markers)
//   HELP_WANTED.md  the list of questions that still have no follow-up
// Usage: npm run readme
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = 'https://github.com/ivankupach/fullstack-interview-questions';
const groups = [
  ['Frontend', [
    ['javascript', 'JavaScript', 'Closures, event loop, prototypes, async, implement-it-yourself'],
    ['typescript', 'TypeScript', 'Generics, narrowing, conditional & mapped types, tsconfig'],
    ['react', 'React', 'Hooks, rendering, concurrent features, React 19, performance'],
    ['nextjs', 'Next.js', 'App Router, Server Components, caching, Server Actions'],
    ['react-native', 'React Native', 'New Architecture, Hermes, navigation, performance, Expo & releases'],
    ['frontend', 'HTML, CSS & Browser', 'Layout, browser internals, web performance, accessibility'],
  ]],
  ['Backend & data', [
    ['nodejs', 'Node.js', 'Event loop, libuv, streams, workers, production Node'],
    ['nestjs', 'NestJS', 'Modules, DI & scopes, request lifecycle, guards, testing'],
    ['backend', 'Backend', 'Auth, caching, queues, concurrency, rate limiting, architecture'],
    ['api', 'API Design', 'REST, GraphQL, gRPC, pagination, idempotency, versioning'],
    ['databases', 'Databases', 'SQL, transactions, isolation, indexes, replication, NoSQL'],
    ['postgres', 'PostgreSQL', 'MVCC, vacuum, EXPLAIN, index types, locking, replication'],
  ]],
  ['Architecture & ops', [
    ['system-design', 'System Design', 'Concepts + case studies with architecture diagrams'],
    ['microservices', 'Microservices', 'DDD, sagas, outbox, Kafka, resilience patterns'],
    ['aws', 'AWS', 'IAM, VPC, Lambda, S3, DynamoDB, SQS/SNS, DR & cost'],
    ['devops', 'DevOps', 'Docker, Kubernetes, CI/CD, IaC, observability'],
    ['security', 'Web Security', 'OWASP, XSS, CSRF, SSRF, auth & session security'],
    ['testing', 'Testing', 'Unit/integration/e2e, RTL, Playwright, mocking, flaky tests'],
  ]],
  ['Working with AI', [
    ['ai', 'AI Engineering', 'Claude Code & Codex, team setup, enterprise rollout, agent security, evals'],
  ]],
];

const count = (text, re) => (text.match(re) || []).length;

function readTopic([dir, title, desc]) {
  const md = readFileSync(join(root, dir, 'README.md'), 'utf8');
  const questions = md
    .split(/^### (?=\d+\. )/m)
    .slice(1)
    .map((text) => {
      const [, number, name] = text.match(/^(\d+)\. (.+)/);
      return {
        number,
        name,
        // The table of contents already holds the exact GitHub anchor.
        anchor: md.match(new RegExp(`\\]\\(#(${number}-[^)]*)\\)`))?.[1] ?? '',
        hasFollowUp: /^> \*\*Follow-ups?:\*\*/m.test(text),
      };
    });
  const diagrams = join(root, dir, 'diagrams');
  return {
    dir,
    title,
    desc,
    questions,
    open: questions.filter((q) => !q.hasFollowUp),
    junior: count(md, /^`🟢 Junior`/gm),
    middle: count(md, /^`🟡 Middle`/gm),
    senior: count(md, /^`🔴 Senior`/gm),
    code: count(md, /^ *```(?!te?xt\b)\w+/gm),
    diagrams: existsSync(diagrams) ? readdirSync(diagrams).filter((f) => f.endsWith('.png')).length : 0,
  };
}

const data = groups.map(([name, topics]) => [name, topics.map(readTopic)]);
const all = data.flatMap(([, topics]) => topics);
const sum = (key) => all.reduce((n, t) => n + (Array.isArray(t[key]) ? t[key].length : t[key]), 0);
const total = sum('questions');
const open = sum('open');

const cell = (value, label) => `<td align="center"><b>${value}</b><br><sub>${label}</sub></td>`;
const numbers = [
  '<table align="center"><tr>',
  cell(total, 'questions'),
  cell(all.length, 'topics'),
  cell(sum('code'), 'code samples'),
  cell(sum('diagrams'), 'diagrams'),
  cell(sum('junior'), '🟢 junior'),
  cell(sum('middle'), '🟡 middle'),
  cell(sum('senior'), '🔴 senior'),
  '</tr></table>',
].join('\n');

const topicsTable = [
  '| Topic | What it covers | Questions | 🟢 | 🟡 | 🔴 | Diagrams |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
  ...data.flatMap(([name, topics]) => [
    `| **${name}** | | | | | | |`,
    ...topics.map((t) =>
      `| [${t.title}](./${t.dir}/README.md) | ${t.desc} | ${t.questions.length} | ${t.junior} | ${t.middle} | ${t.senior} | ${t.diagrams} |`),
  ]),
  `| **Total** | | **${total}** | **${sum('junior')}** | **${sum('middle')}** | **${sum('senior')}** | **${sum('diagrams')}** |`,
].join('\n');

const bar = (done, of) => {
  const filled = Math.round((done / of) * 10);
  return `\`${'█'.repeat(filled)}${'░'.repeat(10 - filled)}\``;
};
const wanted = all.filter((t) => t.open.length).sort((a, b) => b.open.length - a.open.length);
const anchorOf = (title) => title.toLowerCase().replace(/[^\p{L}\p{N}\- ]/gu, '').replace(/ /g, '-');
const progress = open === 0
  ? 'Every question has a follow-up. Thank you!'
  : [
      `**${total - open} of ${total}** questions have a follow-up. **${open} are still open**, all in these topics:`,
      '',
      '| Topic | Progress | Written | Still open | |',
      '| --- | --- | ---: | ---: | --- |',
      ...wanted.map((t) => {
        const done = t.questions.length - t.open.length;
        return `| ${t.title} | ${bar(done, t.questions.length)} | ${done} of ${t.questions.length} | **${t.open.length}** | [Pick one](./HELP_WANTED.md#${anchorOf(t.title)}) |`;
      }),
    ].join('\n');

const readmePath = join(root, 'README.md');
let readme = readFileSync(readmePath, 'utf8');
for (const [name, content] of Object.entries({ NUMBERS: numbers, TOPICS: topicsTable, PROGRESS: progress })) {
  const block = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*(<!-- ${name}:END -->)`);
  if (!block.test(readme)) throw new Error(`README.md has no ${name} markers`);
  readme = readme.replace(block, (_, start, end) => `${start}\n${content}\n${end}`);
}
writeFileSync(readmePath, readme);

const helpWanted = `<!-- Generated by \`npm run readme\`. Do not edit by hand. -->
# Help wanted: ${open} follow-ups

A follow-up is what the interviewer asks next, with a one-line answer. It is the smallest useful contribution here: one or two sentences, no local setup.

> **Follow-up:** Are classes hoisted? Yes, same as \`let\`: they exist in the TDZ until the \`class\` statement is evaluated.

**How to add one**

1. Pick a question below and read its answer.
2. Open the topic with its **Edit in the browser** link. GitHub creates a fork for you.
3. Add a line that starts with \`> **Follow-up:**\` just above that question's "Back to top" link, with an empty line on both sides.
4. Propose the change as a pull request. One follow-up is enough.

This list is updated by \`npm run readme\`, so you do not need to edit this file.

${wanted.map((t) => `## ${t.title}

${t.open.length} open · [Edit in the browser](${repo}/edit/main/${t.dir}/README.md)

${t.open.map((q) => `- [${q.number}. ${q.name.replace(/[[\]]/g, '\\$&')}](./${t.dir}/README.md#${q.anchor})`).join('\n')}
`).join('\n')}`;
writeFileSync(join(root, 'HELP_WANTED.md'), helpWanted);

console.log(`${all.length} topics, ${total} questions, ${open} without a follow-up`);
