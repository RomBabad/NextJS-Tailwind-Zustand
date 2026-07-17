import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/shared/lib/cn';

import type { VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center rounded px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive: 'border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80',
        outline: 'text-foreground',

        default: 'text-foreground border',
        new: 'text-foreground border',
        process: 'text-gray-500 border border-gray-300',
        failed: 'text-red-600 border border-red-400',

        active: 'text-foreground border',
        wait: 'text-gray-500 border border-gray-300',
        wait_balance: 'text-red-600 border border-red-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
