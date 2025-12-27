import * as React from 'react';
import { cn } from '../../utils/cn';

export type QuantitySelectorSize = 'sm' | 'md' | 'lg';

export interface QuantitySelectorProps {
  /** Current value */
  value: number;
  /** Callback when value changes */
  onChange: (value: number) => void;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Size of the selector */
  size?: QuantitySelectorSize;
  /** Disabled state */
  disabled?: boolean;
  /** Custom className */
  className?: string;
}

const sizeStyles: Record<QuantitySelectorSize, { container: string; button: string; input: string }> = {
  sm: {
    container: 'h-8',
    button: 'w-8 text-sm',
    input: 'w-10 text-sm',
  },
  md: {
    container: 'h-10',
    button: 'w-10 text-base',
    input: 'w-12 text-base',
  },
  lg: {
    container: 'h-12',
    button: 'w-12 text-lg',
    input: 'w-14 text-lg',
  },
};

const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z" clipRule="evenodd" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
  </svg>
);

export const QuantitySelector = React.forwardRef<HTMLDivElement, QuantitySelectorProps>(
  (
    {
      value,
      onChange,
      min = 0,
      max = 99,
      step = 1,
      size = 'md',
      disabled = false,
      className,
    },
    ref
  ) => {
    const handleDecrement = () => {
      const newValue = Math.max(min, value - step);
      onChange(newValue);
    };

    const handleIncrement = () => {
      const newValue = Math.min(max, value + step);
      onChange(newValue);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = parseInt(e.target.value, 10);
      if (!isNaN(newValue)) {
        onChange(Math.min(max, Math.max(min, newValue)));
      }
    };

    const isMinDisabled = disabled || value <= min;
    const isMaxDisabled = disabled || value >= max;

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-lg border-2 border-neutral-200 bg-white overflow-hidden',
          disabled && 'opacity-50',
          sizeStyles[size].container,
          className
        )}
      >
        <button
          type="button"
          onClick={handleDecrement}
          disabled={isMinDisabled}
          className={cn(
            'flex items-center justify-center h-full',
            'text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent',
            'transition-colors duration-150',
            sizeStyles[size].button
          )}
          aria-label="Decrease quantity"
        >
          <MinusIcon />
        </button>

        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={handleInputChange}
          disabled={disabled}
          className={cn(
            'h-full text-center font-medium text-neutral-900',
            'border-x-2 border-neutral-200 bg-transparent',
            'focus:outline-none',
            'disabled:cursor-not-allowed',
            sizeStyles[size].input
          )}
          aria-label="Quantity"
        />

        <button
          type="button"
          onClick={handleIncrement}
          disabled={isMaxDisabled}
          className={cn(
            'flex items-center justify-center h-full',
            'text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent',
            'transition-colors duration-150',
            sizeStyles[size].button
          )}
          aria-label="Increase quantity"
        >
          <PlusIcon />
        </button>
      </div>
    );
  }
);

QuantitySelector.displayName = 'QuantitySelector';
