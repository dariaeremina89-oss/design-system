# Design System working rules

These rules apply to any contributor or AI assistant, independent of tooling.

## Scope and authority
- Audit implemented components, public subcomponents and shared foundations. Do not implement additional Figma components without request.
- Latest explicitly approved decisions override older documentation. Check prior decisions before classifying a discrepancy as a component defect.
- Current Figma is the visual reference unless a later explicit decision supersedes it. Preserve approved token values and visual geometry; correct only implementation mismatches.
- Current React source and Storybook are evidence of implemented behavior and may include later approved refinements. Existing behavior and green tests alone do not prove approval.
- Notion is a historical/reference source and may be outdated. A discrepancy with Notion alone is not a defect. If code follows a newer approved decision, update the documentation instead.
- Separate confirmed implementation defects, stale documentation, and unresolved design/behavior conflicts. Do not silently decide the last category. Keep existing behavior pending resolution, and record the conflict separately.
- Do not infer approval of a particular design decision from generic requests to continue an audit. Never publish private chat transcripts or internal source links.
- This is a public repository. Never commit credentials, private design/documentation exports or sensitive screenshots.

## Review before changes
1. Identify component exports, stories (including src/catalog), Docs, styles, tests, dependencies and consumers.
2. Check the latest agreed decisions, current Figma, implementation, Storybook and Notion. Identify which source is current for each requirement; record missing access as blocked, not passed.
3. Establish baseline CI, browser behavior and relevant states. Separate migration changes from component corrections.
4. In audit-only work, record findings without altering components or approved visual baselines.

## Required checks for changes
- API: public props, defaults, types, callbacks, controlled/uncontrolled behavior, ref and DOM semantics where applicable.
- UI: Figma geometry, typography, slots, icons, colors, shadows and semantic tokens; actual pseudo-states as well as forced story states.
- Variants: size, state, theme, content, loading/skeleton, error/empty and disabled as applicable.
- Responsive: 320, 390, 768, 1280 px and breakpoint neighbors; narrow containers independently of viewport; long text and overflow.
- Theming: light, dark, custom branding and brand-safe, including contrast.
- Interaction: pointer, keyboard, focus, callbacks, cancellation/reset, async races and edge cases as applicable.
- Accessibility: automated axe plus manual keyboard/focus/assistive technology checks where applicable; automated checks do not certify WCAG. Axe findings are advisory and must not block CI or publication. Use Storybook a11y.test: 'todo' to retain findings. Preserve approved design tokens and intentional contrast limitations, including custom branding. Record findings and distinguish intentional limitations from defects; do not suppress all accessibility checks. Functional keyboard and interaction regression assertions remain blocking.
- Composition: reuse existing primitives, verify dependents and skeleton parity.
- Docs: update both the existing Notion component specification and Storybook Docs as part of each component review. Keep shared section order, accurate API and examples, and use е rather than ё in Russian text. Notion and Storybook describe the same current approved requirements; Storybook additionally documents actual public API and test selectors. Preserve unrelated content and existing pages. Record any pending implementation or unresolved discrepancy separately; do not mark unexecuted checks as passed. If Notion access or editing is unavailable, report it explicitly.
- Tests: use existing Vitest and Playwright infrastructure; add requirement-specific regression tests; distinguish DOM assertions, pixel comparisons and Figma parity.
- Never weaken assertions or replace snapshots merely to achieve green CI.

## Reporting
For each requirement record source, expected/actual, evidence, affected component/story, test mapping, severity and status: pass, fail, not checked, not applicable, blocked. State whether tests actually ran and on which commit. Update changelog for user-visible changes. Do not publish or merge unverified migration changes.

See qa/baseline.md for initial findings.
