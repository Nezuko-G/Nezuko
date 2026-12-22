import * as React from "react"
import { Quote, Star } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"

export interface TestimonialCardProps {
  quote: string
  name: string
  role?: string
  company?: string
  avatar?: string
  rating?: number
  tone?: "light" | "dark"
  className?: string
}

export function TestimonialCard({
  quote,
  name,
  role,
  company,
  avatar,
  rating,
  tone = "light",
  className,
}: TestimonialCardProps) {
  const isDark = tone === "dark"
  return (
    <figure
      className={cn(
        "flex h-full min-h-72 flex-col justify-between rounded-2xl border p-7",
        isDark
          ? "border-white/10 bg-white/5 text-white"
          : "border-border bg-card text-content-dark shadow-card",
        className,
      )}
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <Quote
            aria-hidden="true"
            className={cn(
              "h-8 w-8",
              isDark ? "text-primary-300/60" : "text-primary-400",
            )}
          />
          {typeof rating === "number" && (
            <div className="flex gap-0.5" aria-label={`${rating} out of 5`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={cn(
                    "h-3.5 w-3.5",
                    index < rating
                      ? "fill-warning-400 text-warning-400"
                      : "text-neutral-300",
                  )}
                />
              ))}
            </div>
          )}
        </div>
        <blockquote
          className={cn(
            "text-base font-medium leading-relaxed",
            isDark ? "text-white/80" : "text-content-dark",
          )}
        >
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>

      <figcaption
        className={cn(
          "mt-8 flex items-center gap-3 border-t pt-5",
          isDark ? "border-white/10" : "border-border",
        )}
      >
        <Avatar src={avatar} name={name} size="md" ring />
        <div className="min-w-0">
          <p
            className={cn(
              "truncate text-sm font-bold",
              isDark ? "text-white" : "text-content-dark",
            )}
          >
            {name}
          </p>
          <p
            className={cn(
              "truncate text-xs",
              isDark ? "text-white/45" : "text-content-muted",
            )}
          >
            {role}
            {role && company ? " · " : ""}
            {company && (
              <span className="font-semibold text-primary-600">{company}</span>
            )}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}
