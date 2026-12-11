'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'secondary' | 'outline' | 'default' | 'destructive' | 'success' | 'warning' | 'red' | 'blue' | 'green' | 'yellow';
}

function Badge({ className, variant = 'secondary', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.05em] transition-colors',
        {
          'border-border bg-canvas-warm text-text-muted': variant === 'secondary',
          'border-border-strong bg-transparent text-foreground': variant === 'outline' || variant === 'default',
          'border-transparent bg-[#FDEBEC] text-[#9F2F2D]': variant === 'destructive' || variant === 'red',
          'border-transparent bg-[#E1F3FE] text-[#1F6C9F]': variant === 'blue',
          'border-transparent bg-[#EDF3EC] text-[#346538]': variant === 'success' || variant === 'green',
          'border-transparent bg-[#FBF3DB] text-[#956400]': variant === 'warning' || variant === 'yellow',
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };