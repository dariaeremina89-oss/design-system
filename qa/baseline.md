# QA baseline — 2026-12-03

Reference commit: cd12c4ce8303b80a2a0cc57f00bbb51db2f2e2a7.
Existing CI: https://github.com/dariaeremina89-oss/design-system/actions/runs/40872538683 (success; historical result, not a fresh execution).

## Inventory
- 45 component directories (including internal helpers), not a count of public components.
- 65 story files: 55 component/catalog stories and 10 atoms stories.
- 57 Vitest test files, 38 Playwright spec files.
- No tracked snapshot files/directories detected; pixel baseline coverage remains to be verified.
- Storybook 10.6, Vitest 5, Playwright 1.63 (declared versions).
- Existing quality registry: src/docs/quality.ts; test documentation: src/docs/testing.ts.

## Initial findings
| ID | Finding | Evidence | Status |
| --- | --- | --- | --- |
| QA-001 | Docs structure checks do not establish semantic parity | src/docs/component-doc.test.ts | confirmed |
| QA-002 | Story traversal omits src/catalog | src/docs/quality.test.ts, src/docs/component-doc.test.ts | confirmed |
| QA-003 | Quality registry checks file existence, not requirement coverage | src/docs/quality.test.ts | confirmed |
| QA-004 | Static library hierarchy list omits implemented stories such as RangePicker, Carousel and AsyncMultiselect | tests/visual/library.visual.spec.ts | confirmed |
| QA-005 | Publish workflow has no pull_request trigger; installation uses npm install | .github/workflows/storybook-pages.yml | confirmed |
| QA-006 | Browser config is Chromium only | playwright.config.ts | confirmed |
| QA-007 | Storybook a11y addon configured but native story test integration absent | .storybook/main.ts, package.json | confirmed |
| QA-008 | Figma/Notion parity, actual visual baselines, per-requirement coverage | not yet audited | pending |

No component changes or approved design baseline changes in this stage.

## Audit protocol
Use Figma for design, Notion for documented behavior, source for actual behavior. Record conflicts rather than silently choosing a source. Only implemented/in-scope components are required; do not add unrequested Figma components. Record evidence, expected/actual, affected story, severity, requirement/test mapping, and status (pass/fail/not checked/not applicable/blocked). A passing test or existence of a test file is not evidence of design parity. Preserve approved screenshots; never update snapshots merely to make CI green. Do not store private Figma/Notion contents or credentials in this public repository. Use redacted evidence or private references where appropriate.

Next: independent PR checks and inventory coverage; verify migration prerequisites and Storybook 11 migration in a separate change; then per-component audit and remediation.
