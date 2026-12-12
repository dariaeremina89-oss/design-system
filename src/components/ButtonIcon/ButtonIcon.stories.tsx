import { qualityDocs } from '../../docs/quality';
import { coreDocs } from '../../docs/core-components';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { iconNames } from '../Icon/Icon';
import { ButtonIcon } from './ButtonIcon';

const meta = {
  title: 'Components/Actions/ButtonIcon',
  id: 'components-buttons-buttonicon',
  component: ButtonIcon,
  tags: ['autodocs', 'ready'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: coreDocs('ButtonIcon') + qualityDocs('ButtonIcon'),
      },
    },
  },
  args: {
    icon: 'cross',
    'aria-label': 'Close',
  },
  argTypes: {
    icon: { control: 'select', options: iconNames, description: 'Иконка из библиотеки проекта.' },
    iconView: { control: false, description: 'Произвольный слот иконки.' },
    size: { control: 'radio', options: ['xxsmall', 'xsmall', 'small', 'medium', 'large', 'giant'] },
    iconSize: { control: { type: 'number', min: 8, max: 48, step: 1 } },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'neutral', 'base', 'inverse', 'inverse-primary', 'inverse-light'],
    },
    state: { control: 'select', options: ['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'] },
    onClick: { action: 'click' },
  },
} satisfies Meta<typeof ButtonIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
      {(['xxsmall', 'xsmall', 'small', 'medium', 'large', 'giant'] as const).map((size) => (
        <ButtonIcon {...args} key={size} size={size} aria-label={size} />
      ))}
    </div>
  ),
};
export const AllColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
      {(['primary', 'secondary', 'tertiary', 'neutral', 'base', 'inverse', 'inverse-primary', 'inverse-light'] as const).map((color) => (
        <ButtonIcon {...args} key={color} color={color} aria-label={color} />
      ))}
    </div>
  ),
};
export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
      {(['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'] as const).map((state) => (
        <ButtonIcon {...args} key={state} state={state} aria-label={state} />
      ))}
    </div>
  ),
};
export const ForcedIconSize: Story = { args: { size: 'giant', iconSize: 16 } };

export const StateMatrix: Story = {
  render: (args) => (
    <div style={{ overflowX: 'auto', padding: 8 }}>
      <table style={{ borderSpacing: 20 }} aria-label="ButtonIcon: цвета и состояния">
        <thead><tr><th scope="col">Color</th>{['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'].map(state => <th key={state} scope="col">{state}</th>)}</tr></thead>
        <tbody>{(['primary', 'secondary', 'tertiary', 'neutral', 'base', 'inverse', 'inverse-primary', 'inverse-light'] as const).map(color => (
          <tr key={color}><th scope="row">{color}</th>{(['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'] as const).map(state => (
            <td key={state}><ButtonIcon {...args} color={color} state={state} aria-label={`${color} ${state}`} data-testid={`button-icon-${color}-${state}`} /></td>
          ))}</tr>
        ))}</tbody>
      </table>
    </div>
  ),
};

export const FullVariantMatrix: Story = {
  render: args => (
    <div style={{ display: 'grid', minWidth: 0, gap: 24 }}>
      {(['primary', 'secondary', 'tertiary', 'neutral', 'base', 'inverse', 'inverse-primary', 'inverse-light'] as const).map(color => (
        <section key={color} style={{ minWidth: 0, overflowX: 'auto', padding: 8 }} aria-label={color}>
          <table style={{ borderSpacing: 12 }}>
            <thead><tr><th scope="col">Size</th>{(['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'] as const).map(state => <th scope="col" key={state}>{state}</th>)}</tr></thead>
            <tbody>{(['xxsmall', 'xsmall', 'small', 'medium', 'large', 'giant'] as const).map(size => (
              <tr key={size}><th scope="row">{size}</th>{(['default', 'hover', 'focused', 'pressed', 'disabled', 'skeleton'] as const).map(state => (
                <td key={state} style={{ textAlign: 'center', padding: 4 }}>
                  <ButtonIcon {...args} color={color} size={size} state={state} aria-label={`${color} ${size} ${state}`} data-testid={`button-icon-matrix-${color}-${size}-${state}`} />
                </td>
              ))}</tr>
            ))}</tbody>
          </table>
        </section>
      ))}
    </div>
  ),
};
