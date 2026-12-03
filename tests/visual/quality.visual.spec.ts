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
  await region.getByLabel('Направление', { exact: true }).selectOption('figma');
  await expect(table.getByRole('columnheader', { name: 'Notion', exact: true })).toHaveCount(0);
  await expect(table.getByRole('columnheader', { name: 'Figma', exact: true })).toBeVisible();
  await region.getByRole('searchbox', { name: 'Компонент' }).fill('nonexistent-component-qa');
  await expect(table.getByRole('rowheader')).toHaveCount(0);
  await expect(region.getByText('Нет компонентов по выбранным фильтрам.')).toBeVisible();
});
