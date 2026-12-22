import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export type SelectSize = "sm" | "md" | "lg"

const sizeClasses: Record<SelectSize, string> = {
  sm: "h-9 ps-3 pe-9 text-sm",
  md: "h-11 ps-3.5 pe-10 text-sm",
  lg: "h-12 ps-4 pe-10 text-base",
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  error?: boolean
  selectSize?: SelectSize
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, selectSize = "md", children, ...props }, ref) => (
    <div className="relative w-full">
      <select
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          "flex w-full appearance-none rounded-xl border bg-card text-content-dark shadow-xs transition-all duration-200",
          "hover:border-border-strong focus-visible:outline-none focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500/25",
          "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
          error
            ? "border-error-400 focus-visible:border-error-500 focus-visible:ring-error-500/20"
            : "border-border-strong",
          sizeClasses[selectSize],
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-content-subtle"
      />
    </div>
  ),
)
Select.displayName = "Select"

export { Select }
