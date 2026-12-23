import * as React from "react"
import { cn } from "@/lib/utils"

export interface StatCardProps {
  value: React.ReactNode
  label: React.ReactNode
  hint?: React.ReactNode
  icon?: React.ReactNode
  tone?: "light" | "dark" | "brand"
  className?: string
}

export function StatCard({
  value,
  label,
  hint,
  icon,
  tone = "light",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5",
        tone === "light" && "border-border bg-card shadow-card",
        tone === "dark" && "border-white/10 bg-white/5 text-white",
        tone === "brand" &&
          "border-primary-200 bg-primary-50 text-primary-950",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p
          className={cn(
            "text-overline uppercase",
            tone === "dark" ? "text-white/45" : "text-content-muted",
          )}
        >
          {label}
        </p>
        {icon && (
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl",
              tone === "dark"
                ? "bg-primary-400/10 text-primary-300"
                : "bg-primary-50 text-primary-700",
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <p className="mt-2 text-display-sm font-bold tracking-tight">{value}</p>
      {hint && (
        <p
          className={cn(
            "mt-1 text-xs",
            tone === "dark" ? "text-white/45" : "text-content-muted",
          )}
        >
          {hint}
        </p>
      )}
    </div>
  )
}
