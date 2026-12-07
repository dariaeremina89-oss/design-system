# Visual regression policy

Candidate images are current implementation evidence, not Figma-approved references.

- Capture in a pinned Playwright/browser/runner environment; record revision, viewport, theme, story and browser version.
- Wait for actual story content and loaded fonts; disable animations and caret. Preserve component geometry and visible states.
- Review candidate against authorized Figma and Notion requirements before committing an approved baseline.
- Keep approved snapshots separate from candidate artifacts. Never auto-update approved snapshots in CI.
- On mismatch retain expected, actual and diff evidence; inspect before changing baseline.
- Cover relevant states, sizes, content boundaries, 320/390/768/1280 and breakpoint neighbors, narrow containers, Light/Dark and custom themes. Avoid unnecessary Cartesian products.
- Brand-safe algorithm checks complement screenshots; include relevant palette edge cases.
- Accessibility findings are advisory. Functional interaction and approved pixel regression tests are blocking.
- Public repository: no private Figma screenshots, confidential content or credentials.

Pilot: Button All Sizes, States and Full Width, 28 candidate captures. The dedicated visual-candidates workflow collects them without replacing or claiming approved baselines.
