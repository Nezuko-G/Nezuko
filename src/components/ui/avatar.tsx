import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl"

const sizeClasses: Record<AvatarSize, string> = {
  xs: "h-7 w-7 text-[10px]",
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-xl",
}

export interface AvatarProps {
  src?: string | null
  name?: string
  alt?: string
  size?: AvatarSize
  className?: string
  ring?: boolean
}

function getInitials(name?: string) {
  if (!name) return ""
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()
}

export function Avatar({
  src,
  name,
  alt,
  size = "md",
  className,
  ring = false,
}: AvatarProps) {
  const initials = getInitials(name)

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-50 font-bold text-primary-700",
        ring && "ring-2 ring-primary-200 ring-offset-2 ring-offset-background",
        sizeClasses[size],
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? name ?? "Avatar"}
          fill
          unoptimized
          className="object-cover"
        />
      ) : initials ? (
        <span aria-hidden="true">{initials}</span>
      ) : (
        <span
          aria-hidden="true"
          className="h-1/2 w-1/2 rounded-full bg-primary-200"
        />
      )}
    </span>
  )
}
