"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  label?: string
  className?: string
}

function getPages(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | "ellipsis")[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) pages.push("ellipsis")
  for (let i = start; i <= end; i++) pages.push(i)
  if (end < total - 1) pages.push("ellipsis")
  pages.push(total)
  return pages
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  label,
  className,
}: PaginationProps) {
  if (totalPages < 1) return null
  const pages = getPages(currentPage, totalPages)
  const baseButton =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 disabled:pointer-events-none disabled:opacity-40"

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-3 px-2 py-4",
        className,
      )}
    >
      {label && (
        <p className="text-sm font-medium text-content-muted">{label}</p>
      )}
      <nav aria-label="Pagination" className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={cn(
            baseButton,
            "border-border bg-card text-content-dark hover:bg-surface-muted",
          )}
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
        </button>

        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1 text-sm text-content-subtle"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              aria-current={page === currentPage ? "page" : undefined}
              onClick={() => onPageChange(page)}
              className={cn(
                baseButton,
                page === currentPage
                  ? "border-primary-500 bg-primary-500 text-secondary shadow-brand-sm"
                  : "border-border bg-card text-content-dark hover:border-primary-300 hover:bg-primary-50",
              )}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={cn(
            baseButton,
            "border-border bg-card text-content-dark hover:bg-surface-muted",
          )}
        >
          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </nav>
    </div>
  )
}
