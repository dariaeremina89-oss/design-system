import { expect, test, type Page } from '@playwright/test';
import { expectColors, schemes } from './icon-button-contract';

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

test('ButtonIcon follows the fixed size and circular atom contract', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-buttonicon--default');
  const button = root.getByRole('button');
  const metrics = await button.evaluate((element) => {
    const computed = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
      boxSizing: computed.boxSizing,
      borderRadius: computed.borderRadius,
    };
  });

  expect(metrics.width).toBe(40);
  expect(metrics.height).toBe(40);
  expect(metrics.boxSizing).toBe('border-box');
  expect(metrics.borderRadius).toBe('9999px');
});

test('ButtonIcon focus does not change its outer dimensions', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-buttonicon--default');
  const button = root.getByRole('button');
  const before = await button.boundingBox();

  await button.focus();
  const after = await button.boundingBox();
  const focusStyles = await button.evaluate((element) => getComputedStyle(element).outlineWidth);

  expect(after?.width).toBe(before?.width);
  expect(after?.height).toBe(before?.height);
  expect(focusStyles).toBe('4px');
});

test('ButtonIcon disabled state is native and non-interactive', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-buttonicon--states');
  const disabled = root.locator('button[data-button-icon-state="disabled"]');
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveCSS('cursor', 'default');
});

test('ButtonIcon skeleton uses the shared animated skeleton atom', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-buttonicon--states');
  const skeleton = root.locator('.fdoc-button-icon__skeleton');
  await expect(skeleton).toHaveCount(1);
  await expect(skeleton).toHaveClass(/fdoc-skeleton/);
  await expect(skeleton).toHaveCSS('border-radius', '9999px');
});

test('ButtonIcon matches every color and forced state including Skeleton', async ({ page }) => {
  await openStory(page, 'components-buttons-buttonicon--state-matrix');
  for (const color of Object.keys(schemes) as (keyof typeof schemes)[]) {
    for (const state of ['default', 'hover', 'focused', 'pressed', 'disabled']) {
      const button = page.getByTestId(`button-icon-${color}-${state}`);
      await expectColors(button, color, state);
      await expect(button).toHaveCSS('width', '40px');
      await expect(button.locator('[data-icon]')).toHaveCSS('width', '24px');
      if (state !== 'default') {
        await button.hover({ force: true });
        await expectColors(button, color, state);
        await page.mouse.move(0, 0);
      }
    }
    const skeleton = page.getByTestId(`button-icon-${color}-skeleton`);
    await expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    await expect(skeleton).toHaveCSS('width', '40px');
    const iconOnly = color === 'tertiary' || color === 'neutral';
    await expect(skeleton.locator('.fdoc-skeleton--icon')).toHaveCount(iconOnly ? 1 : 0);
    if (iconOnly) await expect(skeleton).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  }
});

test('ButtonIcon responds to hover, press and keyboard focus for all colors', async ({ page }) => {
  await openStory(page, 'components-buttons-buttonicon--all-colors');
  for (const color of Object.keys(schemes) as (keyof typeof schemes)[]) {
    const button = page.getByRole('button', { name: color, exact: true });
    await expectColors(button, color, 'default');
    await button.hover();
    await expectColors(button, color, 'hover');
    await page.mouse.down();
    await expectColors(button, color, 'pressed');
    await page.mouse.up();
    await page.mouse.move(0, 0);
    await page.keyboard.press('Tab');
    await button.focus();
    await expectColors(button, color, 'focused');
    await button.hover();
    await expectColors(button, color, 'hover');
    await expect(button).toHaveCSS('outline-width', '4px');
    await page.keyboard.down('Space');
    await expectColors(button, color, 'pressed');
    await expect(button).toHaveCSS('outline-width', '4px');
    await page.keyboard.up('Space');
    await page.mouse.move(0, 0);
  }
});

test('ButtonIcon focus stays outside all six sizes without moving the icon', async ({ page }) => {
  await openStory(page, 'components-buttons-buttonicon--all-sizes');
  for (const size of ['xxsmall', 'xsmall', 'small', 'medium', 'large', 'giant']) {
    const button = page.getByRole('button', { name: size, exact: true });
    const before = await button.boundingBox();
    const iconBefore = await button.locator('[data-icon]').boundingBox();
    await button.focus();
    await expect(button).toHaveCSS('outline-width', '4px');
    await expect(button).toHaveCSS('outline-offset', '0px');
    await expect(button).toHaveCSS('box-shadow', 'none');
    expect(await button.boundingBox()).toEqual(before);
    expect(await button.locator('[data-icon]').boundingBox()).toEqual(iconBefore);
  }
});

