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

test('FileRow demo uses distinct neutral 24px actions and follows the Disabled control', async ({ page }) => {
  for (const disabled of [false, true]) {
    await page.goto(`/iframe.html?id=components-elements-filerow--raw-disabled-actions&viewMode=story&args=disabled:!${disabled}`);
    const row = page.getByTestId('file-row');
    const badge = row.getByText('Шаблон', { exact: true });
    await expect(badge).toBeVisible();
    expect(await row.getAttribute('aria-disabled')).toBe(disabled ? 'true' : null);
    expect(await badge.evaluate(el => el.closest('.fdoc-badge')!.classList.contains('fdoc-badge--disabled'))).toBe(disabled);

    for (const [slot, icon] of [['additional', 'info_circle'], ['trailing', 'more-vertical']]) {
      const button = row.locator(`[data-file-item-slot="${slot}"] button`);
      await expect(button).toHaveCSS('width', '24px');
      await expect(button).toHaveCSS('height', '24px');
      await expect(button).toHaveCSS('padding', '0px');
      await expect(button).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
      await expect(button.locator(`[data-icon="${icon}"]`)).toHaveCSS('width', '24px');
      expect(await button.evaluate(el => ({
        inert: Boolean(el.closest('[inert]')),
        nativeDisabled: (el as HTMLButtonElement).disabled,
        disabledLook: el.classList.contains('fdoc-button-icon--disabled'),
      }))).toEqual({ inert: disabled, nativeDisabled: false, disabledLook: disabled });
    }
  }
});

for (const [story, testId] of [
  ['components-elements-filerow--raw-disabled-actions', 'file-row'],
  ['components-inputs-singlefileinput--filled-disabled-with-badge', 'single-file-input'],
]) {
  test(`${testId} exposes the disabled badge without re-enabling either action`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`/iframe.html?id=${story}&viewMode=story`);
    const row = page.getByTestId(testId);
    const badge = row.getByText('Шаблон', { exact: true });
    await expect(badge).toBeVisible();
    const before = page.getByTestId('focus-before');
    const after = page.getByTestId('focus-after');
    await row.evaluate(el => {
      const before = document.createElement('button');
      const after = document.createElement('button');
      before.dataset.testid = 'focus-before';
      after.dataset.testid = 'focus-after';
      el.before(before);
      el.after(after);
    });
    await before.focus();
    await page.keyboard.press('Tab');
    await expect(after).toBeFocused();

    // Playwright's synthesized ariaSnapshot may still include inert content.
    // Query Chromium's native accessibility tree instead.
    const cdp = await page.context().newCDPSession(page);
    try {
      await cdp.send('Accessibility.enable');
      const { nodes } = await cdp.send('Accessibility.getFullAXTree');
      expect(nodes.some(n => !n.ignored && n.role?.value === 'StaticText' && n.name?.value === 'Шаблон')).toBe(true);
      expect(nodes.some(n => !n.ignored && n.role?.value === 'button' && ['Дополнительно', 'Действие'].includes(n.name?.value))).toBe(false);
    } finally {
      await cdp.detach();
    }

    for (const slot of ['additional', 'trailing']) {
      const button = row.locator(`[data-file-item-slot="${slot}"] button`);
      expect(await button.evaluate(el => Boolean(el.closest('[inert]')))).toBe(true);
      await button.evaluate(el => {
        el.addEventListener('click', () => el.setAttribute('data-probe-activated', 'true'));
        el.focus();
      });
      await expect(button).not.toBeFocused();
      const bounds = (await button.boundingBox())!;
      await page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
      await expect(button).not.toHaveAttribute('data-probe-activated', 'true');
    }
  });
}
