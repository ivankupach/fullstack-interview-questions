<div align="center">

<picture>
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.png">
  <img src="./assets/banner-dark.png" alt="Fullstack Interview Questions and Answers: short answer first, then code, diagrams and the follow-up question" width="100%">
</picture>

# Fullstack Interview Questions & Answers

**A free question bank for JavaScript, TypeScript, React, Next.js, React Native, Node.js, NestJS, SQL and PostgreSQL, API design, system design, AWS, DevOps, security, testing and AI engineering interviews.**

[![Stars](https://img.shields.io/github/stars/ivankupach/fullstack-interview-questions?style=flat-square&logo=github&label=stars&color=2f81f7)](https://github.com/ivankupach/fullstack-interview-questions)
[![Forks](https://img.shields.io/github/forks/ivankupach/fullstack-interview-questions?style=flat-square&logo=github&label=forks&color=2f81f7)](https://github.com/ivankupach/fullstack-interview-questions/forks)
[![Last commit](https://img.shields.io/github/last-commit/ivankupach/fullstack-interview-questions?style=flat-square&label=last%20update&color=2f81f7)](https://github.com/ivankupach/fullstack-interview-questions/commits/main)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-3fb950?style=flat-square)](#contribute)
[![License: MIT](https://img.shields.io/badge/license-MIT-3fb950?style=flat-square)](./LICENSE)

[**Topics**](#topics) · [**Popular questions**](#popular-questions) · [**Study plans**](#study-plans) · [**Contribute**](#contribute) · [**Hall of fame**](#hall-of-fame)

<!-- NUMBERS:START -->
<table align="center"><tr>
<td align="center"><b>864</b><br><sub>questions</sub></td>
<td align="center"><b>19</b><br><sub>topics</sub></td>
<td align="center"><b>953</b><br><sub>code samples</sub></td>
<td align="center"><b>160</b><br><sub>diagrams</sub></td>
<td align="center"><b>217</b><br><sub>🟢 junior</sub></td>
<td align="center"><b>394</b><br><sub>🟡 middle</sub></td>
<td align="center"><b>253</b><br><sub>🔴 senior</sub></td>
</tr></table>
<!-- NUMBERS:END -->

</div>

Every question is answered the way you would answer it in the room:

1. **The short answer** you can say out loud.
2. **The details**: how it works, trade-offs, working code, comparison tables and diagrams.
3. **The follow-up**, on most questions: what the interviewer asks next, with the answer.

Questions are tagged by level. `🟢 Junior` is what you should know cold, `🟡 Middle` is how things work under the hood, and `🔴 Senior` is production experience, architecture and failure modes.

> [!TIP]
> **Did an answer help you?** Star the repo so you can find it again, then [add one follow-up](./HELP_WANTED.md) for the next reader. It takes one or two sentences.

## What's new

**December 2026**

- **New topic: [AI Engineering](./ai/README.md).** Claude Code and Codex in real teams: agent setup, rollout in large companies, security, cost, code review, and the AI-enabled interview.
- **Updated for new releases:** Node.js 26, TypeScript 7.1, React 19.3, Next.js 16.5, PostgreSQL 19 and ES2026.
- **Four JavaScript answers corrected** thanks to [reader reports](#hall-of-fame).

## Topics

<!-- TOPICS:START -->
| Topic | What it covers | Questions | 🟢 | 🟡 | 🔴 | Diagrams |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Frontend** | | | | | | |
| [JavaScript](./javascript/README.md) | Closures, event loop, prototypes, async, implement-it-yourself | 49 | 15 | 22 | 12 | 7 |
| [TypeScript](./typescript/README.md) | Generics, narrowing, conditional & mapped types, tsconfig | 43 | 10 | 19 | 14 | 4 |
| [React](./react/README.md) | Hooks, rendering, concurrent features, React 19, performance | 47 | 16 | 21 | 10 | 7 |
| [Next.js](./nextjs/README.md) | App Router, Server Components, caching, Server Actions | 42 | 10 | 18 | 14 | 8 |
| [React Native](./react-native/README.md) | New Architecture, Hermes, navigation, performance, Expo & releases | 45 | 12 | 20 | 13 | 8 |
| [HTML, CSS & Browser](./frontend/README.md) | Layout, browser internals, web performance, accessibility | 48 | 14 | 24 | 10 | 7 |
| **Backend & data** | | | | | | |
| [Node.js](./nodejs/README.md) | Event loop, libuv, streams, workers, production Node | 46 | 12 | 21 | 13 | 7 |
| [NestJS](./nestjs/README.md) | Modules, DI & scopes, request lifecycle, guards, testing | 47 | 12 | 22 | 13 | 8 |
| [Backend](./backend/README.md) | Auth, caching, queues, concurrency, rate limiting, architecture | 46 | 13 | 20 | 13 | 9 |
| [API Design](./api/README.md) | REST, GraphQL, gRPC, pagination, idempotency, versioning | 47 | 12 | 22 | 13 | 9 |
| [Databases](./databases/README.md) | SQL, transactions, isolation, indexes, replication, NoSQL | 49 | 13 | 23 | 13 | 11 |
| [PostgreSQL](./postgres/README.md) | MVCC, vacuum, EXPLAIN, index types, locking, replication | 50 | 11 | 23 | 16 | 8 |
| **Architecture & ops** | | | | | | |
| [System Design](./system-design/README.md) | Concepts + case studies with architecture diagrams | 32 | 1 | 16 | 15 | 18 |
| [Microservices](./microservices/README.md) | DDD, sagas, outbox, Kafka, resilience patterns | 42 | 8 | 20 | 14 | 10 |
| [AWS](./aws/README.md) | IAM, VPC, Lambda, S3, DynamoDB, SQS/SNS, DR & cost | 48 | 13 | 21 | 14 | 9 |
| [DevOps](./devops/README.md) | Docker, Kubernetes, CI/CD, IaC, observability | 49 | 13 | 21 | 15 | 10 |
| [Web Security](./security/README.md) | OWASP, XSS, CSRF, SSRF, auth & session security | 47 | 13 | 20 | 14 | 9 |
| [Testing](./testing/README.md) | Unit/integration/e2e, RTL, Playwright, mocking, flaky tests | 41 | 11 | 19 | 11 | 6 |
| **Working with AI** | | | | | | |
| [AI Engineering](./ai/README.md) | Claude Code & Codex, team setup, enterprise rollout, agent security, evals | 46 | 8 | 22 | 16 | 5 |
| **Total** | | **864** | **217** | **394** | **253** | **160** |
<!-- TOPICS:END -->

## Popular questions

| Topic | Start with these |
| --- | --- |
| **JavaScript** | [Event loop](./javascript/README.md#24-how-does-the-event-loop-work-macrotasks-vs-microtasks) · [Closures](./javascript/README.md#10-what-is-a-closure) · [Implement `debounce` and `throttle`](./javascript/README.md#34-implement-debounce-and-throttle) |
| **TypeScript** | [`type` vs `interface`](./typescript/README.md#1-type-vs-interface-what-is-the-difference-and-which-should-you-use) |
| **React and Next.js** | [Virtual DOM](./react/README.md#1-what-is-the-virtual-dom-and-why-does-react-use-it) · [`useEffect` and cleanup](./react/README.md#11-how-does-useeffect-work-explain-dependencies-and-cleanup) · [Server vs Client Components](./nextjs/README.md#9-what-are-server-components-and-client-components) |
| **Node.js and backend** | [Event loop phases](./nodejs/README.md#4-explain-the-nodejs-event-loop-and-its-phases-how-does-it-differ-from-the-browsers) · [Sessions vs JWT](./backend/README.md#8-sessions-vs-jwt-how-do-they-compare-and-which-should-you-choose) |
| **Databases** | [Isolation levels](./databases/README.md#20-what-are-transaction-isolation-levels-and-which-anomalies-does-each-allow) · [B-tree indexes](./databases/README.md#24-what-is-a-database-index-and-how-does-a-b-tree-index-work-hash-vs-b-tree) · [CAP and PACELC](./databases/README.md#36-explain-the-cap-theorem-and-pacelc) · [MVCC in PostgreSQL](./postgres/README.md#12-how-does-mvcc-work-in-postgresql-xmin-xmax-tuple-visibility) |
| **APIs** | [REST vs GraphQL vs gRPC vs tRPC](./api/README.md#33-rest-vs-graphql-vs-grpc-vs-trpc-how-do-you-choose) · [CORS](./api/README.md#26-what-is-cors-and-why-does-the-same-origin-policy-exist) |
| **Architecture** | [Design a URL shortener](./system-design/README.md#20-design-a-url-shortener) · [Saga orchestrator](./microservices/README.md#23-implement-a-saga-orchestrator-with-compensations) |
| **DevOps and security** | [Docker image vs container](./devops/README.md#7-what-is-the-difference-between-a-docker-image-and-a-container) · [OWASP Top 10](./security/README.md#1-what-is-the-owasp-top-10-and-what-does-the-2025-edition-contain) |
| **AI engineering** | [Ticket to merged PR with an agent](./ai/README.md#7-how-do-you-take-a-feature-from-ticket-to-merged-pr-with-an-agent) · [A professional team setup](./ai/README.md#19-what-does-a-professional-agent-setup-for-a-team-repository-look-like) · [Rollout to 500 engineers](./ai/README.md#21-how-would-you-roll-out-coding-agents-to-500-engineers) · [Prompt injection](./ai/README.md#28-what-is-prompt-injection-and-why-cant-you-just-filter-it-out) |

## Study plans

| You are preparing for | Read in this order |
| --- | --- |
| **Frontend** | [JavaScript](./javascript/README.md) → [TypeScript](./typescript/README.md) → [React](./react/README.md) → [HTML, CSS & Browser](./frontend/README.md) → [Next.js](./nextjs/README.md) → [Testing](./testing/README.md) |
| **Backend** | [Node.js](./nodejs/README.md) → [Backend](./backend/README.md) → [Databases](./databases/README.md) → [PostgreSQL](./postgres/README.md) → [API Design](./api/README.md) → [NestJS](./nestjs/README.md) |
| **Fullstack** | [JavaScript](./javascript/README.md) → [React](./react/README.md) → [Node.js](./nodejs/README.md) → [Databases](./databases/README.md) → [API Design](./api/README.md) → [Web Security](./security/README.md) |
| **Mobile** | [JavaScript](./javascript/README.md) → [React](./react/README.md) → [React Native](./react-native/README.md) → [API Design](./api/README.md) → [Testing](./testing/README.md) |
| **Senior and lead** | [System Design](./system-design/README.md) → [Microservices](./microservices/README.md) → [AWS](./aws/README.md) → [DevOps](./devops/README.md) → [AI Engineering](./ai/README.md) |

**Studying:** read only the question, answer it out loud, then compare. **Interviewing others:** pick by level and use the follow-ups to see how deep the knowledge goes.

## Contribute

> [!IMPORTANT]
> **Leave one thing better than you found it.** The first four reader reports were all correct, and each one changed an answer. You will spot something too: a wrong detail, an old version, a question you were asked that is missing here.

<div align="center">

[![Contributors](https://img.shields.io/github/contributors/ivankupach/fullstack-interview-questions?style=for-the-badge&label=contributors&color=2f81f7)](https://github.com/ivankupach/fullstack-interview-questions/graphs/contributors)
[![Reports resolved](https://img.shields.io/github/issues-closed/ivankupach/fullstack-interview-questions?style=for-the-badge&label=reports&color=3fb950)](https://github.com/ivankupach/fullstack-interview-questions/issues?q=is%3Aissue%20state%3Aclosed)
[![Open reports](https://img.shields.io/github/issues/ivankupach/fullstack-interview-questions?style=for-the-badge&label=reports&color=d4a72c)](https://github.com/ivankupach/fullstack-interview-questions/issues)

</div>

### Pick one

| | What it takes | Start here |
| --- | --- | --- |
| 🐛 **Report a mistake** or an outdated answer | One short form | [**Report it →**](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=mistake.yml) |
| 💬 **Share a question** you were asked | The question and the topic, no answer needed | [**Share it →**](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=question.yml) |
| ✏️ **Write a follow-up** | One or two sentences, edited in the browser | [**Choose a question →**](./HELP_WANTED.md) |
| 🧠 **Improve an answer** or add a new question | A pull request in the standard format | [**Read the guide →**](./CONTRIBUTING.md) |

### Follow-ups we still need

<!-- PROGRESS:START -->
**675 of 864** questions have a follow-up. **189 are still open**, all in these topics:

| Topic | Progress | Written | Still open | |
| --- | --- | ---: | ---: | --- |
| JavaScript | `██░░░░░░░░` | 9 of 49 | **40** | [Pick one](./HELP_WANTED.md#javascript) |
| HTML, CSS & Browser | `██░░░░░░░░` | 11 of 48 | **37** | [Pick one](./HELP_WANTED.md#html-css--browser) |
| API Design | `██░░░░░░░░` | 11 of 47 | **36** | [Pick one](./HELP_WANTED.md#api-design) |
| Next.js | `███░░░░░░░` | 13 of 42 | **29** | [Pick one](./HELP_WANTED.md#nextjs) |
| DevOps | `█████░░░░░` | 25 of 49 | **24** | [Pick one](./HELP_WANTED.md#devops) |
| Testing | `████░░░░░░` | 18 of 41 | **23** | [Pick one](./HELP_WANTED.md#testing) |
<!-- PROGRESS:END -->

### Hall of fame

Everyone whose report or pull request is accepted is listed here.

| | Contributor | What they improved |
| :---: | --- | --- |
| <img src="https://github.com/senocular.png?size=80" width="40" height="40" alt=""> | [**senocular**](https://github.com/senocular) | JavaScript: equality algorithms ([#1](https://github.com/ivankupach/fullstack-interview-questions/issues/1)), `var` in modules ([#2](https://github.com/ivankupach/fullstack-interview-questions/issues/2)), `document.all` ([#3](https://github.com/ivankupach/fullstack-interview-questions/issues/3)) |
| <img src="https://github.com/Jeff-Mott-OR.png?size=80" width="40" height="40" alt=""> | [**Jeff-Mott-OR**](https://github.com/Jeff-Mott-OR) | JavaScript: composition vs inheritance ([#4](https://github.com/ivankupach/fullstack-interview-questions/issues/4)) |
| ➕ | **You?** | [Report a mistake](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=mistake.yml) or [write a follow-up](./HELP_WANTED.md) |

## License

[MIT](./LICENSE). Use it to study, to teach and to interview.

<div align="center">

**Good luck with your interview.** When you get a question that is not here, come back and [share it](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=question.yml).

</div>
