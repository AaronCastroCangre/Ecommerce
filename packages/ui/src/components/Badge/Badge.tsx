import * as React from 'react';
import { cn } from '../../utils/cn';

export type BadgeVariant = 'solid' | 'subtle' | 'outline';
export type BadgeColor = 'brand' | 'positive' | 'negative' | 'warning' | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Visual style variant */
  variant?: BadgeVariant;
  /** Color scheme */
  color?: BadgeColor;
  /** Size of the badge */
  size?: BadgeSize;
  /** Show a dot indicator */
  dot?: boolean;
  /** Make the badge removable with a close button */
  removable?: boolean;
  /** Callback when remove button is clicked */
  onRemove?: () => void;
  /** Badge content */
  children: React.ReactNode;
}

const colorStyles: Record<BadgeColor, Record<BadgeVariant, string>> = {
  brand: {
    solid: 'bg-brand-500 text-white',
    subtle: 'bg-brand-100 text-brand-700',
    outline: 'border border-brand-500 text-brand-500 bg-transparent',
  },
  positive: {
    solid: 'bg-positive-500 text-white',
    subtle: 'bg-positive-100 text-positive-700',
    outline: 'border border-positive-500 text-positive-500 bg-transparent',
  },
  negative: {
    solid: 'bg-negative-500 text-white',
    subtle: 'bg-negative-100 text-negative-700',
    outline: 'border border-negative-500 text-negative-500 bg-transparent',
  },
  warning: {
    solid: 'bg-warning-500 text-white',
    subtle: 'bg-warning-100 text-warning-700',
    outline: 'border border-warning-500 text-warning-500 bg-transparent',
  },
  neutral: {
    solid: 'bg-neutral-600 text-white',
    subtle: 'bg-neutral-100 text-neutral-700',
    outline: 'border border-neutral-400 text-neutral-600 bg-transparent',
  },
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5 gap-1',
  md: 'text-sm px-2.5 py-0.5 gap-1.5',
  lg: 'text-base px-3 py-1 gap-2',
};

const dotSizeStyles: Record<BadgeSize, string> = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
};

const dotColorStyles: Record<BadgeColor, string> = {
  brand: 'bg-brand-500',
  positive: 'bg-positive-500',
  negative: 'bg-negative-500',
  warning: 'bg-warning-500',
  neutral: 'bg-neutral-500',
};

const CloseIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width="1em"
    height="1em"
  >
    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
  </svg>
);

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'subtle',
      color = 'brand',
      size = 'md',
      dot = false,
      removable = false,
      onRemove,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
          'transition-colors duration-150',
          colorStyles[color][variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'rounded-full flex-shrink-0',
              dotSizeStyles[size],
              variant === 'solid' ? 'bg-current opacity-70' : dotColorStyles[color]
            )}
          />
        )}
        <span>{children}</span>
        {removable && (
          <button
            type="button"
            onClick={onRemove}
            className={cn(
              'flex-shrink-0 rounded-full p-0.5 -mr-1',
              'hover:bg-black/10 focus:outline-none focus:ring-1 focus:ring-current',
              'transition-colors duration-150'
            )}
            aria-label="Remove"
          >
            <CloseIcon />
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
