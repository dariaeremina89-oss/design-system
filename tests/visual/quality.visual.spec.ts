import { expect, test } from '@playwright/test';

test('Quality page exposes the audit registry and filters', async ({ page }) => {
  await page.goto('/iframe.html?id=general-quality--docs&viewMode=docs');
  const region = page.getByRole('region', { name: 'Аудит качества' });
  await expect(region).toBeVisible();
  const table = region.getByRole('table');
  await expect(table.getByRole('columnheader', { name: 'Figma', exact: true })).toBeVisible();
  await region.getByRole('searchbox', { name: 'Компонент' }).fill('RangePicker');
  await expect(table.getByRole('rowheader', { name: 'RangePicker', exact: true })).toBeVisible();
  await expect(table.getByRole('rowheader')).toHaveCount(1);
  await region.getByRole('combobox', { name: 'Направление', exact: true }).click();
  await page.getByRole('option', { name: 'Figma', exact: true }).click();
  await expect(table.getByRole('columnheader', { name: 'Notion', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Figma', exact: true })).toBeVisible();
  await region.getByRole('combobox', { name: 'Статус', exact: true }).click();
  await page.getByRole('option', { name: 'Не проверено', exact: true }).click();
  await expect(table.getByRole('rowheader', { name: 'RangePicker', exact: true })).toBeVisible();
  await region.getByRole('searchbox', { name: 'Компонент' }).fill('nonexistent-component-qa');
  await expect(table.getByRole('rowheader')).toHaveCount(0);
  await expect(region.getByText('Нет компонентов по выбранным фильтрам.')).toBeVisible();
});

for (const mode of ['light', 'dark'] as const) {
  test(`Quality contains horizontal scroll and follows ${mode} tokens`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(mode => localStorage.setItem('fdoc-color-mode-v1', mode), mode);
    await page.goto('/iframe.html?id=general-quality--docs&viewMode=docs');
    const region = page.getByRole('region', { name: 'Аудит качества' });
    await expect(region).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', mode);
    const matrix = region.getByRole('region', { name: 'Матрица качества компонентов' });
    await expect(matrix).toHaveCSS('overflow-x', 'auto');
    expect(await matrix.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect(await matrix.locator('tbody th').first().evaluate(el => {
      const sample = document.createElement('span');
      sample.style.backgroundColor = 'var(--background-base-default)';
      el.appendChild(sample);
      const matches = getComputedStyle(el).backgroundColor === getComputedStyle(sample).backgroundColor;
      sample.remove();
      return matches;
    })).toBe(true);
  });
}
