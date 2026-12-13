import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Dropzone } from './Dropzone';

describe('Dropzone', () => {
  it('opens the native picker from the whole Dropzone without recursive input clicks', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    render(<Dropzone />);

    fireEvent.click(screen.getByTestId('dropzone'));

    expect(click).toHaveBeenCalledOnce();
    click.mockRestore();
  });

  it('opens the native picker from the Center button', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    render(<Dropzone align="center" />);

    fireEvent.click(screen.getByRole('button', { name: 'Выбрать файл' }));

    expect(click).toHaveBeenCalledOnce();
    click.mockRestore();
  });

  it('opens the native picker from keyboard', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    render(<Dropzone />);
    const root = screen.getByTestId('dropzone');

    fireEvent.keyDown(root, { key: 'Enter' });
    fireEvent.keyUp(root, { key: 'Enter' });

    expect(click).toHaveBeenCalledOnce();
    click.mockRestore();
  });

  it('passes selected files to onFiles', () => {
    const onFiles = vi.fn();
    const { container } = render(<Dropzone onFiles={onFiles} />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['content'], 'document.pdf', { type: 'application/pdf' });

    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
  });

  it('passes valid dropped files to onFiles', () => {
    const onFiles = vi.fn();
    render(<Dropzone formats=".pdf" maxFileSize="10 Б" onFiles={onFiles} />);
    const file = new File(['x'], 'document.pdf', { type: 'application/pdf' });

    fireEvent.drop(screen.getByTestId('dropzone'), {
      dataTransfer: { types: ['Files'], files: [file] },
    });

    expect(onFiles).toHaveBeenCalledWith([file]);
  });

  it('validates configured requirements even when their text rows are hidden', () => {
    const onFiles = vi.fn();
    const onValidationError = vi.fn();
    const { container } = render(
      <Dropzone
        formats=".pdf"
        maxFileSize="1 Б"
        showFormats={false}
        showMaxFileSize={false}
        onFiles={onFiles}
        onValidationError={onValidationError}
      />,
    );
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['xx'], 'document.txt', { type: 'text/plain' });

    fireEvent.change(input, { target: { files: [file] } });

    expect(onFiles).not.toHaveBeenCalled();
    expect(onValidationError).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ reason: 'format', fileName: 'document.txt' }),
      expect.objectContaining({ reason: 'file-size', fileName: 'document.txt' }),
    ]));
    expect(screen.getByTestId('dropzone')).toHaveClass('fdoc-dropzone--error');
    expect(screen.getByTestId('dropzone')).toHaveAttribute('aria-invalid', 'true');
  });

  it('includes already added files in quantity and total-size validation', () => {
    const onFiles = vi.fn();
    const onValidationError = vi.fn();
    const { container } = render(
      <Dropzone
        formats=".pdf"
        maxQuantity={2}
        maxFileSize="10 Б"
        maxTotalSize="3 Б"
        currentQuantity={1}
        currentTotalSize="2 Б"
        onFiles={onFiles}
        onValidationError={onValidationError}
      />,
    );
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const first = new File(['x'], 'one.pdf', { type: 'application/pdf' });
    const second = new File(['x'], 'two.pdf', { type: 'application/pdf' });

    fireEvent.change(input, { target: { files: [first, second] } });

    expect(onFiles).not.toHaveBeenCalled();
    expect(onValidationError).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ reason: 'quantity', limit: 2 }),
      expect.objectContaining({ reason: 'total-size', limit: '3 Б' }),
    ]));
  });

  it('uses Center defaults for both visible requirements and validation', () => {
    const onFiles = vi.fn();
    const onValidationError = vi.fn();
    const { container } = render(<Dropzone align="center" onFiles={onFiles} onValidationError={onValidationError} />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const invalid = new File(['x'], 'document.pdf', { type: 'application/pdf' });
    const requirements = container.querySelector('.fdoc-dropzone__requirements');

    expect(requirements).toHaveTextContent('Допустимые форматы: .docx, xlsx');
    expect(requirements).toHaveTextContent('Максимальный размер — 5 МБ');

    fireEvent.change(input, { target: { files: [invalid] } });
    expect(onFiles).not.toHaveBeenCalled();
    expect(onValidationError).toHaveBeenCalledWith(expect.arrayContaining([
      expect.objectContaining({ reason: 'format', fileName: 'document.pdf', limit: '.docx, xlsx' }),
    ]));
  });

  it('uses drag-over visual state only for actual file drags', () => {
    render(<Dropzone />);
    const root = screen.getByTestId('dropzone');

    fireEvent.dragOver(root, { dataTransfer: { types: [], files: [] } });
    expect(root).toHaveClass('fdoc-dropzone--default');

    fireEvent.dragOver(root, { dataTransfer: { types: ['Files'], files: [] } });
    expect(root).toHaveClass('fdoc-dropzone--drag-over');
    fireEvent.dragLeave(root);
    expect(root).toHaveClass('fdoc-dropzone--default');
  });

  it('ignores internal reorder drops instead of treating them as file adding', () => {
    const onFiles = vi.fn();
    render(<Dropzone onFiles={onFiles} />);
    const root = screen.getByTestId('dropzone');

    fireEvent.drop(root, { dataTransfer: { types: ['text/plain'], files: [] } });
    expect(onFiles).not.toHaveBeenCalled();
    expect(root).toHaveClass('fdoc-dropzone--default');
  });

  it('does not open picker or accept files in Disabled', () => {
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => undefined);
    const onFiles = vi.fn();
    const { container } = render(<Dropzone state="disabled" onFiles={onFiles} />);
    const root = screen.getByTestId('dropzone');
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;

    fireEvent.click(root);
    fireEvent.change(input, { target: { files: [new File(['x'], 'document.pdf', { type: 'application/pdf' })] } });

    expect(click).not.toHaveBeenCalled();
    expect(onFiles).not.toHaveBeenCalled();
    expect(input).toBeDisabled();
    expect(screen.getByText('Загрузка файлов недоступна')).toBeInTheDocument();
    expect(screen.queryByText(/Допустимые форматы/)).not.toBeInTheDocument();
    click.mockRestore();
  });

  it('supports Focused and Error states from Figma', () => {
    const { rerender } = render(<Dropzone state="focused" />);
    expect(screen.getByTestId('dropzone')).toHaveClass('fdoc-dropzone--focused');

    rerender(<Dropzone state="error" />);
    expect(screen.getByText('Вы загружаете недопустимые файлы')).toBeInTheDocument();
    expect(document.querySelector('[data-icon="filled/exclamation_circle_filled"]')).toBeInTheDocument();
  });

  it('renders Skeleton for both alignments', () => {
    const { rerender } = render(<Dropzone state="skeleton" />);
    expect(screen.getByTestId('dropzone-skeleton')).toBeInTheDocument();
    rerender(<Dropzone state="skeleton" align="center" />);
    const skeleton = screen.getByTestId('dropzone-skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton.querySelector('[inert]')).not.toBeNull();
    expect(skeleton.querySelector('input[type=file]')).toBeNull();
  });
});

