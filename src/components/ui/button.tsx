'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'ink' | 'accent';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          'btn-base whitespace-nowrap focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
          {
            'btn-primary-hand': variant === 'primary',
            'btn-secondary-hand': variant === 'secondary',
            'btn-ghost-hand': variant === 'ghost',
            'btn-ink-hand': variant === 'ink',
            'btn-accent-hand': variant === 'accent',
            'px-5 py-2.5 text-base': size === 'default',
            'min-h-[40px] px-3.5 py-1.5 text-sm': size === 'sm',
            'px-7 py-3.5 text-lg': size === 'lg',
            'h-11 w-11 p-0': size === 'icon',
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
