import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'
import type { ButtonProps } from '../../types'

const buttonVariants = {
  primary: 'bg-primary-500 hover:bg-primary-600 focus:ring-primary-500 text-white shadow-sm',
  secondary: 'bg-secondary-500 hover:bg-secondary-600 focus:ring-secondary-500 text-white shadow-sm',
  outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white focus:ring-primary-500',
  ghost: 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500 hover:text-gray-900',
  destructive: 'bg-red-500 hover:bg-red-600 focus:ring-red-500 text-white shadow-sm',
}

const buttonSizes = {
  sm: 'text-sm px-3 py-2 h-9',
  md: 'text-base px-4 py-2.5 h-11',
  lg: 'text-lg px-6 py-3 h-12',
  xl: 'text-xl px-8 py-4 h-14',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          
          // Variants
          buttonVariants[variant],
          
          // Sizes
          buttonSizes[size],
          
          // Full width
          fullWidth && 'w-full',
          
          // Loading state
          loading && 'cursor-not-allowed',
          
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {!loading && leftIcon && leftIcon}
        <span className={cn(loading && 'opacity-70')}>{children}</span>
        {!loading && rightIcon && rightIcon}
      </button>
    )
  }
)

Button.displayName = 'Button'