test('ButtonIcon activates with Enter and Space and skips disabled in Tab order', async ({ page }) => {
  await openStory(page, 'components-buttons-buttonicon--states');
  const button = page.getByRole('button', { name: 'default', exact: true });
  await button.evaluate(el => {
    el.setAttribute('data-test-clicks', '0');
    el.addEventListener('click', () => el.setAttribute('data-test-clicks', String(Number(el.getAttribute('data-test-clicks')) + 1)));
  });
  await button.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await expect(button).toHaveAttribute('data-test-clicks', '2');
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'disabled', exact: true })).not.toBeFocused();
  }
});

test('ButtonIcon renders all 288 Figma variants with correct geometry and tokens', async ({ page }) => {
  const root = await openStory(page, 'components-buttons-buttonicon--full-variant-matrix');
  await expect(root.locator('[data-testid^="button-icon-matrix-"]:not([data-testid$="-skeleton-icon"])')).toHaveCount(288);
  await page.evaluate(() => document.fonts.ready);
  const errors = await root.evaluate((element, contract) => {
    const sizes = { xxsmall: [16,16], xsmall: [24,16], small: [32,16], medium: [40,24], large: [48,32], giant: [56,40] };
    const states = ['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'];
    const errors: string[] = [];
    for (const [color, scheme] of Object.entries(contract)) {
      const [background, icon, disabledIcon, focus] = scheme;
      for (const [size, [width, glyph]] of Object.entries(sizes)) {
        for (const state of states) {
          const key = `${color}-${size}-${state}`;
          const button = element.querySelector<HTMLElement>(`[data-testid="button-icon-matrix-${key}"]`);
          if (!button) { errors.push(key + ': missing'); continue; }
          const style = getComputedStyle(button);
          const rect = button.getBoundingClientRect();
          const check = (condition: boolean, property: string) => { if (!condition) errors.push(key + ': ' + property); };
          check(rect.width === width && rect.height === width, 'outer dimensions');
          check(style.borderRadius === '9999px', 'radius');
          if (state === 'skeleton') {
            check(button.getAttribute('aria-hidden') === 'true' && button.tagName !== 'BUTTON', 'skeleton semantics');
            const placeholder = button.querySelector('.fdoc-skeleton--icon');
            const iconOnly = color === 'tertiary' || color === 'neutral';
            check(Boolean(placeholder) === iconOnly, 'skeleton type');
            if (placeholder) {
              const bounds = placeholder.getBoundingClientRect();
              check(bounds.width === glyph && bounds.height === glyph, 'skeleton icon dimensions');
            }
            continue;
          }
          const iconElement = button.querySelector('[data-icon]');
          const bounds = iconElement?.getBoundingClientRect();
          check(bounds?.width === glyph && bounds.height === glyph, 'glyph dimensions');
          if (bounds) check(Math.abs(bounds.x + bounds.width/2 - rect.x - rect.width/2) < 0.6 && Math.abs(bounds.y + bounds.height/2 - rect.y - rect.height/2) < 0.6, 'glyph centering');
          check((button as HTMLButtonElement).disabled === (state === 'disabled'), 'disabled semantics');
          const transparent = background === 'transparent';
          const bg = transparent && ['default','focused','disabled'].includes(state) ? 'transparent' : `--background-${transparent ? 'base-default' : background}${['hover','pressed','disabled'].includes(state) ? '-' + state : ''}`;
          const probe = document.createElement('span');
          button.appendChild(probe);
          const resolve = (token: string) => { probe.style.color = token === 'transparent' ? token : `var(${token})`; return getComputedStyle(probe).color; };
          check(style.backgroundColor === resolve(bg), 'background token');
          check(style.color === resolve(`--icon-${state === 'disabled' ? disabledIcon : icon}`), 'icon token');
          if (state === 'focused') check(style.outlineWidth === '4px' && style.outlineStyle === 'solid' && style.outlineColor === resolve(`--border-${focus}`), 'focus stroke');
          probe.remove();
        }
      }
    }
    return errors;
  }, schemes);
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1280]) {
  test(`ButtonIcon sizes stay fixed at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    const root = await openStory(page, 'components-buttons-buttonicon--all-sizes');
    for (const [size, buttonSize, iconSize] of [['xxsmall',16,16], ['xsmall',24,16], ['small',32,16], ['medium',40,24], ['large',48,32], ['giant',56,40]] as const) {
      const button = root.getByRole('button', { name: size, exact: true });
      await expect(button).toHaveCSS('width', `${buttonSize}px`);
      await expect(button).toHaveCSS('height', `${buttonSize}px`);
      await expect(button.locator('[data-icon]')).toHaveCSS('width', `${iconSize}px`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
