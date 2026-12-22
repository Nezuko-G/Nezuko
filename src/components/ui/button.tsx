import * as React from "react"
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export type ButtonVariant =
  | "primary"
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "subtle"
  | "danger"
  | "link"

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "icon" | "icon-sm"
export type ButtonShape = "rounded" | "pill"

const baseClasses =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]"

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-secondary shadow-brand-sm hover:bg-primary-600 hover:shadow-brand",
  default:
    "bg-primary text-secondary shadow-brand-sm hover:bg-primary-600 hover:shadow-brand",
  secondary:
    "bg-secondary text-white shadow-sm hover:bg-secondary-hover",
  outline:
    "border border-border-strong bg-card text-content-dark hover:border-primary-500 hover:bg-primary-50 hover:text-primary-700",
  ghost:
    "text-content hover:bg-surface-muted hover:text-content-dark",
  subtle:
    "border border-primary-100 bg-primary-50 text-primary-700 hover:bg-primary-100",
  danger:
    "bg-error-500 text-white shadow-sm hover:bg-error-600",
  link:
    "h-auto p-0 text-primary-700 underline-offset-4 hover:underline",
}

const sizeClasses: Record<ButtonSize, string> = {
  xs: "h-8 px-3 text-xs",
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  xl: "h-14 px-8 text-base",
  icon: "h-10 w-10 p-0",
  "icon-sm": "h-8 w-8 p-0",
}

const shapeClasses: Record<ButtonShape, string> = {
  rounded: "rounded-xl",
  pill: "rounded-full",
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  fullWidth?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export function buttonVariants({
  variant = "primary",
  size = "md",
  shape = "rounded",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  fullWidth?: boolean
  className?: string
} = {}) {
  return cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    shapeClasses[shape],
    fullWidth && "w-full",
    className,
  )
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      shape = "rounded",
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={buttonVariants({
          variant,
          size,
          shape,
          fullWidth,
          className,
        })}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    )
  },
)
Button.displayName = "Button"

export { Button }
