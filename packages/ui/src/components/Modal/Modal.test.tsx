import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    children: <div>Modal Content</div>,
  };

  describe('rendering', () => {
    it('renders when isOpen is true', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Modal Content</div></Modal>);
      expect(screen.getByText('Modal Content')).toBeInTheDocument();
    });

    it('does not render when isOpen is false', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={false} onClose={onClose}><div>Modal Content</div></Modal>);
      expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
    });

    it('renders with Header, Body, and Footer', () => {
      const onClose = vi.fn();
      render(
        <Modal isOpen={true} onClose={onClose}>
          <Modal.Header>Header Text</Modal.Header>
          <Modal.Body>Body Text</Modal.Body>
          <Modal.Footer>Footer Text</Modal.Footer>
        </Modal>
      );

      expect(screen.getByText('Header Text')).toBeInTheDocument();
      expect(screen.getByText('Body Text')).toBeInTheDocument();
      expect(screen.getByText('Footer Text')).toBeInTheDocument();
    });

    it('renders close button by default', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(screen.getByRole('button', { name: 'Close modal' })).toBeInTheDocument();
    });

    it('hides close button when showCloseButton is false', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} showCloseButton={false}><div>Content</div></Modal>);
      expect(screen.queryByRole('button', { name: 'Close modal' })).not.toBeInTheDocument();
    });
  });

  describe('sizes', () => {
    it('applies small size class', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} size="sm"><div>Content</div></Modal>);
      expect(document.querySelector('.max-w-sm')).toBeInTheDocument();
    });

    it('applies medium size class by default', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(document.querySelector('.max-w-md')).toBeInTheDocument();
    });

    it('applies large size class', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} size="lg"><div>Content</div></Modal>);
      expect(document.querySelector('.max-w-lg')).toBeInTheDocument();
    });

    it('applies xl size class', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} size="xl"><div>Content</div></Modal>);
      expect(document.querySelector('.max-w-xl')).toBeInTheDocument();
    });
  });

  describe('close interactions', () => {
    it('calls onClose when close button is clicked', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);

      await user.click(screen.getByRole('button', { name: 'Close modal' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when Escape is pressed', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);

      await user.keyboard('{Escape}');
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose on Escape when closeOnEscape is false', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} closeOnEscape={false}><div>Content</div></Modal>);

      await user.keyboard('{Escape}');
      expect(onClose).not.toHaveBeenCalled();
    });

    it('does not call onClose when modal content is clicked', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);

      await user.click(screen.getByText('Content'));
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('body scroll lock', () => {
    it('locks body scroll when open', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(document.body.style.overflow).toBe('hidden');
    });
  });

  describe('accessibility', () => {
    it('has dialog role', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('has aria-modal attribute', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    });

    it('applies aria-labelledby when provided', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} ariaLabelledBy="modal-title"><div>Content</div></Modal>);
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'modal-title');
    });

    it('applies aria-describedby when provided', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} ariaDescribedBy="modal-desc"><div>Content</div></Modal>);
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-describedby', 'modal-desc');
    });
  });

  describe('positioning', () => {
    it('is centered by default', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose}><div>Content</div></Modal>);
      expect(document.querySelector('.items-center')).toBeInTheDocument();
    });

    it('is positioned at top when centered is false', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} centered={false}><div>Content</div></Modal>);
      expect(document.querySelector('.items-start')).toBeInTheDocument();
    });
  });

  describe('custom styling', () => {
    it('applies custom className to modal', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} className="custom-modal"><div>Content</div></Modal>);
      expect(document.querySelector('.custom-modal')).toBeInTheDocument();
    });

    it('applies custom overlayClassName', () => {
      const onClose = vi.fn();
      render(<Modal isOpen={true} onClose={onClose} overlayClassName="custom-overlay"><div>Content</div></Modal>);
      expect(document.querySelector('.custom-overlay')).toBeInTheDocument();
    });
  });

  describe('subcomponents', () => {
    it('ModalHeader renders children', () => {
      render(<Modal.Header>Test Header</Modal.Header>);
      expect(screen.getByText('Test Header')).toBeInTheDocument();
    });

    it('ModalHeader applies custom className', () => {
      render(<Modal.Header className="custom-header">Header</Modal.Header>);
      expect(screen.getByText('Header').closest('div')).toHaveClass('custom-header');
    });

    it('ModalBody renders children', () => {
      render(<Modal.Body>Test Body</Modal.Body>);
      expect(screen.getByText('Test Body')).toBeInTheDocument();
    });

    it('ModalBody applies custom className', () => {
      render(<Modal.Body className="custom-body">Body</Modal.Body>);
      expect(screen.getByText('Body').closest('div')).toHaveClass('custom-body');
    });

    it('ModalFooter renders children', () => {
      render(<Modal.Footer>Test Footer</Modal.Footer>);
      expect(screen.getByText('Test Footer')).toBeInTheDocument();
    });

    it('ModalFooter applies custom className', () => {
      render(<Modal.Footer className="custom-footer">Footer</Modal.Footer>);
      expect(screen.getByText('Footer').closest('div')).toHaveClass('custom-footer');
    });
  });
});
