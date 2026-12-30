# Design & UI Audit — 2026-12-30

> Automated daily design/UI audit. Generated 2026-12-30T13:12:26.319Z. Screenshots: `reports/design/screenshots/2026-12-30/`.

## Scores

| Metric | Score | Target |
| --- | --- | --- |
| UI Quality | 🟢 97/100 | ≥ 95 |
| Accessibility | n/a (axe-core not installed) | ≥ 95 |
| Performance | 🟢 100/100 | ≥ 90 |

## Visual Regression Report

_No approved baseline found. Copy reports/design/screenshots/<date> to reports/design/baseline to enable visual regression._

> ℹ️ Accessibility scoring requires `@axe-core/playwright`. Install it (declared in package.json) to enable axe-core checks and the Accessibility Score.

## Detected Issues

### `/waitlist`
- desktop: load failed — page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "http://127.0.0.1:46753/waitlist", waiting until "n
- tablet: load failed — page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "http://127.0.0.1:46753/waitlist", waiting until "n
- mobile: load failed — page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "http://127.0.0.1:46753/waitlist", waiting until "n

### `/web`
- desktop: 3 console error(s)
- tablet: 3 console error(s)
- mobile: 3 console error(s)

---

### Safe automated fixes
Spacing, responsive breakpoint, typography, and color-token issues flagged above can be partly addressed by `npm run autofix`; accessibility violations from axe-core should be reviewed against the design system before applying.
