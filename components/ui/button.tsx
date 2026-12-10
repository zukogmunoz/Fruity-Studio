import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full text-sm font-semibold uppercase outline-none transition-all select-none focus-visible:ring-2 focus-visible:ring-primary/50 motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:brightness-110',
        secondary: 'bg-muted text-ink hover:bg-primary hover:text-primary-foreground',
        ink: 'bg-surface text-surface-foreground hover:bg-primary hover:text-primary-foreground',
        paper: 'bg-paper text-ink hover:bg-primary hover:text-primary-foreground',
        outline:
          'border border-ink/25 bg-transparent text-ink hover:border-primary hover:bg-primary hover:text-primary-foreground',
        ghost: 'bg-transparent text-ink hover:bg-muted',
      },
      size: {
        default: 'h-10 px-5',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-14 px-10',
        icon: 'size-10 px-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'primary',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