describe('Dropzone requirements and drag boundaries', () => {
  it('hides requirements in both Disabled layouts and restores them on enable', () => {
    const { rerender } = render(<Dropzone align="center" state="disabled" showMaxQuantity showMaxTotalSize />);
    expect(screen.queryByText(/Допустимые форматы/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Максимальное количество/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Максимальный общий размер/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Выбрать файл' })).toBeDisabled();
    rerender(<Dropzone align="center" showMaxQuantity showMaxTotalSize />);
    expect(screen.getByText(/Допустимые форматы/)).toBeVisible();
    expect(screen.getByText(/Максимальное количество/)).toBeVisible();
    expect(screen.getByText(/Максимальный общий размер/)).toBeVisible();
    rerender(<Dropzone align="left" state="disabled" showMaxQuantity showMaxTotalSize />);
    expect(screen.queryByText(/Допустимые форматы/)).not.toBeInTheDocument();
  });
  it('omits empty requirements without retaining their layout gap', () => {
    const { container } = render(<Dropzone align="center" showFormats={false} showMaxQuantity={false} showMaxFileSize={false} showMaxTotalSize={false} />);
    expect(container.querySelector('.fdoc-dropzone__requirements')).toBeNull();
  });
  it('maintains drag-over while traversing descendants and clears it on exit', () => {
    render(<Dropzone />);
    const root = screen.getByTestId('dropzone');
    const child = screen.getByText(/Перетащите файлы/);
    const dataTransfer = { types: ['Files'], files: [] };
    fireEvent.dragEnter(root, { dataTransfer });
    fireEvent.dragEnter(child, { dataTransfer });
    fireEvent.dragLeave(root, { dataTransfer });
    expect(root).toHaveClass('fdoc-dropzone--drag-over');
    fireEvent.dragLeave(child, { dataTransfer });
    expect(root).toHaveClass('fdoc-dropzone--default');
  });
});
