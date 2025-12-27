import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  describe('rendering', () => {
    it('renders input element', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Input label="Email" />);
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByRole('textbox')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(<Input helperText="Enter your email address" />);
      expect(screen.getByText('Enter your email address')).toBeInTheDocument();
    });
  });

  describe('variants', () => {
    it('renders outline variant by default', () => {
      render(<Input />);
      expect(screen.getByRole('textbox')).toHaveClass('border-neutral-300');
    });

    it('renders filled variant', () => {
      render(<Input variant="filled" />);
      expect(screen.getByRole('textbox')).toHaveClass('bg-neutral-100');
    });

    it('renders flushed variant', () => {
      render(<Input variant="flushed" />);
      expect(screen.getByRole('textbox')).toHaveClass('border-b-2');
    });
  });

  describe('sizes', () => {
    it('renders small size', () => {
      render(<Input size="sm" />);
      expect(screen.getByRole('textbox')).toHaveClass('h-8');
    });

    it('renders medium size', () => {
      render(<Input size="md" />);
      expect(screen.getByRole('textbox')).toHaveClass('h-10');
    });

    it('renders large size', () => {
      render(<Input size="lg" />);
      expect(screen.getByRole('textbox')).toHaveClass('h-12');
    });
  });

  describe('error state', () => {
    it('displays error message', () => {
      render(<Input error="This field is required" />);
      expect(screen.getByText('This field is required')).toBeInTheDocument();
    });

    it('applies error styles', () => {
      render(<Input error="Error" />);
      expect(screen.getByRole('textbox')).toHaveClass('border-negative-500');
    });

    it('shows error instead of helper text when both provided', () => {
      render(<Input helperText="Helper" error="Error message" />);
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(screen.queryByText('Helper')).not.toBeInTheDocument();
    });
  });

  describe('icons', () => {
    it('renders left icon', () => {
      render(<Input leftIcon={<span data-testid="left-icon">@</span>} />);
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    });

    it('renders right icon', () => {
      render(<Input rightIcon={<span data-testid="right-icon">X</span>} />);
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });

    it('applies padding for left icon', () => {
      render(<Input leftIcon={<span>@</span>} />);
      expect(screen.getByRole('textbox')).toHaveClass('pl-10');
    });

    it('applies padding for right icon', () => {
      render(<Input rightIcon={<span>X</span>} />);
      expect(screen.getByRole('textbox')).toHaveClass('pr-10');
    });
  });

  describe('states', () => {
    it('handles disabled state', () => {
      render(<Input disabled />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('handles required state', () => {
      render(<Input label="Email" required />);
      expect(screen.getByRole('textbox')).toBeRequired();
      expect(screen.getByText('*')).toBeInTheDocument();
    });
  });

  describe('fullWidth', () => {
    it('applies full width class', () => {
      render(<Input fullWidth />);
      expect(screen.getByRole('textbox').closest('.flex-col')).toHaveClass('w-full');
    });
  });

  describe('interactions', () => {
    it('accepts user input', async () => {
      const user = userEvent.setup();
      render(<Input placeholder="Type here" />);

      const input = screen.getByPlaceholderText('Type here');
      await user.type(input, 'Hello World');
      expect(input).toHaveValue('Hello World');
    });

    it('calls onChange when typing', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Input onChange={handleChange} />);

      await user.type(screen.getByRole('textbox'), 'Test');
      expect(handleChange).toHaveBeenCalled();
    });

    it('calls onFocus when focused', async () => {
      const user = userEvent.setup();
      const handleFocus = vi.fn();
      render(<Input onFocus={handleFocus} />);

      await user.click(screen.getByRole('textbox'));
      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it('calls onBlur when blurred', async () => {
      const user = userEvent.setup();
      const handleBlur = vi.fn();
      render(<Input onBlur={handleBlur} />);

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.tab();
      expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it('does not accept input when disabled', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Input disabled onChange={handleChange} />);

      await user.type(screen.getByRole('textbox'), 'Test');
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('controlled mode', () => {
    it('respects controlled value', () => {
      render(<Input value="Controlled" onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('Controlled');
    });

    it('updates when value prop changes', () => {
      const { rerender } = render(<Input value="Initial" onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('Initial');

      rerender(<Input value="Updated" onChange={() => {}} />);
      expect(screen.getByRole('textbox')).toHaveValue('Updated');
    });
  });

  describe('accessibility', () => {
    it('associates label with input', () => {
      render(<Input label="Username" />);
      const input = screen.getByRole('textbox');
      const label = screen.getByText('Username');
      expect(label).toHaveAttribute('for', input.id);
    });

    it('applies custom id', () => {
      render(<Input id="my-input" label="Custom" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('id', 'my-input');
    });

    it('forwards ref correctly', () => {
      const ref = vi.fn();
      render(<Input ref={ref} />);
      expect(ref).toHaveBeenCalled();
    });

    it('applies custom className to input', () => {
      render(<Input className="custom-class" />);
      expect(screen.getByRole('textbox')).toHaveClass('custom-class');
    });

    it('supports different input types', () => {
      render(<Input type="email" placeholder="email" />);
      expect(screen.getByPlaceholderText('email')).toHaveAttribute('type', 'email');
    });
  });
});
