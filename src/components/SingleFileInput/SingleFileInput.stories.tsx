import { qualityDocs } from '../../docs/quality';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge/Badge';
import { ButtonIcon } from '../ButtonIcon/ButtonIcon';
import { Link } from '../Link/Link';
import { singleFileInputDocs } from '../../docs/file-upload';
import { SingleFileInput } from './SingleFileInput';

function Interactive(args: React.ComponentProps<typeof SingleFileInput>) {
  const referenceWidth = args.size === 'mobile' ? 256 : 456;

  return (
    <div style={{ width: `min(${referenceWidth}px, calc(100vw - 32px))`, maxWidth: '100%' }}>
      <SingleFileInput {...args} />
    </div>
  );
}

const meta = {
  title: 'Components/Inputs/SingleFileInput',
  component: SingleFileInput,
  tags: ['autodocs', 'ready'],
  parameters: {
    layout: 'padded',
    docs: { description: { component: (singleFileInputDocs) + qualityDocs('SingleFileInput') } },
  },
  args: {
    type: 'default',
    size: 'desktop',
  },
  argTypes: {
    type: { control: 'select', options: ['default', 'disabled', 'skeleton'] },
    size: { control: 'select', options: ['desktop', 'mobile'] },
    validationMessage: { control: 'text' },
    accept: { control: 'text' },
    maxFileSize: { control: 'text' },
    onValidationError: { action: 'validationError' },
    buttonText: { control: 'text' },
    placeholder: { control: 'text' },
    file: { control: false },
    fileProps: { control: false },
    onFileChange: { action: 'fileChange' },
  },
  render: args => <Interactive {...args} />,
} satisfies Meta<typeof SingleFileInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Mobile: Story = { args: { size: 'mobile' } };
export const ValidationError: Story = { args: { validationMessage: 'Файл не соответствует требованиям' } };
export const MobileValidationError: Story = { args: { size: 'mobile', validationMessage: 'Файл не соответствует требованиям' } };
export const Disabled: Story = { args: { type: 'disabled' } };
export const DisabledValidationError: Story = { args: { type: 'disabled', validationMessage: 'Файл не соответствует требованиям' } };

export const Loading: Story = {
  args: {
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
      state: 'loading',
    },
  },
};
export const LoadingDisabled: Story = {
  args: {
    type: 'disabled',
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
      state: 'loading',
    },
  },
};
export const FilledFile: Story = {
  args: {
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
    },
  },
};
export const LongFileName: Story = {
  args: {
    fileProps: {
      fileName: 'Очень длинное название файла с большим количеством символов которое должно сокращаться многоточием.pdf',
      weight: '2,7 МБ',
    },
  },
};
export const FilledFileValidationError: Story = {
  args: {
    validationMessage: 'Файл не соответствует требованиям',
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
    },
  },
};
export const FilledTemplate: Story = {
  args: {
    fileProps: {
      fileName: 'File name',
      additionalContent: 'Шаблон',
    },
  },
};
export const FilledTemplateEdit: Story = {
  args: {
    fileProps: {
      fileName: 'File name.png',
      leadingIcon: 'pencil-paper',
      additionalContent: ({ disabled }) => (
        <Link href="#" size="medium" color="accent" decoration={null} disabled={disabled}>
          Заполнить
        </Link>
      ),
    },
  },
};
export const FilledDisabled: Story = {
  args: {
    type: 'disabled',
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
    },
  },
};
export const FilledWarning: Story = {
  args: {
    fileProps: {
      fileName: 'File name.png',
      weight: '2,7 МБ',
      message: { type: 'warning', text: 'Warning text' },
    },
  },
};

export const Skeleton: Story = { args: { type: 'skeleton' } };
export const MobileSkeleton: Story = { args: { type: 'skeleton', size: 'mobile' } };

export const FileValidation: Story = { args: { accept: '.pdf', maxFileSize: '1 МБ' } };

export const FilledDisabledWithBadge: Story = {
  args: { type: 'disabled', fileProps: { fileName: 'Договор.pdf' } },
  render: args => {
    const disabled = args.type === 'disabled' || args.fileProps?.disabled;
    const actionProps = {
      size: 'xsmall',
      iconSize: 24,
      color: 'neutral',
      style: { padding: 0 },
      className: disabled ? 'fdoc-button-icon--disabled' : undefined,
    } as const;
    return (
      <SingleFileInput {...args} fileProps={{
        ...args.fileProps,
        additionalContent: <>
          <Badge size="medium" state={disabled ? 'disabled' : 'default'}>Шаблон</Badge>
          <ButtonIcon {...actionProps} aria-label="Дополнительно" icon="info_circle" />
        </>,
        trailingAction: <ButtonIcon {...actionProps} aria-label="Действие" icon="more-vertical" />,
      }} />
    );
  },
};
