import * as React from 'react';
import { cn } from '../../utils/cn';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'body-sm' | 'caption' | 'overline';
export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type TextColor = 'default' | 'muted' | 'brand' | 'positive' | 'negative' | 'warning';
export type TextAlign = 'left' | 'center' | 'right';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  /** Text variant/size */
  variant?: TextVariant;
  /** Font weight */
  weight?: TextWeight;
  /** Text color */
  color?: TextColor;
  /** Text alignment */
  align?: TextAlign;
  /** Truncate text with ellipsis */
  truncate?: boolean;
  /** HTML element to render as */
  as?: keyof JSX.IntrinsicElements;
  /** Children content */
  children: React.ReactNode;
}

const variantStyles: Record<TextVariant, string> = {
  h1: 'text-4xl leading-tight',
  h2: 'text-3xl leading-tight',
  h3: 'text-2xl leading-snug',
  h4: 'text-xl leading-snug',
  h5: 'text-lg leading-normal',
  h6: 'text-base leading-normal',
  body: 'text-base leading-relaxed',
  'body-sm': 'text-sm leading-relaxed',
  caption: 'text-xs leading-normal',
  overline: 'text-xs leading-normal uppercase tracking-wider',
};

const variantElements: Record<TextVariant, keyof JSX.IntrinsicElements> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  overline: 'span',
};

const weightStyles: Record<TextWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const colorStyles: Record<TextColor, string> = {
  default: 'text-neutral-900',
  muted: 'text-neutral-500',
  brand: 'text-brand-500',
  positive: 'text-positive-600',
  negative: 'text-negative-600',
  warning: 'text-warning-600',
};

const alignStyles: Record<TextAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      variant = 'body',
      weight,
      color = 'default',
      align,
      truncate = false,
      as,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as || variantElements[variant];
    const isHeading = variant.startsWith('h');
    const defaultWeight = isHeading ? 'bold' : 'normal';

    return React.createElement(
      Component,
      {
        ref,
        className: cn(
          variantStyles[variant],
          weightStyles[weight || defaultWeight],
          colorStyles[color],
          align && alignStyles[align],
          truncate && 'truncate',
          className
        ),
        ...props,
      },
      children
    );
  }
);

Text.displayName = 'Text';
