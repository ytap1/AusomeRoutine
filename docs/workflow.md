# Workflow: AusomeRoutine

How work actually happens on this project. If a future doc contradicts
this file, this file wins.

## Operating Constraints

- **Devices:** laptop with full CLI access.
- **Editor:** Claude Code (CLI) for AI-assisted edits; any editor for
  manual ones.
- **Package manager:** pnpm (chosen with the Vite stack — see ADR-0002).
- **Localhost:** yes — `pnpm dev` runs Vite's dev server. Verify in a
  real browser before pushing.

## Branching

- **Default: branch-per-feature.** Short-lived branches off `main`.
  Merge via PR after self-review.
- **Branch name format:** `<type>/<short-description>`, where type is
  one of `feat`, `fix`, `chore`, `docs`, `refactor`, `init`.
- **Emergency hotfix:** push directly to `main` only if production is
  down. Open a follow-up PR within 24 hours documenting what shipped.
- Delete the branch after merge.

See [ADR-0001](../.ai/decisions.md) for rationale.

## Pre-Merge Checklist

Before merging any PR to `main`:

1. `pnpm test` passes locally.
2. `pnpm build` succeeds and reports bundle size within budget
   (see `.ai/conventions.md` → Performance budget).
3. `/review` (Claude Code skill) run on the diff; blocking issues
   resolved.
4. Manual spot-check on `pnpm preview` build — install the PWA, go
   offline, exercise each touched routine.
5. Accessibility spot-check — keyboard-only navigation through the
   touched flow; screen reader sanity-check on at least one screen.
6. CHANGELOG `[Unreleased]` updated.

## Deploy

- Auto-triggered on push to `main`.
- Target: GitHub Pages, served at `https://ytap1.github.io/AusomeRoutine/`.
- Workflow: `.github/workflows/deploy.yml` (TBD — created with the
  Vite scaffold PR).
- Rollback path: `git revert` the bad commit; auto-deploy re-runs.
  Service worker will pick up the rollback on the user's next visit.

## Verification

Before declaring a change done:

1. **Local** — dev server, then production build via `pnpm preview`.
2. **CI** — lint, type-check, tests on the PR.
3. **Deployed preview** — install the PWA from the live URL, exercise
   the touched flow, then go offline and exercise it again.

If a change is impossible to verify any of those ways, say so explicitly
instead of claiming it works.

## Editing Etiquette (for Claude)

- **No auto-commit, no auto-push.** Stage and prepare commit messages;
  the user commits and pushes manually after review.
- **Token discipline.** Short, accurate prose beats long, hedged prose.
- **No drive-by changes.** One concern per PR. If you spot something
  unrelated, note it and move on — don't fold it into the current diff.
- **Verify before claiming.** "I think this works" is fine; "this works"
  requires evidence (test output, screenshot, deployed URL).
