import * as React from 'react';
import { cn } from '../../utils/cn';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Size of checkbox */
  size?: CheckboxSize;
  /** Indeterminate state */
  indeterminate?: boolean;
  /** Error state */
  error?: boolean;
}

const sizeStyles: Record<CheckboxSize, { checkbox: string; label: string; description: string }> = {
  sm: {
    checkbox: 'w-4 h-4',
    label: 'text-sm',
    description: 'text-xs',
  },
  md: {
    checkbox: 'w-5 h-5',
    label: 'text-base',
    description: 'text-sm',
  },
  lg: {
    checkbox: 'w-6 h-6',
    label: 'text-lg',
    description: 'text-base',
  },
};

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

const MinusIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
      clipRule="evenodd"
    />
  </svg>
);

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      size = 'md',
      indeterminate = false,
      error = false,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const innerRef = React.useRef<HTMLInputElement>(null);
    const id = props.id || React.useId();

    React.useImperativeHandle(ref, () => innerRef.current!, []);

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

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
            ref={innerRef}
            type="checkbox"
            id={id}
            disabled={disabled}
            className="sr-only peer"
            {...props}
          />
          <div
            className={cn(
              'rounded border-2 bg-white flex items-center justify-center',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/20',
              'peer-checked:bg-brand-500 peer-checked:border-brand-500',
              'peer-indeterminate:bg-brand-500 peer-indeterminate:border-brand-500',
              'peer-disabled:bg-neutral-100',
              'transition-all duration-150',
              error ? 'border-negative-500' : 'border-neutral-300',
              !error && 'peer-focus-visible:border-brand-500',
              sizeStyles[size].checkbox
            )}
          >
            {indeterminate ? (
              <MinusIcon className="w-3/4 h-3/4 text-white scale-0 peer-indeterminate:scale-100 transition-transform" />
            ) : (
              <CheckIcon className="w-3/4 h-3/4 text-white scale-0 peer-checked:scale-100 transition-transform" />
            )}
          </div>
          {/* Icons for checked/indeterminate states */}
          <CheckIcon
            className={cn(
              'absolute w-3/4 h-3/4 text-white transition-transform duration-150',
              'scale-0',
              !indeterminate && 'peer-checked:scale-100'
            )}
          />
          {indeterminate && (
            <MinusIcon className="absolute w-3/4 h-3/4 text-white" />
          )}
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

Checkbox.displayName = 'Checkbox';
