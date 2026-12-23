import * as React from "react"
import { cn } from "@/lib/utils"

export interface FeatureCardProps {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  highlight?: boolean
  tone?: "light" | "dark"
  className?: string
  children?: React.ReactNode
}

export function FeatureCard({
  icon,
  title,
  description,
  highlight = false,
  tone = "light",
  className,
  children,
}: FeatureCardProps) {
  const isDark = tone === "dark"
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300",
        isDark
          ? "border-white/10 bg-white/5 hover:border-primary-400/30 hover:bg-white/[0.07]"
          : "border-border bg-card shadow-card hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lg",
        highlight && "border-primary-300 ring-1 ring-primary-200",
        className,
      )}
    >
      {icon && (
        <div
          className={cn(
            "mb-4 flex h-11 w-11 items-center justify-center rounded-xl border",
            isDark
              ? "border-primary-400/20 bg-primary-400/10 text-primary-300"
              : "border-primary-100 bg-primary-50 text-primary-700",
          )}
        >
          {icon}
        </div>
      )}
      <h3
        className={cn(
          "text-title-sm font-bold",
          isDark ? "text-white" : "text-content-dark",
        )}
      >
        {title}
      </h3>
      {description && (
        <p
          className={cn(
            "mt-2 text-body-sm leading-relaxed",
            isDark ? "text-white/55" : "text-content-muted",
          )}
        >
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
