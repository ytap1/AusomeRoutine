# Decisions: AusomeRoutine

Append-only log of architectural and technical decisions. Each entry
answers: what did we pick, what did we reject, and why?

- **Never rewrite history.** Reversed decisions get a new entry that
  supersedes the old one. Cross-link them.
- **Keep entries short.** Link out if it needs more than a page.
- **Number sequentially** (ADR-0001, ADR-0002, ...).

## Template

```markdown
## ADR-NNNN: <short title>

- **Date:** YYYY-MM-DD
- **Status:** Proposed | Accepted | Superseded by ADR-XXXX | Deprecated

### Context
<problem and forces, 2-5 sentences>

### Decision
<the choice, 1-2 sentences>

### Alternatives Considered
- **Option A:** why rejected.
- **Option B:** why rejected.

### Consequences
- **Positive:** <what gets easier>
- **Negative:** <what gets harder>
- **Follow-ups:** <what this unlocks or requires next>
```

---

## ADR-0001: Branch-per-feature; merge to `main` via PR

- **Date:** 2026-04-30
- **Status:** Accepted

### Context

Laptop + CLI workflow with full git tooling available. This template is
intended for use by a small team (up to 5-10 people), so habits formed here
need to scale beyond solo work. Direct pushes to `main` eliminate the review
gate that catches regressions before they land.

### Decision

All changes live on a short-lived feature branch. Merge to `main` only via
PR after at least a self-review (`/review`). Emergency hotfixes may push
directly but require a follow-up PR.

### Alternatives Considered

- **Push directly to `main`:** removes friction but eliminates the pre-merge
  review gate. Appropriate for solo/no-CI projects; not appropriate here.
- **Trunk-based with feature flags:** future option once the project has
  enough surface area to need it.

### Consequences

- **Positive:** every change has a review artifact; `main` stays deployable;
  CI runs on PRs before merge.
- **Negative:** slight overhead vs. direct push. Mitigation: keep branches
  short-lived and PRs small.
- **Follow-ups:** add branch protection rules on `main` once the team grows
  past two contributors.

---

## ADR-0002: Vite + vanilla TypeScript + vite-plugin-pwa

- **Date:** 2026-04-30
- **Status:** Accepted

### Context

AusomeRoutine must work offline on low-end Android devices, install as a
PWA, and stay under a tight JS budget. The team is small and ramping; a
heavy framework adds runtime cost and learning surface that the app does
not need. Build tooling has to be free to run.

### Decision

Build the app with Vite + vanilla TypeScript, and use `vite-plugin-pwa`
(Workbox) to generate the service worker and manifest.

### Alternatives Considered

- **Pure HTML/JS, no build:** zero tooling but no TypeScript, no module
  bundling, and hand-rolling the service worker is error-prone. Rejected
  because correct offline behavior is core to the product.
- **React + Vite:** mature ecosystem but ~45 KB framework cost before any
  app code, plus hooks/state-management overhead the app does not need.
- **SvelteKit:** great DX but the team is unfamiliar; routing/SSR features
  are unused for a static SPA.

### Consequences

- **Positive:** small bundle, fast cold start, no framework lock-in,
  TypeScript safety, well-supported PWA tooling.
- **Negative:** must hand-write reusable UI primitives (no `<Button>`
  component library). Mitigation: keep custom widgets minimal and
  ARIA-correct.
- **Follow-ups:** scaffold `vite.config.ts` with `vite-plugin-pwa`,
  set up GitHub Actions deploy to Pages, define the precache manifest
  for the pictogram set.

---

## ADR-0003: Zero-cost forever — no paid services, no overage-risk free tiers

- **Date:** 2026-04-30
- **Status:** Accepted

### Context

The app exists for parents who cannot afford therapy. Any cost — recurring,
metered, or one-time — defeats the mission. Equally important, "free tiers"
on commercial platforms (Firebase, Vercel, Supabase, Auth0) can lapse into
charges if usage spikes, or be discontinued entirely. We need a stack that
costs nothing and cannot silently start costing something.

### Decision

The app uses only services with no usage-based billing and no per-developer
fees. Hosting is GitHub Pages (free, unbounded for public repos). All user
data lives on-device (IndexedDB / localStorage) — there is no backend to
pay for. Voice uses the browser's Web Speech API. Pictograms are bundled
ARASAAC assets under CC BY-NC-SA. Distribution is PWA-only (no Apple/Google
developer fees). Custom domains are out of scope.

### Alternatives Considered

- **Vercel / Netlify free tiers:** generous but usage-metered; a viral
  spike could trigger throttling or, on Vercel, charges. Not acceptable
  for a "must always be free" project.
- **Firebase Hosting + Firestore:** free tier covers small apps but ties
  the project to Google's pricing changes. Rejected.
- **Native iOS/Android apps:** $99/yr Apple Dev fee + $25 Google Play fee
  + ongoing review overhead. PWA wins.
- **Custom domain:** ~$10/yr. Rejected by default; user can opt in and pay
  themselves if they want one.

### Consequences

- **Positive:** the app cannot become unaffordable to run. No credit card
  is ever required to maintain it. Forks are trivially redeployable.
- **Negative:** no native app store discoverability; no managed backend
  features (sync, push, accounts); pictograms are non-commercial only,
  permanently barring monetization.
- **Follow-ups:** add a `COSTS.md` (or section in `docs/architecture.md`)
  enumerating every dependency and confirming each is free.
