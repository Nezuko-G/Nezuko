import * as React from "react"
import { cn } from "@/lib/utils"

export type InputSize = "sm" | "md" | "lg"

const sizeClasses: Record<InputSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-3.5 text-sm",
  lg: "h-12 px-4 text-base",
}

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  error?: boolean
  inputSize?: InputSize
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      error,
      inputSize = "md",
      leadingIcon,
      trailingIcon,
      ...props
    },
    ref,
  ) => {
    const input = (
      <input
        ref={ref}
        type={type}
        aria-invalid={error || undefined}
        className={cn(
          "flex w-full rounded-xl border bg-card text-content-dark shadow-xs transition-all duration-200",
          "placeholder:text-content-subtle hover:border-border-strong",
          "focus-visible:outline-none focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500/25",
          "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
          error
            ? "border-error-400 focus-visible:border-error-500 focus-visible:ring-error-500/20"
            : "border-border-strong",
          leadingIcon && "ps-10",
          trailingIcon && "pe-10",
          sizeClasses[inputSize],
          className,
        )}
        {...props}
      />
    )

    if (!leadingIcon && !trailingIcon) return input

    return (
      <div className="relative w-full">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-content-subtle [&>svg]:h-4 [&>svg]:w-4">
            {leadingIcon}
          </span>
        )}
        {input}
        {trailingIcon && (
          <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-content-subtle [&>svg]:h-4 [&>svg]:w-4">
            {trailingIcon}
          </span>
        )}
      </div>
    )
  },
)
Input.displayName = "Input"

export { Input }
