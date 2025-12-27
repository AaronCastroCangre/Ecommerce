import * as React from 'react';
import { cn } from '../../utils/cn';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text */
  label?: string;
  /** Description text */
  description?: string;
  /** Size of switch */
  size?: SwitchSize;
  /** Label position */
  labelPosition?: 'left' | 'right';
}

const sizeStyles: Record<SwitchSize, { track: string; thumb: string; label: string; description: string }> = {
  sm: {
    track: 'w-8 h-5',
    thumb: 'w-3.5 h-3.5 left-[3px] peer-checked:left-[15px]',
    label: 'text-sm',
    description: 'text-xs',
  },
  md: {
    track: 'w-11 h-6',
    thumb: 'w-4 h-4 left-1 peer-checked:left-6',
    label: 'text-base',
    description: 'text-sm',
  },
  lg: {
    track: 'w-14 h-8',
    thumb: 'w-6 h-6 left-1 peer-checked:left-7',
    label: 'text-lg',
    description: 'text-base',
  },
};

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      description,
      size = 'md',
      labelPosition = 'right',
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const id = props.id || React.useId();

    const switchElement = (
      <div className="relative inline-flex items-center flex-shrink-0">
        <input
          ref={ref}
          type="checkbox"
          id={id}
          disabled={disabled}
          role="switch"
          className="sr-only peer"
          {...props}
        />
        {/* Track */}
        <div
          className={cn(
            'rounded-full bg-neutral-300',
            'peer-checked:bg-brand-500',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/20 peer-focus-visible:ring-offset-2',
            'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed',
            'transition-colors duration-200',
            sizeStyles[size].track
          )}
        />
        {/* Thumb */}
        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2',
            'rounded-full bg-white shadow-md',
            'transition-all duration-200',
            sizeStyles[size].thumb
          )}
        />
      </div>
    );

    if (!label && !description) {
      return switchElement;
    }

    return (
      <label
        htmlFor={id}
        className={cn(
          'inline-flex items-start gap-3 cursor-pointer',
          disabled && 'cursor-not-allowed opacity-50',
          labelPosition === 'left' && 'flex-row-reverse',
          className
        )}
      >
        {switchElement}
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
      </label>
    );
  }
);

Switch.displayName = 'Switch';
