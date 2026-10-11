# Learning app: foundation + flashcards (sub-project 1)

**Date:** 2026-10-11
**Status:** Approved design, pending implementation plan

## Goal

A local, interactive web app for studying every question in this repo faster than reading the READMEs. It covers all topics and levels and is not tied to any one interview. This first sub-project delivers the shared foundation (data pipeline, browsing, reading) and the flashcard mode with spaced repetition.

## Roadmap context

| # | Sub-project | Status |
| --- | --- | --- |
| 1 | Foundation + flashcards (this spec) | Designing |
| 2 | Multiple-choice quiz (generated MCQ bank stored as JSON) | Later, own spec |
| 3 | Code playground (Monaco + tests in a sandboxed iframe) | Later, own spec |
| 4 | Diagram practice | Later, own spec |

Sub-projects 2–4 plug into the question record and progress store defined here.

## Decisions

- **Local only.** It runs on localhost, is not deployed, and has no accounts.
- **Self-grading only.** No AI grading, no API key, no server. It is a fully static app.
- **Stack:** Vite + React + TypeScript + Tailwind, in `app/` with its own `package.json`.
- **The markdown is the single source of truth.** The app never stores question content of its own.

## Architecture

```
fullstack-interview-questions/
├── app/
│   ├── package.json
│   ├── scripts/build-data.mjs     # parses ../<topic>/README.md → public/data/
│   ├── public/data/               # generated, gitignored
│   │   ├── index.json             # metadata for all questions
│   │   └── <topic>.json           # full bodies for one topic, loaded lazily
│   └── src/
└── package.json                   # root script "app": build data, then start vite dev
```

`npm run app` (from the repo root) runs the parser, then starts the Vite dev server. The parser also runs before `vite build`.

Topics are discovered as the top-level directories that contain a `README.md` matching the question format. `prep/` and other non-topic directories are skipped.

### Question record

```ts
type Level = "junior" | "middle" | "senior";

interface Question {
  id: string;          // `${topic}-${n}`, e.g. "react-2"
  topic: string;       // directory name
  section: string;     // nearest preceding "## " heading
  n: number;
  title: string;       // text after "### N. "
  level: Level;        // from 🟢 Junior / 🟡 Middle / 🔴 Senior
  tags: string[];      // `#tag` tokens on the level line, without "#"
  short: string;       // first paragraph after the level line (markdown)
  body: string;        // the rest of the answer, markdown, excluding follow-up and back-to-top link
  followUp?: string;   // text of the "> **Follow-up:**" blockquote, if present
  diagrams: { mmd?: string; png: string; alt: string }[]; // png path rewritten for the app; mmd source inlined when the .mmd file exists
}
```

`index.json` contains every field except `body`, `followUp` and `diagrams`. `<topic>.json` contains the full records for that topic.

### Parsing rules

Input format (consistent across all topic READMEs):

```
## <Section>
### <n>. <Title>
`🟡 Middle` · `#tag1` `#tag2`
<short answer paragraph>
<body…>
> **Follow-up:** <text>
[↑ Back to top](#table-of-contents)
```

- The table of contents before the first `## ` section heading is ignored.
- The parser fails the build, naming the file and the question, when a question has no level line, the level is unknown, or there are duplicate `n` values within a topic.
- Image references like `./diagrams/x.png` are rewritten to paths served by the app (copied into `public/data/assets/<topic>/`). Body images that are diagrams are rendered with Mermaid from the `.mmd` source, so they follow the light/dark theme, and fall back to the PNG when the source is missing or fails to render.

### Stable IDs

The ID is `topic-n`. Renumbering questions shifts their progress to whichever question takes the old number. This is acceptable for a personal tool. To surface it, the progress store saves each card's title, and the app shows a small notice that lists cards whose stored title no longer matches the current one.

## Screens

Hash routing (`#/…`), so the app works without any server configuration.

1. **Dashboard (`#/`):** one card per topic showing counts of new, learning (❌/🟡) and known (✅) questions, split by level. It also shows a "Due today: N" button that starts a review session, and the current daily streak.
2. **Browse (`#/topic/:topic`):** sections and questions, filterable by level, tag and status (new / ❌ / 🟡 / ✅). Search (`/`) matches across all topics' titles and tags.
3. **Question reader (`#/q/:id`):** the short answer is highlighted at the top, followed by the rendered body (GFM tables, syntax-highlighted code, Mermaid diagrams) and the follow-up. Prev/next goes through the topic's questions, and the reader shows the card's study status.
4. **Study session (`#/study`):**
   - **Setup:** pick topics (multi), levels (multi), mode (due only / new only / mixed) and size (default 20).
   - **Card front:** title, level and tags, plus an optional ungraded textarea for typing a recall attempt.
   - **Reveal (`space`):** shows the short answer, with a "Show full answer" toggle that expands the body and diagrams.
   - **Grade:** `1` ❌ Blank, `2` 🟡 Shaky, `3` ✅ Got it. A ❌ card is put back later in the same session.
   - **Summary:** per-grade counts, the list of ❌ cards and a "Review mistakes now" button.
5. **Settings (`#/settings`):** export progress as JSON, import progress (with validation and a confirmation before overwriting), reset progress, and switch the theme.

Keyboard: `j/k` next/prev, `space` reveal, `1/2/3` grade, `/` search, `Esc` close/back. Keyboard shortcuts are ignored while the textarea has focus, except `Esc`, which blurs it.

## Spaced repetition

A simplified SM-2 scheduler, written as a pure function `schedule(card, grade, today) → card`:

| Grade | New interval |
| --- | --- |
| ❌ Blank | 0. The card is requeued in this session and due tomorrow. `lapses += 1` |
| 🟡 Shaky | `max(1, round(interval × 1.2))` days |
| ✅ Got it | sequence 1 → 3 → 7, then `round(interval × 2.5)`, capped at 60 days |

Card state: `{ interval: number; due: string /* YYYY-MM-DD */; lastGrade: 1|2|3; reviews: number; lapses: number; title: string }`. A card with no state counts as "new". Status mapping: no state = new; lastGrade 1 = ❌; 2 = 🟡; 3 = ✅.

Dates use the local calendar day. A card is due when `due <= today`.

## Progress storage

- One `localStorage` key `fiq-progress-v1` holding `{ version: 1, cards: Record<id, CardState>, streak: { last: string, count: number } }`.
- Every read and write is wrapped in try/catch. If storage is unavailable, the app still works and shows a banner saying progress won't be saved.
- Export and import use the same JSON shape. Import rejects anything that is not valid JSON or has the wrong `version`.
- Streak: incremented once per local day in which at least one card is graded, and reset to 1 if a day was missed.

## Testing

- **Vitest, parser:** runs against the real READMEs. Per-topic and total question counts must match the README topics table (817 total), every question must have a level, a non-empty `short`, and a unique ID, and malformed fixtures must fail with useful errors.
- **Vitest, scheduler:** table-driven tests for every grade and interval transition, the cap, and dates that cross a month boundary.
- **Vitest, progress store:** round-trip export/import, rejecting a bad import, behaviour when storage is unavailable.
- **Playwright smoke test:** open the dashboard, start a 3-card session, reveal and grade each card, check the summary, then check that the dashboard counts update.

## Out of scope (this sub-project)

MCQ, the code playground, diagram practice, AI grading, deployment, accounts, cross-device sync (beyond manual export/import), and editing questions in the app.
