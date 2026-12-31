'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'red' | 'blue' | 'green' | 'yellow' | 'outline';
}

function Badge({ className, variant = 'outline', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'badge-hand',
        {
          'tag-red': variant === 'red',
          'tag-blue': variant === 'blue',
          'tag-green': variant === 'green',
          'tag-yellow': variant === 'yellow',
          'border-border bg-transparent text-foreground': variant === 'outline',
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
