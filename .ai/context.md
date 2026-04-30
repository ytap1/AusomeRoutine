# Context: AusomeRoutine

> Single source of truth Claude reads at the start of every session.
> Keep under ~150 lines. Link out instead of inlining.

Last updated: 2026-04-30

## What This Is

AusomeRoutine is a free, offline-first Progressive Web App that helps parents
of autistic children (ages 3–7) practice everyday skills: visual schedules,
simple communication, and calm-down routines.

It is **not** a therapy app. It is **not** a medical product. It is a
structured set of practice tools backed by widely-accepted early-intervention
principles.

- **Problem:** Therapy is expensive and waitlists are long; many parents
  have no structured way to practice routines at home between (or instead of)
  sessions.
- **User:** Parents/caregivers of autistic children aged 3–7, on any device,
  often offline, often unable to pay for software.
- **Success:** A parent installs the PWA, builds a visual schedule, and
  uses it through a real morning routine without needing an internet
  connection or paying anything.

## Current State

- **Phase:** pre-alpha
- **Version:** 0.1.0 (scaffold only — no runtime code yet)
- **Deployed?** No.
- **Users?** None.
- **Known broken:** N/A (no runtime code).

## Stack

- **Language:** TypeScript
- **Build:** Vite
- **PWA:** vite-plugin-pwa (Workbox under the hood)
- **UI:** Vanilla TS + HTML + CSS — no framework
- **Storage:** IndexedDB for structured data, localStorage for small flags
- **Voice:** Web Speech API (`SpeechSynthesis`) — browser-native, no API keys
- **Pictograms:** ARASAAC (CC BY-NC-SA), bundled in repo
- **Icons:** Lucide (MIT)
- **Hosting:** GitHub Pages (free, unlimited for public repos)
- **CI/Deploy:** GitHub Actions (free for public repos)

See [ADR-0002](./decisions.md) for stack rationale.

## Key Constraints

These are hard rules. Violating any of them needs an ADR first.

- **Zero cost, forever.** No paid services, no free tiers with overage risk,
  no custom domains, no app store fees. See [ADR-0003](./decisions.md).
- **Offline-first.** Every core flow must work with the network disabled
  after first load. The service worker must precache the app shell and
  bundled pictogram set.
- **No accounts, no backend.** All user data lives in the browser
  (IndexedDB / localStorage). No login, no sync, no analytics that leave
  the device.
- **No PII collection.** Children's names, photos, and routines never
  leave the device. If a feature would require it, it does not ship.
- **Non-commercial only.** Pictogram set is CC BY-NC-SA — the app must
  never be sold or paywalled. This is a feature, not a limitation.
- **Accessible by default.** Target WCAG 2.1 AA: contrast, focus rings,
  ARIA roles on custom widgets, keyboard navigation, large tap targets
  (44×44 minimum).
- **Performance budget:** initial JS ≤ 100 KB gzipped; usable on a
  3-year-old Android phone.

## Entry Points

Where Claude should start reading when picking up cold.

- **Main file(s):** `src/main.ts` (TBD), `index.html` (TBD)
- **PWA config:** `vite.config.ts` (TBD)
- **Routines:** `src/routines/` — one folder per routine type
  (`visual-schedule/`, `communication-board/`, `calm-down/`)
- **Storage layer:** `src/storage/` (TBD)
- **Tests:** `tests/` (Vitest, TBD)
- **Deploy config:** `.github/workflows/deploy.yml` (TBD)

## See Also

- `.ai/conventions.md` — coding rules
- `.ai/decisions.md` — ADRs
- `docs/workflow.md` — full working model
- `docs/architecture.md` — structure + data flow
