import * as React from 'react'

import { cn } from '@/lib/utils'

const fieldClasses =
  'w-full min-w-0 rounded-xl border border-input bg-surface-1 px-3.5 text-base text-foreground placeholder:text-muted-foreground transition-colors hover:border-muted-foreground focus-visible:border-accent disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive md:text-sm'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return <input type={type} data-slot="input" className={cn(fieldClasses, 'h-11', className)} {...props} />
}

export { Input, fieldClasses }
