# AusomeRoutine

> A free, offline-first Progressive Web App that helps parents of autistic
> children (ages 3–7) practice everyday skills: visual schedules, simple
> communication, and calm-down routines.

Not a therapy app. Not a medical product. A structured set of practice
tools backed by widely-accepted early-intervention principles, free
to run and free to use.

## Status

- **Phase:** pre-alpha (scaffold only)
- **Version:** 0.1.0 (see [CHANGELOG.md](./CHANGELOG.md))
- **Last updated:** 2026-04-30
- **Deployed?** No.

## Why This Exists

Therapy is expensive and waitlists are long. Many parents have no
structured way to practice routines at home between sessions — or
have no access to therapy at all. AusomeRoutine is a small, focused
set of tools that runs on any phone, works offline, costs nothing,
and never asks for an account.

## Working Model

- **Branch-per-feature.** All work on short-lived branches.
- **PR → self-review (`/review`) → merge to `main`.**
- **Local development first.** Verify before pushing.
- **Deploy:** GitHub Actions auto-deploys `main` to GitHub Pages.

See [docs/workflow.md](./docs/workflow.md) for the full working model.

## Quick Start

> The stack lands in the next PR. Until then, this section is a
> placeholder for the canonical commands.

```bash
# Once scaffolded:
pnpm install
pnpm dev          # local dev server with HMR
pnpm build        # production build into dist/
pnpm preview      # serve the production build locally
pnpm test         # run Vitest
```

## What Works

- AI-first docs in [`.ai/`](./.ai/).
- `CHANGELOG.md`, `docs/`, `.gitignore` scaffolding.
- Stack and constraints decided (see [ADR-0002](./.ai/decisions.md)
  and [ADR-0003](./.ai/decisions.md)).

## What's Next

- [ ] Vite + TypeScript + vite-plugin-pwa scaffold.
- [ ] GitHub Actions deploy to GitHub Pages.
- [ ] First routine: visual schedule (drag-and-drop steps, TTS).
- [ ] Second routine: communication board (tap-to-speak grid).
- [ ] Third routine: calm-down routine (timed breathing/grounding flow).
- [ ] Bundled ARASAAC pictogram subset, precached.

## Cost

Zero. By design — see [ADR-0003](./.ai/decisions.md). The app uses
only free services with no usage-based billing: GitHub Pages for
hosting, browser-native APIs for voice and storage, bundled
CC-licensed assets, no backend, no accounts.

## Documentation

- [CLAUDE.md](./CLAUDE.md) — read first; how Claude should work in this repo
- [.ai/context.md](./.ai/context.md) — what this is, current state, constraints
- [.ai/conventions.md](./.ai/conventions.md) — coding rules
- [.ai/decisions.md](./.ai/decisions.md) — ADRs
- [.ai/prompts.md](./.ai/prompts.md) — prompt templates
- [.ai/metrics.md](./.ai/metrics.md) — AI-assist log
- [docs/workflow.md](./docs/workflow.md) — working model + deploy
- [docs/architecture.md](./docs/architecture.md) — structure + data flow
- [CHANGELOG.md](./CHANGELOG.md) — release history
