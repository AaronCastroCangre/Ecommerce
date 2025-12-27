import * as React from 'react';
import { cn } from '../../utils/cn';

export type CardVariant = 'elevated' | 'outlined' | 'filled';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual style variant */
  variant?: CardVariant;
  /** Padding size */
  padding?: CardPadding;
  /** Card content */
  children: React.ReactNode;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface CardImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Position of the image */
  position?: 'top' | 'bottom';
}

const variantStyles: Record<CardVariant, string> = {
  elevated: cn(
    'bg-white',
    'shadow-lg shadow-neutral-200/50',
    'hover:shadow-xl hover:shadow-neutral-200/60',
    'transition-shadow duration-200'
  ),
  outlined: cn(
    'bg-white',
    'border-2 border-neutral-200',
    'hover:border-neutral-300',
    'transition-colors duration-200'
  ),
  filled: cn(
    'bg-neutral-50',
    'hover:bg-neutral-100',
    'transition-colors duration-200'
  ),
};

const paddingStyles: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

const CardRoot = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'elevated', padding = 'none', className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-xl overflow-hidden',
          variantStyles[variant],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardRoot.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'px-4 py-3',
          'border-b border-neutral-100',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = 'Card.Header';

const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('px-4 py-4', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardBody.displayName = 'Card.Body';

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'px-4 py-3',
          'border-t border-neutral-100',
          'bg-neutral-50/50',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = 'Card.Footer';

const CardImage = React.forwardRef<HTMLImageElement, CardImageProps>(
  ({ position = 'top', className, alt = '', ...props }, ref) => {
    return (
      <img
        ref={ref}
        alt={alt}
        className={cn(
          'w-full h-auto object-cover',
          position === 'top' ? 'rounded-t-xl' : 'rounded-b-xl',
          className
        )}
        {...props}
      />
    );
  }
);

CardImage.displayName = 'Card.Image';

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
  Image: CardImage,
});
