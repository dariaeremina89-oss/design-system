import { expect, test } from '@playwright/test';

test('FileRow contains long additional text and preserves actions at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/iframe.html?id=components-elements-filerow--long-additional-text&viewMode=story');
  const row = page.getByTestId('file-row');
  await expect(row).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const text = row.locator('.fdoc-file-item__additional-text');
  await expect(text).toHaveCSS('text-overflow', 'ellipsis');
  expect(await text.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
  expect(await row.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  await expect(row.getByTestId('file-row-reorder-handle')).toHaveCSS('width', '24px');
  await expect(row.getByRole('button', { name: /Удалить файл/ })).toHaveCSS('width', '24px');
});

test('FileRow raw disabled actions are inert and cannot receive browser focus', async ({ page }) => {
  await page.goto('/iframe.html?id=components-elements-filerow--raw-disabled-actions&viewMode=story');
  const row = page.getByTestId('file-row');
  await expect(row).toBeVisible();
  for (const slot of ['additional', 'trailing']) {
    const wrapper = row.locator(`[data-file-item-slot="${slot}"]`);
    await expect(wrapper).toHaveAttribute('inert', '');
    const button = wrapper.locator('button');
    await button.evaluate(el => el.focus());
    await expect(button).not.toBeFocused();
  }
});
