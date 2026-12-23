"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DrawerProps {
  open: boolean
  onClose: () => void
  title?: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  footer?: React.ReactNode
  side?: "end" | "start"
  className?: string
}

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = "end",
  className,
}: DrawerProps) {
  const [mounted, setMounted] = React.useState(false)
  const titleId = React.useId()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  if (!mounted || !open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60] flex" role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined}>
      <div
        className="absolute inset-0 animate-fade-in bg-overlay backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative flex h-full w-full max-w-lg flex-col border-border bg-card shadow-2xl",
          side === "end"
            ? "end-0 ms-auto animate-slide-in-right border-s"
            : "start-0 me-auto animate-slide-in-left border-e",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
          <div className="min-w-0">
            {title && (
              <h2 id={titleId} className="text-title-sm font-bold text-content-dark">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 text-sm text-content-muted">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-me-1 rounded-lg p-1.5 text-content-muted transition-colors hover:bg-surface-muted hover:text-content-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-3 border-t border-border bg-surface-muted/50 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
