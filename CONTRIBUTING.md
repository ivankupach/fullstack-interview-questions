# Contributing

Thank you for helping. Small contributions are welcome: a corrected sentence or a single follow-up is a good pull request.

| You want to | Do this |
| --- | --- |
| Report a mistake or an outdated answer | [Open a report](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=mistake.yml) |
| Share a question you were asked | [Open a question](https://github.com/ivankupach/fullstack-interview-questions/issues/new?template=question.yml) |
| Write a missing follow-up | Pick one in [HELP_WANTED.md](./HELP_WANTED.md) |
| Improve an answer or add a question | Follow the steps below |

Accepted reports and pull requests are credited in the [Hall of fame](./README.md#hall-of-fame).

## Your first pull request, in the browser

1. Open the topic's `README.md` on GitHub and click the pencil icon. GitHub creates a fork for you.
2. Make the change. Keep it to one subject.
3. Click **Commit changes**, then **Propose changes**, then **Create pull request**.

Text changes need no local setup. You need Node.js only to render diagrams or to refresh the numbers in the root README.

## Where things live

```text
<topic>/
├── README.md          # questions + answers
└── diagrams/
    ├── <name>.mmd     # Mermaid source (edit this)
    └── <name>.png     # rendered image (generated, committed)
```

## Question format

````markdown
### 12. What is the event loop?

`🟡 Middle` · `#runtime` `#async`

Short, direct answer first (1 to 3 sentences): what you would say in the first 20 seconds.

Then the deeper explanation: how it works, why, trade-offs, gotchas.

```js
// runnable, minimal example
```

![Event loop](./diagrams/event-loop.png)

> **Follow-up:** What does a good interviewer ask next? Give the one-line answer here.

[↑ Back to top](#table-of-contents)
````

## What makes a good answer

- **The answer comes first.** Someone who reads only the first paragraph should still be right.
- **The level fits.** `🟢 Junior`: fundamentals. `🟡 Middle`: how it works and common trade-offs. `🔴 Senior`: production experience, architecture, failure modes.
- **The code runs.** Keep it minimal, and set the language on the fence.
- **Claims can be checked.** For version-specific or surprising facts, name the version and link the official documentation or specification.
- **It is in your own words.** Do not paste text from other sites. You may use AI tools, but check every claim and run every sample yourself: you are the author.
- **Tables** are for comparisons (X vs Y). **Diagrams** are for flows, architectures and lifecycles that are hard to follow as text.

## Adding a question

1. Search the topic first: the question may exist under another name.
2. Add it **at the end** of the topic with the next number. Existing numbers never change, because people link to them.
3. Add it to the **Table of contents** at the top.
4. Run `npm run readme` if you can. If not, say so in the pull request.

## Diagrams

Diagrams are written in [Mermaid](https://mermaid.js.org/) and rendered to PNG, so they look the same on GitHub, in an IDE and in a PDF.

```bash
npm install
npm run diagrams              # render new or changed diagrams in all topics
npm run diagrams -- postgres  # one topic
npm run diagrams -- --force   # render everything again
```

The theme is in `scripts/mermaid.config.json`. Commit both the `.mmd` and the `.png`.

## Generated files

| Command | What it updates |
| --- | --- |
| `npm run readme` | Numbers, topics table and follow-up progress in `README.md`, and all of `HELP_WANTED.md` |
| `npm run banner` | `assets/banner-dark.png` and `assets/banner-light.png` from `assets/banner.html` |
