import { expect, test, type Page } from '@playwright/test';

const openStory = async (page: Page, storyId: string) => {
  await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
  const root = page.locator('#storybook-root');
  await expect(root).toBeVisible();
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation: none !important;
        transition: none !important;
      }
    `,
  });
  return root;
};

test('Button follows the fixed Figma height matrix', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--all-sizes');
  const buttons = root.locator('button');
  await expect(buttons).toHaveCount(4);

  for (const [index, height] of [32, 40, 48, 56].entries()) {
    await expect(buttons.nth(index)).toHaveCSS('height', `${height}px`);
    await expect(buttons.nth(index)).toHaveCSS('box-sizing', 'border-box');
  }
});

test('Button all sizes expose both icons and both Badges at matching sizes', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--all-sizes-with-elements');
  const buttons = root.locator('button');
  const expected = [
    ['small', 16, 'small', '12px'],
    ['medium', 20, 'medium', '14px'],
    ['large', 24, 'large', '16px'],
    ['giant', 28, 'giant', '16px'],
  ] as const;

  await expect(buttons).toHaveCount(expected.length);
  for (const [index, [, elementSize, badgeSize, fontSize]] of expected.entries()) {
    const button = buttons.nth(index);
    await expect(button.getByTestId('button-icon-left')).toHaveCSS('width', `${elementSize}px`);
    await expect(button.getByTestId('button-icon-right')).toHaveCSS('width', `${elementSize}px`);
    await expect(button.getByTestId('button-badge-left').locator('[data-badge-size]')).toHaveAttribute('data-badge-size', badgeSize);
    await expect(button.getByTestId('button-badge-right').locator('[data-badge-size]')).toHaveAttribute('data-badge-size', badgeSize);
    await expect(button.getByTestId('button-text')).toHaveCSS('font-size', fontSize);
  }
});

test('Button focus border does not change outer dimensions', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--default');
  const button = root.getByRole('button');
  const before = await button.boundingBox();

  await button.focus();
  const after = await button.boundingBox();
  await expect(button).toHaveCSS('outline-width', '4px');
  await expect(button).toHaveCSS('border-width', '0px');

  expect(after?.width).toBe(before?.width);
  expect(after?.height).toBe(before?.height);
});

test('Button has stable one-line content and fixed radius', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--long-text');
  const button = root.getByRole('button');
  const text = root.getByTestId('button-text');

  await expect(button).toHaveCSS('border-radius', '8px');
  await expect(text).toHaveCSS('white-space', 'nowrap');
  await expect(text).toHaveCSS('text-overflow', 'ellipsis');
  await expect(text).toHaveCSS('overflow', 'hidden');
});

test('Button disabled state is native and non-interactive', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--states');
  const disabled = root.locator('button[data-button-state="disabled"]');
  await expect(disabled).toHaveCount(6);
  for (const button of await disabled.all()) {
    await expect(button).toBeDisabled();
    await expect(button).toHaveCSS('cursor', 'default');
  }
});

test('Button loading replaces the left icon with Progress Indicator', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--loading');
  const button = root.getByRole('button');

  await expect(button).toBeDisabled();
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await expect(root.getByTestId('button-loading')).toHaveCount(1);
  await expect(root.locator('[data-icon="check"]')).toHaveCount(0);
});

test('Button skeleton uses the shared animated atom and Figma radius', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--skeleton-with-slots');
  const skeleton = root.locator('.fdoc-button__skeleton');

  await expect(skeleton).toHaveCount(4);
  await expect(skeleton.first()).toHaveClass(/fdoc-skeleton/);
  await expect(skeleton.first()).toHaveCSS('border-radius', '8px');
  await expect(skeleton.first()).toHaveCSS('background-color', 'rgba(85, 89, 99, 0.16)');
});

test('Button preserves native keyboard activation and form submit without key repeat', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-button--keyboard-activation');
  const button = root.getByRole('button', { name: 'Отправить', exact: true });
  await button.focus();
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(root.getByTestId('activation-count')).toHaveText('1');
  await expect(root.getByTestId('submit-count')).toHaveText('1');
  await page.keyboard.press('Space');
  await expect(root.getByTestId('activation-count')).toHaveText('2');
  await expect(root.getByTestId('submit-count')).toHaveText('2');
  await button.click();
  await expect(root.getByTestId('activation-count')).toHaveText('3');
  await expect(root.getByTestId('submit-count')).toHaveText('3');
});

for (const width of [320, 390, 768, 1280]) {
  test(`Button typography and Badge geometry remain fixed at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const root = await openStory(page, 'components-buttons-button--all-sizes-with-elements');
    await page.evaluate(() => document.fonts.ready);
    for (const [size, height, icon, font, line] of [
      ['small', 32, 16, 12, 16], ['medium', 40, 20, 14, 20], ['large', 48, 24, 16, 24], ['giant', 56, 28, 16, 24],
    ] as const) {
      const button = root.getByTestId(`button-all-elements-${size}`);
      await expect(button).toHaveCSS('height', `${height}px`);
      await expect(button.getByTestId('button-text')).toHaveCSS('font-size', `${font}px`);
      await expect(button.getByTestId('button-text')).toHaveCSS('line-height', `${line}px`);
      for (const side of ['left', 'right']) {
        await expect(button.getByTestId(`button-icon-${side}`)).toHaveCSS('width', `${icon}px`);
        await expect(button.getByTestId(`button-badge-${side}`).locator('[data-badge-size]')).toHaveCSS('height', `${icon}px`);
      }
    }
  });
}
