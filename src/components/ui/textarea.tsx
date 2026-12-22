import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, rows = 4, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={error || undefined}
      className={cn(
        "flex min-h-24 w-full resize-y rounded-xl border bg-card px-3.5 py-2.5 text-sm text-content-dark shadow-xs transition-all duration-200",
        "placeholder:text-content-subtle hover:border-border-strong",
        "focus-visible:outline-none focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500/25",
        "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
        error
          ? "border-error-400 focus-visible:border-error-500 focus-visible:ring-error-500/20"
          : "border-border-strong",
        className,
      )}
      {...props}
    />
  ),
)
Textarea.displayName = "Textarea"

export { Textarea }
