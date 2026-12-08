import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Badge } from '../Badge/Badge';
import { Button } from './Button';

describe('Button', () => {
  it.each([
    ['small', '32', '16', '8px', '12px', '2px', '12px', '16px'],
    ['medium', '40', '20', '8px', '16px', '2px', '14px', '20px'],
    ['large', '48', '24', '8px', '16px', '4px', '16px', '24px'],
    ['giant', '56', '28', '12px', '20px', '4px', '16px', '24px'],
  ] as const)('matches the Figma geometry and typography for %s', (size, height, icon, paddingY, paddingX, gap, fontSize, lineHeight) => {
    render(<Button text={size} size={size} iconLeft="check" />);
    const button = screen.getByRole('button', { name: size });

    expect(button).toHaveAttribute('data-button-size', height);
    expect(button).toHaveStyle({
      '--fdoc-button-height': `${height}px`,
      '--fdoc-button-icon-size': `${icon}px`,
      '--fdoc-button-padding-y': paddingY,
      '--fdoc-button-padding-x': paddingX,
      '--fdoc-button-gap': gap,
    });
    expect(screen.getByTestId('button-text')).toHaveStyle({ fontSize: `${fontSize}px`, lineHeight: `${lineHeight}px` });
  });

  it('uses a native button and the local icon library', () => {
    render(<Button text="Save" iconLeft="check" onClick={() => undefined} />);
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toHaveAttribute('type', 'button');
    expect(button.querySelector('[data-icon="check"]')).toBeTruthy();
    expect(screen.getByTestId('button-text')).toHaveTextContent('Save');
  });

  it('updates the visible text when the text prop changes', () => {
    const { rerender } = render(<Button text="First" />);

    expect(screen.getByTestId('button-text')).toHaveTextContent('First');
    rerender(<Button text="Second" />);
    expect(screen.getByTestId('button-text')).toHaveTextContent('Second');
  });

  it('supports both icon slots, custom slots and Badge slots', () => {
    render(
      <Button
        text="Action"
        iconLeftView={<span data-testid="custom-left" />}
        iconRight="arrow-right"
        badgeLeft={<Badge size="small" color="inverse" text="2" data-testid="badge-left" />}
        badgeRight={<Badge size="small" color="inverse" text="9" data-testid="badge-right" />}
      />,
    );

    expect(screen.getByTestId('custom-left')).toBeInTheDocument();
    expect(screen.getByTestId('button-icon-right')).toBeInTheDocument();
    expect(screen.getByTestId('badge-left')).toBeInTheDocument();
    expect(screen.getByTestId('badge-right')).toBeInTheDocument();
  });

  it('keeps the Figma slot order: icon, badge, text, badge, icon', () => {
    render(
      <Button
        text="Action"
        iconLeft="check"
        badgeLeft={<Badge size="small" color="inverse">2</Badge>}
        badgeRight={<Badge size="small" color="inverse">9</Badge>}
        iconRight="arrow-right"
      />,
    );

    expect(Array.from(screen.getByRole('button').children).map((child) => child.getAttribute('data-testid'))).toEqual([
      'button-icon-left',
      'button-badge-left',
      'button-text',
      'button-badge-right',
      'button-icon-right',
    ]);
  });

  it('allows every icon and Badge slot to be explicitly shown or hidden', () => {
    const slots = {
      iconLeft: 'check' as const,
      iconRight: 'arrow-right' as const,
      badgeLeft: <Badge size="small" color="inverse">2</Badge>,
      badgeRight: <Badge size="small" color="inverse">9</Badge>,
    };
    const { rerender } = render(
      <Button
        {...slots}
        text="Action"
        showIconLeft={false}
        showBadgeLeft={false}
        showBadgeRight={false}
        showIconRight={false}
      />,
    );

    expect(screen.queryByTestId('button-icon-left')).not.toBeInTheDocument();
    expect(screen.queryByTestId('button-badge-left')).not.toBeInTheDocument();
    expect(screen.queryByTestId('button-badge-right')).not.toBeInTheDocument();
    expect(screen.queryByTestId('button-icon-right')).not.toBeInTheDocument();

    rerender(<Button {...slots} text="Action" showIconLeft showBadgeLeft showBadgeRight showIconRight />);
    expect(screen.getByTestId('button-icon-left')).toBeInTheDocument();
    expect(screen.getByTestId('button-badge-left')).toBeInTheDocument();
    expect(screen.getByTestId('button-badge-right')).toBeInTheDocument();
    expect(screen.getByTestId('button-icon-right')).toBeInTheDocument();
  });

  it('uses native disabled behavior for the disabled state', () => {
    const onClick = vi.fn();
    render(<Button text="Disabled" state="disabled" onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Disabled' });

    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('replaces the left icon with Progress Indicator while loading', () => {
    const onClick = vi.fn();
    render(<Button text="Save" iconLeft="check" isLoading onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Save' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByTestId('button-loading')).toBeInTheDocument();
    expect(button.querySelector('[data-icon="check"]')).not.toBeInTheDocument();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('uses the external focus stroke without changing the layout size', () => {
    render(<Button text="Focused" size="large" state="focused" />);
    const button = screen.getByRole('button', { name: 'Focused' });

    expect(button).toHaveStyle({
      boxSizing: 'border-box',
      '--fdoc-button-height': '48px',
    });
    expect(button).toHaveClass('fdoc-button--focused');
  });

  it('does not impose a fixed width on Badge slots', () => {
    render(
      <Button
        text="Action"
        size="large"
        badgeLeft={<Badge size="large" color="inverse" text="2" data-testid="badge-left" />}
        badgeRight={<Badge size="large" color="inverse" text="999+" data-testid="badge-right" />}
      />,
    );
    expect(screen.getByTestId('button-badge-left')).toHaveStyle({ minWidth: '0', height: 'auto' });
    expect(screen.getByTestId('button-badge-right')).toHaveStyle({ minWidth: '0', height: 'auto' });
  });

  it.each([
    ['primary', 'inverse', 'default'],
    ['base', 'inverse', 'default'],
    ['secondary', 'inverse', 'default'],
    ['tertiary', 'inverse', 'default'],
    ['inverse', 'primary', 'default'],
    ['inverse-primary', 'primary', 'default'],
    ['primary', 'inverse', 'disabled'],
    ['inverse', 'primary', 'disabled'],
  ] as const)('synchronizes nested Badge for %s/%s', (buttonColor, badgeColor, badgeState) => {
    render(
      <Button
        text="Action"
        color={buttonColor}
        state={badgeState === 'disabled' ? 'disabled' : 'default'}
        badgeLeft={<Badge color="primary" state="default" text="2" data-testid="nested-badge" />}
      />,
    );

    const badge = screen.getByTestId('nested-badge');
    expect(badge).toHaveAttribute('data-badge-color', badgeColor);
    expect(badge).toHaveAttribute('data-badge-state', badgeState);
  });

  it.each([
    ['primary', 'var(--background-primary-default)', 'var(--text-primary-default)', 'var(--icon-primary-default-light)'],
    ['base', 'var(--background-base-default)', 'var(--text-base-default)', 'var(--icon-base-default-light)'],
    ['secondary', 'var(--background-base-secondary)', 'var(--text-base-default)', 'var(--icon-base-default-light)'],
    ['tertiary', 'transparent', 'var(--text-base-default)', 'var(--icon-base-default-light)'],
    ['inverse', 'var(--background-base-inverse)', 'var(--text-base-inverse)', 'var(--icon-base-inverse)'],
    ['inverse-primary', 'var(--background-base-inverse)', 'var(--text-primary-inverse-light)', 'var(--icon-primary-inverse-light)'],
  ] as const)('maps %s to Figma semantic tokens', (color, background, text, icon) => {
    render(<Button text={color} color={color} iconLeft="check" />);
    const button = screen.getByRole('button', { name: color });
    const styles = getComputedStyle(button);

    expect(styles.getPropertyValue('--fdoc-button-background').trim()).toBe(background);
    expect(styles.getPropertyValue('--fdoc-button-text').trim()).toBe(text);
    expect(styles.getPropertyValue('--fdoc-button-icon').trim()).toBe(icon);
  });

  it('does not change text or icon tokens on hover and pressed states', () => {
    render(<Button text="Action" color="primary" state="hover" iconLeft="check" />);
    const hover = screen.getByRole('button', { name: 'Action' });
    expect(getComputedStyle(hover).getPropertyValue('--fdoc-button-text').trim()).toBe('var(--text-primary-default)');
    expect(getComputedStyle(hover).getPropertyValue('--fdoc-button-icon').trim()).toBe('var(--icon-primary-default-light)');

    render(<Button text="Pressed" color="primary" state="pressed" iconLeft="check" />);
    const pressed = screen.getByRole('button', { name: 'Pressed' });
    expect(getComputedStyle(pressed).getPropertyValue('--fdoc-button-text').trim()).toBe('var(--text-primary-default)');
    expect(getComputedStyle(pressed).getPropertyValue('--fdoc-button-icon').trim()).toBe('var(--icon-primary-default-light)');
  });

  it('renders a shared, non-interactive rounded skeleton', () => {
    render(<Button state="skeleton" size="giant" skeletonWidth={232} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    const skeleton = screen.getByTestId('button-skeleton');

    expect(skeleton).toHaveClass('fdoc-skeleton', 'fdoc-skeleton--rounded', 'fdoc-button__skeleton');
    expect(skeleton).toHaveStyle({ width: '232px', height: '56px' });
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps the button text on one line for long content', () => {
    render(<Button text="A very long action that must stay on one line" style={{ width: 160 }} />);
    expect(screen.getByTestId('button-text')).toHaveStyle({
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    });
  });
});

describe('Button audit regressions', () => {
  it.each(['small', 'medium', 'large', 'giant'] as const)('synchronizes both Badge sizes for %s without changing the label', size => {
    render(<Button size={size} text="Действие" badgeLeft={<Badge size="giant">2</Badge>} badgeRight={<Badge size="smallest">9</Badge>} />);
    expect(screen.getByRole('button', { name: 'Действие', exact: true })).toBeInTheDocument();
    for (const slot of ['button-badge-left', 'button-badge-right']) {
      expect(screen.getByTestId(slot).querySelector('[data-badge-size]')).toHaveAttribute('data-badge-size', size);
      expect(screen.getByTestId(slot)).toHaveAttribute('aria-hidden', 'true');
    }
  });

  it('blocks repeated activation key defaults while forwarding consumer keyboard events', () => {
    const onKeyDown = vi.fn();
    render(<Button text="Действие" onKeyDown={onKeyDown} />);
    const button = screen.getByRole('button');
    expect(fireEvent.keyDown(button, { key: 'Enter', repeat: false })).toBe(true);
    expect(fireEvent.keyDown(button, { key: 'Enter', repeat: true })).toBe(false);
    expect(fireEvent.keyDown(button, { key: ' ', repeat: true })).toBe(false);
    expect(fireEvent.keyDown(button, { key: 'ArrowDown', repeat: true })).toBe(true);
    expect(onKeyDown).toHaveBeenCalledTimes(4);
  });
});
