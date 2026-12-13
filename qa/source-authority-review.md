# Reconciliation of audit decisions

Policy: latest explicit approval, current Figma for visual design, implementation and Storybook as evidence, historical documentation as reference. No new visual design decisions are inferred from stale documentation.

## Reviewed published changes

| Component | Finding | Classification / action |
| --- | --- | --- |
| Button | Badge size, color mapping and Disabled inheritance | Previously approved; retain. |
| Button | Badge excluded from accessible name | Consistent with prior requirements; retain. |
| Button | Loading replaces leading icon and disables action | Previously approved; retain. |
| Button | Tertiary hover/pressed background: historical descriptions differ | Unresolved; verify current Figma token binding before changing. |
| FileRow / SingleFileInput | Shared filled layout, separate public API; arbitrary Additional/Trailing slots | Previously approved; retain. |
| FileRow | Disabled actions blocked, static Badge remains readable | Previously approved behavior; retain current implementation. |
| FileRow | File name ellipsis, weight stays visible | Approved; review extreme-width text handling separately. |
| FileRow | All overflowing Additional text is truncated | Unresolved generalization; historical requirements allow arbitrary long/multiline content. Do not treat this implementation as approved. |
| MultipleFileInput | Template reorder limited to the template section; a single template has a disabled handle and configurable tooltip | Previously approved; retain. |
| MultipleFileInput | Every disabled/reorderDisabled row acts as an immovable barrier | Unresolved broader policy; do not extend without approval. |
| MultipleFileInput | Add controls disabled at maxQuantity; batches validated when capacity remains | Previously approved; correction and regression tests in this branch. |
| MultipleFileInput | Common validation for picker and Dropzone | Retain consistency; review defaults against current usage. |
| Dropzone | Skeleton measures expected loaded content | Previously approved; retain. |
| Dropzone | Center Disabled requirements and removal of fixed minimum height | Current Figma confirms requirements are hidden in Center Disabled; restore hidden requirements, retain content-driven height. |
| SingleFileInput | Responsive Button/ButtonIcon | Existing tested behavior; retain until evidence of a conflicting newer decision. |
| SingleFileInput | Disabled/Error icon | Current Figma confirms error icon in both desktop and mobile Disabled + Error. Restore semantic icon and existing disabled error token. |
| SingleFileInput | Local file validation API | Verify previously agreed behavior before final acceptance. |

This is a reconciliation of specific requirements, not final visual or accessibility acceptance. No private chat transcripts or design exports included.

## Documentation synchronization

The existing six component specification pages were updated for confirmed requirements. Storybook Docs are updated in the relevant component packages. The two unresolved policies (general reorder barriers and long/multiline Additional content) remain explicitly identified rather than presented as approved requirements. Publication status is tracked separately from documentation changes.
