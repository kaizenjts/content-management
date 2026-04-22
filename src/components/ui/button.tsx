import type { ButtonHTMLAttributes } from 'react'

import { cn } from '../../lib/utils'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost'
}

export function Button({
  className,
  type = 'button',
  variant = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-10 w-full items-center justify-center rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-0 disabled:pointer-events-none disabled:opacity-50',
        variant === 'default' &&
          'border-white bg-white text-black hover:bg-zinc-200',
        variant === 'outline' &&
          'border-white/10 bg-white/5 text-zinc-100 hover:bg-white/10',
        variant === 'ghost' &&
          'border-transparent text-zinc-400 hover:bg-white/5 hover:text-zinc-100',
        className,
      )}
      {...props}
    />
  )
}
