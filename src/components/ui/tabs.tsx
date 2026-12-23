"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface TabItem<T extends string = string> {
  value: T
  label: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  disabled?: boolean
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[]
  value: T
  onChange: (value: T) => void
  variant?: "underline" | "pills"
  fullWidth?: boolean
  className?: string
  ariaLabel?: string
}

export function Tabs<T extends string>({
  items,
  value,
  onChange,
  variant = "underline",
  fullWidth = false,
  className,
  ariaLabel,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        variant === "underline"
          ? "flex gap-1 border-b border-border"
          : "inline-flex rounded-xl border border-border bg-surface-muted p-1",
        fullWidth && "w-full",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={item.disabled}
            onClick={() => onChange(item.value)}
            className={cn(
              "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40",
              "disabled:cursor-not-allowed disabled:opacity-50",
              fullWidth && "flex-1",
              variant === "underline"
                ? cn(
                    "-mb-px border-b-2 px-4 py-3 text-sm",
                    active
                      ? "border-primary-500 text-primary-700"
                      : "border-transparent text-content-muted hover:text-content-dark",
                  )
                : cn(
                    "rounded-lg px-4 py-2 text-sm",
                    active
                      ? "bg-card text-content-dark shadow-sm"
                      : "text-content-muted hover:text-content-dark",
                  ),
            )}
          >
            {item.icon}
            {item.label}
            {item.badge}
          </button>
        )
      })}
    </div>
  )
}

export interface SegmentedOption<T extends string> {
  value: T
  label: React.ReactNode
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  disabled?: boolean
  className?: string
  ariaLabel?: string
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  disabled,
  className,
  ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex rounded-xl border border-border bg-surface-muted p-1",
        disabled && "opacity-60",
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40",
              active
                ? "bg-card text-content-dark shadow-sm"
                : "text-content-muted hover:text-content-dark",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
