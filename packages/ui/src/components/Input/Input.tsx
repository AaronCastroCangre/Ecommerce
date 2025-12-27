import * as React from 'react';
import { cn } from '../../utils/cn';

export type InputVariant = 'outline' | 'filled' | 'flushed';
export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visual style variant */
  variant?: InputVariant;
  /** Size of the input */
  size?: InputSize;
  /** Label text */
  label?: string;
  /** Helper text displayed below the input */
  helperText?: string;
  /** Error message (also sets error state) */
  error?: string;
  /** Icon or element on the left side */
  leftIcon?: React.ReactNode;
  /** Icon or element on the right side */
  rightIcon?: React.ReactNode;
  /** Makes the input take full width */
  fullWidth?: boolean;
}

const variantStyles: Record<InputVariant, string> = {
  outline: cn(
    'border-2 border-neutral-300 bg-white',
    'hover:border-neutral-400',
    'focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
  ),
  filled: cn(
    'border-2 border-transparent bg-neutral-100',
    'hover:bg-neutral-200',
    'focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
  ),
  flushed: cn(
    'border-0 border-b-2 border-neutral-300 rounded-none bg-transparent px-0',
    'hover:border-neutral-400',
    'focus:border-brand-500'
  ),
};

const errorVariantStyles: Record<InputVariant, string> = {
  outline: cn(
    'border-negative-500',
    'hover:border-negative-600',
    'focus:border-negative-500 focus:ring-2 focus:ring-negative-500/20'
  ),
  filled: cn(
    'border-negative-500 bg-negative-50',
    'hover:bg-negative-100',
    'focus:bg-white focus:border-negative-500 focus:ring-2 focus:ring-negative-500/20'
  ),
  flushed: cn(
    'border-negative-500',
    'hover:border-negative-600',
    'focus:border-negative-500'
  ),
};

const sizeStyles: Record<InputSize, string> = {
  sm: 'h-8 text-sm px-3',
  md: 'h-10 text-base px-4',
  lg: 'h-12 text-lg px-5',
};

const labelSizeStyles: Record<InputSize, string> = {
  sm: 'text-xs mb-1',
  md: 'text-sm mb-1.5',
  lg: 'text-base mb-2',
};

const iconSizeStyles: Record<InputSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'outline',
      size = 'md',
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      required,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();
    const hasError = Boolean(error);

    return (
      <div className={cn('flex flex-col', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'font-medium text-neutral-700',
              labelSizeStyles[size],
              disabled && 'text-neutral-400'
            )}
          >
            {label}
            {required && <span className="text-negative-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div
              className={cn(
                'absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500',
                iconSizeStyles[size],
                hasError && 'text-negative-500',
                disabled && 'text-neutral-300'
              )}
            >
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            className={cn(
              'w-full rounded-lg outline-none transition-all duration-200',
              'placeholder:text-neutral-400',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-50',
              variantStyles[variant],
              hasError && errorVariantStyles[variant],
              sizeStyles[size],
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              variant === 'flushed' && leftIcon && 'pl-7',
              variant === 'flushed' && rightIcon && 'pr-7',
              className
            )}
            {...props}
          />

          {rightIcon && (
            <div
              className={cn(
                'absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500',
                iconSizeStyles[size],
                hasError && 'text-negative-500',
                disabled && 'text-neutral-300'
              )}
            >
              {rightIcon}
            </div>
          )}
        </div>

        {(helperText || error) && (
          <p
            className={cn(
              'mt-1.5 text-sm',
              hasError ? 'text-negative-500' : 'text-neutral-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
