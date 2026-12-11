'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        {
          'border-transparent bg-accent-primary text-accent-foreground hover:bg-accent-primary/80': variant === 'default',
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80': variant === 'secondary',
          'border-transparent bg-danger text-white hover:bg-danger/80': variant === 'destructive',
          'text-foreground border-border': variant === 'outline',
          'border-transparent bg-success text-white hover:bg-success/80': variant === 'success',
          'border-transparent bg-warning text-white hover:bg-warning/80': variant === 'warning',
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };