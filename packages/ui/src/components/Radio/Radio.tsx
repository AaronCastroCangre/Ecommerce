import * as React from 'react';
import { cn } from '../../utils/cn';

export type RadioSize = 'sm' | 'md' | 'lg';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Radio options */
  options: RadioOption[];
  /** Selected value */
  value?: string;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Group name */
  name: string;
  /** Label for the group */
  label?: string;
  /** Size of radio buttons */
  size?: RadioSize;
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
  /** Error message */
  error?: string;
  /** Disabled state for all options */
  disabled?: boolean;
  /** Custom className */
  className?: string;
}

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Size of radio */
  size?: RadioSize;
}

const sizeStyles: Record<RadioSize, { radio: string; label: string; description: string }> = {
  sm: {
    radio: 'w-4 h-4',
    label: 'text-sm',
    description: 'text-xs',
  },
  md: {
    radio: 'w-5 h-5',
    label: 'text-base',
    description: 'text-sm',
  },
  lg: {
    radio: 'w-6 h-6',
    label: 'text-lg',
    description: 'text-base',
  },
};

const dotSizeStyles: Record<RadioSize, string> = {
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
};

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, description, size = 'md', disabled, className, ...props }, ref) => {
    const id = props.id || React.useId();

    return (
      <label
        htmlFor={id}
        className={cn(
          'inline-flex items-start gap-3 cursor-pointer',
          disabled && 'cursor-not-allowed opacity-50',
          className
        )}
      >
        <div className="relative flex items-center justify-center pt-0.5">
          <input
            ref={ref}
            type="radio"
            id={id}
            disabled={disabled}
            className="sr-only peer"
            {...props}
          />
          {/* Outer circle */}
          <div
            className={cn(
              'rounded-full border-2 border-neutral-300 bg-white',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/20 peer-focus-visible:border-brand-500',
              'peer-checked:border-brand-500',
              'peer-disabled:bg-neutral-100',
              'transition-all duration-150',
              'flex items-center justify-center',
              sizeStyles[size].radio
            )}
          />
          {/* Inner dot - sibling of input for peer to work */}
          <div
            className={cn(
              'absolute rounded-full bg-brand-500',
              'scale-0 peer-checked:scale-100',
              'transition-transform duration-150',
              dotSizeStyles[size]
            )}
          />
        </div>
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <span className={cn('font-medium text-neutral-900', sizeStyles[size].label)}>
                {label}
              </span>
            )}
            {description && (
              <span className={cn('text-neutral-500', sizeStyles[size].description)}>
                {description}
              </span>
            )}
          </div>
        )}
      </label>
    );
  }
);

Radio.displayName = 'Radio';

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      options,
      value,
      onChange,
      name,
      label,
      size = 'md',
      direction = 'vertical',
      error,
      disabled,
      className,
    },
    ref
  ) => {
    return (
      <div ref={ref} className={cn('flex flex-col gap-2', className)}>
        {label && (
          <span className="font-medium text-neutral-700 text-sm">{label}</span>
        )}
        <div
          className={cn(
            'flex gap-4',
            direction === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
          )}
          role="radiogroup"
        >
          {options.map((option) => (
            <Radio
              key={option.value}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange?.(option.value)}
              label={option.label}
              description={option.description}
              size={size}
              disabled={disabled || option.disabled}
            />
          ))}
        </div>
        {error && <span className="text-sm text-negative-500">{error}</span>}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
