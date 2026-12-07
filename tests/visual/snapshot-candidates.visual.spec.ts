import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const capture = process.env.QA_CAPTURE_CANDIDATES === '1';
const themes = [
  { name: 'light', mode: 'light', primary: null },
  { name: 'dark', mode: 'dark', primary: null },
  { name: 'custom-light', mode: 'light', primary: '#2f26ff' },
  { name: 'custom-dark', mode: 'dark', primary: '#2f26ff' },
] as const;

const cases = [
  { story: 'components-buttons-button--all-sizes', widths: [390, 1280] },
  { story: 'components-buttons-button--states', widths: [1280] },
  { story: 'components-buttons-button--full-width', widths: [320, 390, 768, 1280] },
] as const;

test.describe('Visual baseline candidates (not approved reference images)', () => {
  test.skip(!capture, 'Capture only in the dedicated candidate workflow');

  for (const entry of cases) {
    for (const width of entry.widths) {
      for (const theme of themes) {
        test(`${entry.story} / ${width} / ${theme.name}`, async ({ page }, testInfo) => {
          await page.setViewportSize({ width, height: 900 });
          await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: theme.mode });
          await page.addInitScript(({ mode, primary }) => {
            localStorage.setItem('fdoc-color-mode-v1', mode);
            if (primary) localStorage.setItem('fdoc-primary-color-v1', primary);
            else localStorage.removeItem('fdoc-primary-color-v1');
          }, theme);
          await page.goto(`/iframe.html?id=${entry.story}&viewMode=story`);
          await expect(page.locator('html')).toHaveAttribute('data-color-mode', theme.mode);
          const content = page.locator('.fdoc-story-stage__content');
          await expect(content).toBeVisible();
          await expect(content.locator('button').first()).toBeVisible();
          await page.evaluate(() => document.fonts.ready.then(() => undefined));
          const folder = testInfo.outputPath('candidates');
          await mkdir(folder, { recursive: true });
          await content.screenshot({
            path: join(folder, `${entry.story}-${width}-${theme.name}.png`),
            animations: 'disabled',
            caret: 'hide',
            scale: 'css',
          });
        });
      }
    }
  }
});
