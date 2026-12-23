import * as React from "react"
import { cn } from "@/lib/utils"

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline"
  | "dark"

export type BadgeSize = "sm" | "md"

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    "border-neutral-200 bg-neutral-100 text-neutral-700",
  primary:
    "border-primary-200 bg-primary-50 text-primary-700",
  success:
    "border-success-200 bg-success-50 text-success-700",
  warning:
    "border-warning-200 bg-warning-50 text-warning-700",
  error:
    "border-error-200 bg-error-50 text-error-700",
  info:
    "border-info-200 bg-info-50 text-info-700",
  outline:
    "border-border bg-transparent text-content-muted",
  dark:
    "border-white/10 bg-white/10 text-white/80 backdrop-blur-sm",
}

const dotClasses: Record<BadgeVariant, string> = {
  neutral: "bg-neutral-500",
  primary: "bg-primary-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  error: "bg-error-500",
  info: "bg-info-500",
  outline: "bg-content-muted",
  dark: "bg-primary-400",
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-2.5 py-1 text-xs",
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  pill?: boolean
}

export function Badge({
  className,
  variant = "neutral",
  size = "sm",
  dot = false,
  pill = true,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border font-semibold leading-none",
        pill ? "rounded-full" : "rounded-md",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClasses[variant])}
        />
      )}
      {children}
    </span>
  )
}

export type StatusTone = "success" | "warning" | "error" | "info" | "neutral" | "primary"

export interface StatusBadgeProps
  extends Omit<BadgeProps, "variant"> {
  tone?: StatusTone
}

const toneToVariant: Record<StatusTone, BadgeVariant> = {
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
  neutral: "neutral",
  primary: "primary",
}

export function StatusBadge({
  tone = "neutral",
  dot = true,
  ...props
}: StatusBadgeProps) {
  return <Badge variant={toneToVariant[tone]} dot={dot} {...props} />
}
