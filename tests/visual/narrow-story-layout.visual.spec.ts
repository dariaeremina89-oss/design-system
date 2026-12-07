import { expect, test } from '@playwright/test';

const examples = [
  { id: 'components-elements-snackbar--action-and-close', selector: '[data-testid="snackbar"]', desktopWidth: 480 },
  { id: 'components-elements-snackbar--sizes', selector: '[data-testid="snackbar"]' },
  { id: 'components-elements-snackbar--states', selector: '[data-testid="snackbar"]' },
  { id: 'components-navigation-tabs--adaptive-overflow', selector: '[data-testid="adaptive-tabs-container"]' },
  { id: 'components-navigation-pagination--states', selector: '.fdoc-button-pagination' },
  { id: 'components-actions-link--skeleton-sizes', selector: '.fdoc-link-skeleton' },
  { id: 'components-elements-infoblock--wide-container', selector: '[data-testid="info-block"]', desktopWidth: 640 },
  { id: 'components-indicators-linearprogress--linear-props', selector: '.fdoc-progress--linear', desktopWidth: 320 },
  { id: 'components-indicators-linearprogress--linear-modes', selector: '.fdoc-progress--linear', desktopWidth: 320 },
];

for (const { id, selector, desktopWidth } of examples) {
  test(`${id} fits the canvas without clipping its examples`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    const example = page.locator(selector);
    await expect(example.first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 700 });
      await expect.poll(() => example.evaluateAll(elements => ({
        documentWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
        outsideCanvas: elements.some(element => {
          const content = element.closest('.fdoc-story-stage__content')!;
          const { left, right } = content.getBoundingClientRect();
          const rect = element.getBoundingClientRect();
          return rect.left < left - 0.5 || rect.right > right + 0.5;
        }),
      }))).toEqual({ documentWidth: width, outsideCanvas: false });
    }

    if (desktopWidth !== undefined) {
      await expect(example.first()).toHaveCSS('width', `${desktopWidth}px`);
    }
  });
}
