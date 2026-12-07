import { useRef, type ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Scrollbar } from '../components/Scrollbar/Scrollbar';
import { componentDocs } from '../docs/bulk-components';
import { qualityDocs } from '../docs/quality';

function ScrollbarDemo({ minThumbSize, className, 'data-testid': testId }: Pick<ComponentProps<typeof Scrollbar>, 'minThumbSize' | 'className' | 'data-testid'>) {
  const viewportRef = useRef<HTMLDivElement>(null);
  return (
    <div style={{ position: 'relative', width: 240, height: 240, background: 'var(--background-base-default)' }}>
      <div ref={viewportRef} className="fdoc-scrollbar-viewport" style={{ height: '100%', overflowY: 'auto' }}>
        {Array.from({ length: 14 }, (_, index) => (
          <div key={index} style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 12px' }}>
            Строка {index + 1}
          </div>
        ))}
      </div>
      <Scrollbar viewportRef={viewportRef} minThumbSize={minThumbSize} className={className} data-testid={testId} />
    </div>
  );
}

const meta = {
  title: 'Components/Elements/Scrollbar',
  component: Scrollbar,
  tags: ['autodocs', 'ready'],
  args: { viewportRef: { current: null }, minThumbSize: 32 },
  argTypes: {
    viewportRef: { control: false, description: 'Ссылка на прокручиваемую область.' },
    minThumbSize: { control: { type: 'number', min: 1 }, description: 'Минимальная высота ползунка в px.', table: { defaultValue: { summary: '32' } } },
    className: { control: 'text', description: 'Дополнительный CSS-класс.' },
    'data-testid': { control: 'text', description: 'Идентификатор для тестирования.', table: { defaultValue: { summary: 'scrollbar' } } },
  },
  parameters: {
    layout: 'centered',
    docs: { description: { component: componentDocs('Scrollbar') + qualityDocs('Scrollbar') } },
  },
  render: args => <ScrollbarDemo minThumbSize={args.minThumbSize} className={args.className} data-testid={args['data-testid']} />,
} satisfies Meta<typeof Scrollbar>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
