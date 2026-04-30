# Metrics: AusomeRoutine

Track AI-assisted work so later you can tell what actually helped.
Add a row per meaningful session ("meaningful" = code shipped, not
"asked a quick question").

## Columns

- **Date:** YYYY-MM-DD the session ended.
- **Feature:** short tag. Match a commit/PR/ADR when possible.
- **Sessions:** distinct sessions it took to finish.
- **Tokens:** approximate, from the provider dashboard.
- **Bugs Found:** discovered during/because of the session.
- **Notes:** one line. What worked, what didn't, what to try next.

## Log

| Date       | Feature                  | Sessions | Tokens | Bugs Found | Notes                                                |
|------------|--------------------------|----------|--------|------------|------------------------------------------------------|
| 2026-04-30 | repo scaffolding (.ai/*) | 1        | ~15k   | 0          | Filled placeholders; ADR-0002 (stack), ADR-0003 (cost). |

## Rollups (update weekly)

- **This week's sessions:** 1
- **Avg sessions per feature:** 1
- **Features shipped with zero follow-up bugs:** 1
- **Biggest time sink:** n/a — scaffold only

## Prompts Worth Saving

When a prompt works unusually well, lift it into `.ai/prompts.md`.
When one fails repeatedly, note it here so future-you doesn't repeat it.
