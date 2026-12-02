import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full text-sm font-semibold uppercase outline-none transition-all select-none focus-visible:ring-2 focus-visible:ring-ink/40 disabled:pointer-events-none disabled:cursor-wait disabled:opacity-70 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        ink: 'bg-ink text-paper hover:bg-[#ffff00] hover:text-lime-foreground',
        lime: 'bg-[#ffff00] text-lime-foreground hover:bg-[#171717] hover:text-lime',
        paper: 'bg-paper text-ink hover:bg-[#ffff00] hover:text-lime-foreground',
        outline:
          'border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper',
        ghost: 'bg-transparent text-ink hover:bg-ink/10',
      },
      size: {
        default: 'h-10 px-5',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-14 px-10',
        icon: 'size-10 px-0',
      },
    },
    defaultVariants: {
      variant: 'ink',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'ink',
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
