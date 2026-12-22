"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode
  description?: React.ReactNode
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const control = (
      <span className="relative inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={cn(
            "peer h-4.5 w-4.5 cursor-pointer appearance-none rounded-[6px] border border-border-strong bg-card shadow-xs transition-all",
            "checked:border-primary-500 checked:bg-primary-500",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none absolute h-3 w-3 scale-75 text-white opacity-0 transition-all peer-checked:scale-100 peer-checked:opacity-100"
        />
      </span>
    )

    if (!label && !description) return control

    return (
      <label
        htmlFor={inputId}
        className="group flex cursor-pointer items-start gap-2.5 text-sm text-content"
      >
        <span className="mt-0.5">{control}</span>
        <span className="flex flex-col gap-0.5">
          {label && <span className="font-medium text-content-dark">{label}</span>}
          {description && (
            <span className="text-xs text-content-muted">{description}</span>
          )}
        </span>
      </label>
    )
  },
)
Checkbox.displayName = "Checkbox"
