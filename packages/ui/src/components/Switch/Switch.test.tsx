import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  describe('rendering', () => {
    it('renders without label', () => {
      render(<Switch />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Switch label="Enable notifications" />);
      expect(screen.getByText('Enable notifications')).toBeInTheDocument();
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('renders with description', () => {
      render(<Switch label="Notifications" description="Receive push notifications" />);
      expect(screen.getByText('Receive push notifications')).toBeInTheDocument();
    });
  });

  describe('sizes', () => {
    it('renders small size', () => {
      render(<Switch size="sm" label="Small" />);
      expect(screen.getByText('Small')).toHaveClass('text-sm');
    });

    it('renders medium size', () => {
      render(<Switch size="md" label="Medium" />);
      expect(screen.getByText('Medium')).toHaveClass('text-base');
    });

    it('renders large size', () => {
      render(<Switch size="lg" label="Large" />);
      expect(screen.getByText('Large')).toHaveClass('text-lg');
    });
  });

  describe('states', () => {
    it('is unchecked by default', () => {
      render(<Switch label="Toggle" />);
      expect(screen.getByRole('switch')).not.toBeChecked();
    });

    it('can be checked by default', () => {
      render(<Switch label="Toggle" defaultChecked />);
      expect(screen.getByRole('switch')).toBeChecked();
    });

    it('handles disabled state', () => {
      render(<Switch label="Toggle" disabled />);
      expect(screen.getByRole('switch')).toBeDisabled();
    });

    it('handles disabled checked state', () => {
      render(<Switch label="Toggle" disabled defaultChecked />);
      expect(screen.getByRole('switch')).toBeDisabled();
      expect(screen.getByRole('switch')).toBeChecked();
    });
  });

  describe('label position', () => {
    it('renders label on right by default', () => {
      render(<Switch label="Right label" />);
      const label = screen.getByText('Right label').closest('label');
      expect(label).not.toHaveClass('flex-row-reverse');
    });

    it('renders label on left when specified', () => {
      render(<Switch label="Left label" labelPosition="left" />);
      const label = screen.getByText('Left label').closest('label');
      expect(label).toHaveClass('flex-row-reverse');
    });
  });

  describe('interactions', () => {
    it('toggles when clicked', async () => {
      const user = userEvent.setup();
      render(<Switch label="Toggle me" />);

      const switchElement = screen.getByRole('switch');
      expect(switchElement).not.toBeChecked();

      await user.click(switchElement);
      expect(switchElement).toBeChecked();

      await user.click(switchElement);
      expect(switchElement).not.toBeChecked();
    });

    it('calls onChange when toggled', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch label="Toggle" onChange={handleChange} />);

      await user.click(screen.getByRole('switch'));
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('does not toggle when disabled', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Switch label="Disabled" disabled onChange={handleChange} />);

      await user.click(screen.getByRole('switch'));
      expect(handleChange).not.toHaveBeenCalled();
    });

    it('toggles when clicking label', async () => {
      const user = userEvent.setup();
      render(<Switch label="Click me" />);

      await user.click(screen.getByText('Click me'));
      expect(screen.getByRole('switch')).toBeChecked();
    });
  });

  describe('controlled mode', () => {
    it('respects controlled checked value', () => {
      render(<Switch label="Controlled" checked={true} onChange={() => {}} />);
      expect(screen.getByRole('switch')).toBeChecked();
    });

    it('does not change when controlled and clicked without handler update', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { rerender } = render(<Switch label="Controlled" checked={false} onChange={handleChange} />);

      await user.click(screen.getByRole('switch'));
      expect(handleChange).toHaveBeenCalled();

      // Without rerender with new value, it stays unchecked
      rerender(<Switch label="Controlled" checked={false} onChange={handleChange} />);
      expect(screen.getByRole('switch')).not.toBeChecked();
    });
  });

  describe('accessibility', () => {
    it('has switch role', () => {
      render(<Switch label="Accessible" />);
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });

    it('associates label with switch', () => {
      render(<Switch label="Labeled" />);
      const switchElement = screen.getByRole('switch');
      const label = screen.getByText('Labeled');
      expect(label.closest('label')).toHaveAttribute('for', switchElement.id);
    });

    it('forwards ref correctly', () => {
      const ref = vi.fn();
      render(<Switch label="With Ref" ref={ref} />);
      expect(ref).toHaveBeenCalled();
    });

    it('applies custom id', () => {
      render(<Switch label="Custom ID" id="my-switch" />);
      expect(screen.getByRole('switch')).toHaveAttribute('id', 'my-switch');
    });

    it('applies custom className', () => {
      render(<Switch label="Custom" className="custom-class" />);
      expect(screen.getByText('Custom').closest('label')).toHaveClass('custom-class');
    });
  });
});
