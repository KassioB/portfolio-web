import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-mono text-xs leading-none',
  {
    variants: {
      variant: {
        default: 'border-border bg-surface-2 px-2.5 py-1.5 text-muted-foreground',
        accent: 'border-accent/30 bg-accent-soft px-2.5 py-1.5 text-accent',
        outline: 'border-dashed border-border-strong px-2.5 py-1.5 text-muted-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Badge({ className, variant, ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
