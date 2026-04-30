# Changelog

All notable changes to AusomeRoutine will be documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning: [SemVer](https://semver.org/spec/v2.0.0.html).

Categories: **Added**, **Changed**, **Deprecated**, **Removed**, **Fixed**, **Security**.

## [Unreleased]

### Added
- Project scaffold: filled `.ai/`, `docs/`, `README.md` with AusomeRoutine
  details (problem, user, success criteria, constraints).
- ADR-0002: Vite + vanilla TypeScript + vite-plugin-pwa.
- ADR-0003: zero-cost-forever constraint.
- Working Vite + TypeScript + vite-plugin-pwa scaffold:
  `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`,
  `src/main.ts`, `src/styles.css`.
- Placeholder SVG PWA icons in `public/icons/` (PNG follow-up needed).
- GitHub Actions deploy workflow (`.github/workflows/deploy.yml`)
  building and publishing to GitHub Pages on push to `main`.
- `package-lock.json` for deterministic installs.

### Changed
- README.md rewritten — removed stale iPad/Safari/GitHub-web workflow
  language; reflects laptop + CLI workflow.
- Switched documented package manager from `pnpm` to `npm` (already
  installed with Node; zero side-quest).
- `.gitignore` extended for `dev-dist/`, `.vite/`, `*.tsbuildinfo`.

### Fixed
- (nothing yet)

### Known follow-ups
- Replace placeholder SVG icons with proper PNG icons (192/512/maskable)
  for full iOS/Android install support.
- Configure GitHub Pages source to "GitHub Actions" in repo Settings →
  Pages before first deploy will succeed.

## [0.1.0] — 2026-04-30

Initial scaffold. No runtime code — establishes the docs and structure
Claude Code needs to work effectively in this repo.

### Added
- `CLAUDE.md` — entry point for Claude Code.
- `.ai/context.md`, `.ai/conventions.md`, `.ai/decisions.md`,
  `.ai/prompts.md`, `.ai/metrics.md`.
- `README.md`, `docs/workflow.md`, `docs/architecture.md`.
- `.gitignore`, `CHANGELOG.md`.

[Unreleased]: https://github.com/ytap1/AusomeRoutine/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/ytap1/AusomeRoutine/releases/tag/v0.1.0
