# Storybook accessibility baseline

2026-12-03. Source: https://github.com/dariaeremina89-oss/design-system/actions/runs/47082113061 (probe revision 788437e88ebe345bc9bf9452fec8c8658df2f7a5).

- Unit: 547 passed, 58 files.
- Storybook Chromium: 420 passed, 78 failed, 498 total; 39 of 65 files passed.
- Rule occurrences in log (not unique defects): color-contrast 103; aria-required-parent 36; label 15; aria-required-children 10; aria-prohibited-attr 3; landmark-unique 1; scrollable-region-focusable 1.

## Policy

Accessibility findings are advisory, not a CI or publication gate, per the design-system owner's decision on 2026-12-03. Storybook uses `a11y.test: 'todo'`. Known contrast limitations may be intentional; preserve approved tokens. The strict probe above remains historical evidence. Do not count advisory findings as accessibility conformance or discard them.

## Triage

1. Required ARIA parent/child: inspect calendar and menu compositions, including isolated story wrappers. Fix actual component semantics separately from fixture semantics.
2. Accessible names: inspect file controls and interactive inputs. Avoid using placeholder alone as a label.
3. Contrast: compare active and disabled states with approved Figma tokens; assess WCAG inactive-control exemptions individually. Do not disable color-contrast globally.
4. Scrollbar: inspect keyboard focus and scrolling.
5. Landmark and prohibited attributes: inspect actual DOM and distinguish component defects from story fixtures.
6. Re-run targeted stories and complete suite after fixes. No automatic conversion of failures into passes.

The current report is a discovery baseline, not an approved list of unique defects. Story tests are not yet integrated into the persistent working branch. Do not publish private design evidence in this public repository.
