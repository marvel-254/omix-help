'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-input)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-accent-primary text-accent-foreground hover:bg-accent-primary/90 h-10 px-4 py-2': variant === 'default',
            'bg-danger text-white hover:bg-danger/90 h-10 px-4 py-2': variant === 'destructive',
            'border border-border bg-background hover:bg-secondary h-10 px-4 py-2': variant === 'outline',
            'bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2': variant === 'secondary',
            'hover:bg-secondary h-10 px-4 py-2': variant === 'ghost',
            'text-accent-primary underline-offset-4 hover:underline h-10 px-4 py-2': variant === 'link',
            'h-9 rounded-[var(--radius-input)] px-3 text-xs': size === 'sm',
            'h-11 rounded-[var(--radius-input)] px-8 text-base': size === 'lg',
            'h-10 w-10': size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };