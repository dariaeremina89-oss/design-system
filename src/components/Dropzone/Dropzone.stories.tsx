import { qualityDocs } from '../../docs/quality';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { dropzoneDocs } from '../../docs/file-upload';
import { Dropzone } from './Dropzone';

const meta = {
  title: 'Components/Inputs/Dropzone',
  component: Dropzone,
  tags: ['autodocs', 'ready'],
  parameters: {
    layout: 'padded',
    docs: { description: { component: (dropzoneDocs) + qualityDocs('Dropzone') } },
  },
  args: {
    state: 'default',
    align: 'left',
    showFormats: true,
    showMaxQuantity: false,
    showMaxFileSize: true,
    showMaxTotalSize: false,
  },
  argTypes: {
    state: { control: 'select', options: ['default', 'hover', 'focused', 'pressed', 'disabled', 'error', 'success', 'skeleton'] },
    align: { control: 'select', options: ['left', 'center'] },
    formats: { control: 'text' },
    maxQuantity: { control: 'number' },
    maxFileSize: { control: 'text' },
    maxTotalSize: { control: 'text' },
    currentQuantity: { control: 'number' },
    currentTotalSize: { control: 'text' },
    showFormats: { control: 'boolean' },
    showMaxQuantity: { control: 'boolean' },
    showMaxFileSize: { control: 'boolean' },
    showMaxTotalSize: { control: 'boolean' },
    multiple: { control: 'boolean' },
    onFiles: { action: 'files' },
    onValidationError: { action: 'validationError' },
  },
  decorators: [Story => <div style={{ width: 456, maxWidth: '100%' }}><Story /></div>],
} satisfies Meta<typeof Dropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Hover: Story = { args: { state: 'hover' } };
export const Focused: Story = { args: { state: 'focused' } };
export const Pressed: Story = { args: { state: 'pressed' } };
export const Disabled: Story = { args: { state: 'disabled' } };
export const Error: Story = { args: { state: 'error' } };
export const Success: Story = { args: { state: 'success' } };
export const Skeleton: Story = { args: { state: 'skeleton' } };

export const Center: Story = { args: { align: 'center' } };
export const CenterHover: Story = { args: { align: 'center', state: 'hover' } };
export const CenterFocused: Story = { args: { align: 'center', state: 'focused' } };
export const CenterPressed: Story = { args: { align: 'center', state: 'pressed' } };
export const CenterDisabled: Story = { args: { align: 'center', state: 'disabled' } };
export const CenterError: Story = { args: { align: 'center', state: 'error' } };
export const CenterSuccess: Story = { args: { align: 'center', state: 'success' } };
export const CenterSkeleton: Story = { args: { align: 'center', state: 'skeleton' } };

export const SkeletonParity: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: '100%', minWidth: 0 }}>
      {(['left', 'center'] as const).flatMap(align =>
        Array.from({ length: 16 }, (_, mask) => {
          const requirements = {
            align,
            showFormats: Boolean(mask & 1),
            showMaxQuantity: Boolean(mask & 2),
            showMaxFileSize: Boolean(mask & 4),
            showMaxTotalSize: Boolean(mask & 8),
          };
          return (
            <div key={align + mask} data-testid={`dropzone-parity-${align}-${mask}`}>
              <Dropzone {...requirements} />
              <Dropzone {...requirements} state="skeleton" />
            </div>
          );
        }),
      )}
      {(['left', 'center'] as const).map(align => (
        <div key={align} data-testid={`dropzone-parity-${align}-long`}>
          <Dropzone align={align} formats=".doc, .docx, .xlsx, .pdf, .jpeg, .png, .tiff, .webp, .very-long-extension-without-spaces" showMaxQuantity showMaxTotalSize />
          <Dropzone align={align} formats=".doc, .docx, .xlsx, .pdf, .jpeg, .png, .tiff, .webp, .very-long-extension-without-spaces" showMaxQuantity showMaxTotalSize state="skeleton" />
        </div>
      ))}
    </div>
  ),
};
