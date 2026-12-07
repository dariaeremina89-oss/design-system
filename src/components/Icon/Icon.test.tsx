import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon, iconNames } from './Icon';
import iconAssets from './icon-assets.json';

describe('Icon', () => {
  it('includes the synchronized flashlight and chevron assets', () => {
    expect(iconNames).toContain('flashlight');
    expect(iconAssets.flashlight).toContain('viewBox="0 0 24 24"');
    const states = ['Default', 'Hover', 'Pressed', 'Disabled'] as const;
    for (const state of states) {
      const name = `chevron/State=${state}` as const;
      expect(iconNames).toContain(name);
      expect(iconAssets[name]).toContain('viewBox="0 0 7 4"');
    }
  });

  it('renders the flashlight and chevron through the existing theme-aware mask', () => {
    const { container } = render(<><Icon name="flashlight" size={24} /><Icon name="chevron/State=Default" size={7} color="var(--icon-base-secondary)" /></>);
    for (const name of ['flashlight', 'chevron/State=Default']) {
      const icon = container.querySelector<HTMLElement>(`[data-icon="${name}"]`);
      expect(icon?.tagName).toBe('SPAN');
      expect(icon?.style.getPropertyValue('--fdoc-icon-mask')).toContain('data:image/svg+xml,');
    }
    expect(container.querySelector<HTMLElement>('[data-icon="flashlight"]')?.style.getPropertyValue('--fdoc-icon-size')).toBe('24px');
  });

  it('keeps layered cursor fills by rendering the SVG as an image', () => {
    render(<Icon name="cursors/cursor" />);

    const icon = document.querySelector('[data-icon="cursors/cursor"]');

    expect(icon?.tagName).toBe('IMG');
    expect(icon).toHaveClass('fdoc-icon--color');
  });
});
