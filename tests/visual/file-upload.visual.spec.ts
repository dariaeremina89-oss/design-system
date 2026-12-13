import { expect, test, type Page } from '@playwright/test';

const open = async (page: Page, id: string) => {
  await page.goto(`/iframe.html?id=components-inputs-${id}&viewMode=story`);
  const root = page.locator('#storybook-root');
  await expect(root).toBeVisible();
  return root;
};

const pdf = { name: 'qa-upload.pdf', mimeType: 'application/pdf', buffer: Buffer.from('qa') };
const invalid = { name: 'qa-invalid.exe', mimeType: 'application/octet-stream', buffer: Buffer.from('qa') };

test('Dropzone opens the native picker by keyboard and clears validation after a valid file', async ({ page }) => {
  const root = await open(page, 'dropzone--default');
  const dropzone = root.getByTestId('dropzone');
  await dropzone.focus();
  const chooser = page.waitForEvent('filechooser');
  await dropzone.press('Enter');
  await (await chooser).setFiles(invalid);
  await expect(dropzone).toHaveAttribute('aria-invalid', 'true');
  await dropzone.locator('input[type=file]').setInputFiles(pdf);
  await expect(dropzone).not.toHaveAttribute('aria-invalid', 'true');
});

test('Dropzone disabled state prevents file selection', async ({ page }) => {
  const root = await open(page, 'dropzone--disabled');
  const dropzone = root.getByTestId('dropzone');
  await expect(dropzone).toHaveAttribute('aria-disabled', 'true');
  await expect(dropzone.locator('input[type=file]')).toBeDisabled();
  await expect(dropzone).not.toHaveAttribute('tabindex', '0');
});

test('MultipleFileInput adds valid files and rejects invalid formats', async ({ page }) => {
  const root = await open(page, 'multiplefileinput--buttons-with-validation');
  const input = root.getByTestId('multiple-file-input');
  const rows = input.getByTestId('file-row');
  await expect(rows).toHaveCount(4);
  const chooser = page.waitForEvent('filechooser');
  await input.getByRole('button', { name: 'Выбрать файл', exact: true }).click();
  await (await chooser).setFiles(pdf);
  await expect(rows).toHaveCount(5);
  await expect(input.getByText(pdf.name, { exact: true })).toBeVisible();
  await input.locator('input[type=file]').setInputFiles(invalid);
  await expect(rows).toHaveCount(5);
  await expect(input.getByText(invalid.name, { exact: true })).toHaveCount(0);
});

test('MultipleFileInput collapses and restores rows without losing files', async ({ page }) => {
  const root = await open(page, 'multiplefileinput--default');
  const input = root.getByTestId('multiple-file-input');
  await expect(input.getByTestId('file-row')).toHaveCount(4);
  await input.getByRole('button', { name: '4 файлов', exact: true }).click();
  await expect(input.getByTestId('file-row')).toHaveCount(0);
  await input.getByRole('button', { name: '4 файлов', exact: true }).click();
  await expect(input.getByTestId('file-row')).toHaveCount(4);
});

test('MultipleFileInput keyboard reorder preserves non-reorderable rows', async ({ page }) => {
  const root = await open(page, 'multiplefileinput--templates-reorderable');
  const input = root.getByTestId('multiple-file-input');
  const rows = input.getByTestId('file-row');
  await expect(rows).toHaveCount(5);
  const handles = input.getByTestId('file-row-reorder-handle');
  await expect(handles).toHaveCount(3);
  await handles.first().press('ArrowDown');
  await expect(rows.nth(0)).toContainText('Заявление.docx');
  await expect(rows.nth(1)).toContainText('Договор.docx');
  await handles.last().press('ArrowDown');
  await expect(rows.nth(2)).toContainText('Согласие.docx');
  await expect(rows.nth(3)).toContainText('Паспорт.pdf');
  await expect(rows.nth(4)).toContainText('Приложение.pdf');
});

for (const width of [320, 390, 768, 1280]) {
  test(`Dropzone skeleton matches expected content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const root = await open(page, 'dropzone--skeleton-parity');
    const pairs = root.locator('[data-testid^="dropzone-parity-"]');
    await expect(pairs).toHaveCount(34);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const measurements = await pairs.evaluateAll(elements => elements.map(pair => {
      const loaded = pair.querySelector('[data-testid="dropzone"]')!.getBoundingClientRect();
      const skeleton = pair.querySelector('[data-testid="dropzone-skeleton"]')!.getBoundingClientRect();
      const atom = pair.querySelector('[data-testid="dropzone-skeleton"] > .fdoc-skeleton')!.getBoundingClientRect();
      return { id: pair.getAttribute('data-testid'), loaded: loaded.height, skeleton: skeleton.height, atom: atom.height, width: loaded.width, skeletonWidth: skeleton.width };
    }));
    for (const row of measurements) {
      expect(Math.abs(row.loaded - row.skeleton), row.id ?? '').toBeLessThanOrEqual(0.5);
      expect(Math.abs(row.loaded - row.atom), row.id ?? '').toBeLessThanOrEqual(0.5);
      expect(Math.abs(row.width - row.skeletonWidth), row.id ?? '').toBeLessThanOrEqual(0.5);
    }
  });
}

test('Dropzone Center Disabled hides all requirements and retains content-driven Figma geometry', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const root = await open(page, 'dropzone--center-disabled');
  const zone = root.getByTestId('dropzone');
  await expect(zone).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(zone).toHaveCSS('width', '456px');
  await expect(zone).toHaveCSS('height', '116px');
  await expect(zone.locator('.fdoc-dropzone__requirements')).toHaveCount(0);
  await expect(zone.getByRole('button', { name: 'Выбрать файл' })).toBeDisabled();
});
