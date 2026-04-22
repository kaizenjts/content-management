import type { ButtonHTMLAttributes } from 'react'

import { Button } from './ui/button'

type GoogleAuthButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export function GoogleAuthButton({
  children,
  ...props
}: GoogleAuthButtonProps) {
  return (
    <Button variant="outline" {...props}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mr-2 h-4 w-4">
        <path
          fill="#4285F4"
          d="M21.35 11.1H12v2.9h5.36c-.52 2.48-2.68 4.2-5.36 4.2-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8c1.44 0 2.76.53 3.78 1.41l2.2-2.2C16.39 4.34 14.31 3.5 12 3.5 6.48 3.5 2 7.98 2 13.5S6.48 23.5 12 23.5s10-4.48 10-10c0-.67-.07-1.18-.13-1.4-.02-.07-.04-.15-.06-.22-.14-.52-.3-.78-.46-.78Z"
        />
        <path
          fill="#34A853"
          d="M3.27 7.73l3.34 2.44C7.54 8.08 9.58 6.9 12 6.9c1.44 0 2.76.53 3.78 1.41l2.2-2.2C16.39 4.34 14.31 3.5 12 3.5c-3.45 0-6.45 1.95-7.92 4.23-.16.25-.31.48-.81 0Z"
        />
        <path
          fill="#FBBC05"
          d="M12 23.5c2.31 0 4.39-.76 6.05-2.06l-2.79-2.3c-.92.61-2.08.96-3.26.96-2.66 0-4.92-1.69-5.73-4.05l-3.38 2.6C4.33 21.36 7.86 23.5 12 23.5Z"
        />
        <path
          fill="#EA4335"
          d="M21.35 11.1H12v2.9h5.36c-.41 1.97-1.66 3.52-3.31 4.39l2.79 2.3C20.05 18.9 22 16.52 22 13.5c0-.67-.07-1.18-.13-1.4-.02-.07-.04-.15-.06-.22-.14-.52-.3-.78-.46-.78Z"
        />
      </svg>
      {children ?? 'Continue with Google'}
    </Button>
  )
}
