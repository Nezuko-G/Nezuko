import * as React from "react"
import { cn } from "@/lib/utils"

export type ProgressTone = "primary" | "success" | "warning" | "error" | "info"

const toneClasses: Record<ProgressTone, string> = {
  primary: "bg-primary-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  error: "bg-error-500",
  info: "bg-info-500",
}

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  tone?: ProgressTone
  size?: "sm" | "md" | "lg"
  label?: string
}

export function Progress({
  value,
  max = 100,
  tone = "primary",
  size = "md",
  label,
  className,
  ...props
}: ProgressProps) {
  const clamped = Math.min(Math.max(value, 0), max)
  const percentage = max === 0 ? 0 : (clamped / max) * 100

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-label={label}
      className={cn(
        "w-full overflow-hidden rounded-full bg-surface-sunken",
        size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-500 ease-out",
          toneClasses[tone],
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
