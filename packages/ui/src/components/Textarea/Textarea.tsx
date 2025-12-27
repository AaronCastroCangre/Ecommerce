import * as React from 'react';
import { cn } from '../../utils/cn';

export type TextareaVariant = 'outline' | 'filled';
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visual style variant */
  variant?: TextareaVariant;
  /** Label text */
  label?: string;
  /** Helper text displayed below */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Resize behavior */
  resize?: TextareaResize;
  /** Full width */
  fullWidth?: boolean;
  /** Show character count */
  showCount?: boolean;
}

const variantStyles: Record<TextareaVariant, string> = {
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
};

const errorStyles: Record<TextareaVariant, string> = {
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
};

const resizeStyles: Record<TextareaResize, string> = {
  none: 'resize-none',
  vertical: 'resize-y',
  horizontal: 'resize-x',
  both: 'resize',
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      variant = 'outline',
      label,
      helperText,
      error,
      resize = 'vertical',
      fullWidth = false,
      showCount = false,
      disabled,
      required,
      maxLength,
      value,
      defaultValue,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const [charCount, setCharCount] = React.useState(
      String(value || defaultValue || '').length
    );
    const textareaId = id || React.useId();
    const hasError = Boolean(error);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      props.onChange?.(e);
    };

    return (
      <div className={cn('flex flex-col', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              'font-medium text-neutral-700 text-sm mb-1.5',
              disabled && 'text-neutral-400'
            )}
          >
            {label}
            {required && <span className="text-negative-500 ml-1">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          className={cn(
            'min-h-[100px] px-4 py-3 rounded-lg outline-none transition-all duration-200',
            'placeholder:text-neutral-400',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-neutral-50',
            variantStyles[variant],
            hasError && errorStyles[variant],
            resizeStyles[resize],
            className
          )}
          {...props}
        />

        <div className="flex justify-between mt-1.5">
          {(helperText || error) && (
            <p
              className={cn(
                'text-sm',
                hasError ? 'text-negative-500' : 'text-neutral-500'
              )}
            >
              {error || helperText}
            </p>
          )}
          {showCount && (
            <p className="text-sm text-neutral-400 ml-auto">
              {charCount}
              {maxLength && `/${maxLength}`}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
