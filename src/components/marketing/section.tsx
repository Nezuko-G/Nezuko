import * as React from "react"
import { cn } from "@/lib/utils"

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full"

const containerSizes: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize
}

export function Container({
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        containerSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export type SectionTone = "light" | "muted" | "dark" | "transparent"
export type SectionSpacing = "none" | "sm" | "md" | "lg"

const toneClasses: Record<SectionTone, string> = {
  light: "bg-background text-content",
  muted: "bg-surface-muted text-content",
  dark: "bg-secondary text-white",
  transparent: "",
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-20 md:py-32",
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: SectionTone
  spacing?: SectionSpacing
  container?: boolean
  containerSize?: ContainerSize
}

export function Section({
  tone = "light",
  spacing = "md",
  container = true,
  containerSize = "lg",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(toneClasses[tone], spacingClasses[spacing], className)}
      {...props}
    >
      {container ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </section>
  )
}

export type SectionHeaderAlign = "start" | "center"

export interface SectionHeaderProps {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  align?: SectionHeaderAlign
  tone?: "light" | "dark"
  as?: "h1" | "h2" | "h3"
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  as: Heading = "h2",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeaderProps) {
  const isDark = tone === "dark"
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-4 md:mb-16",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={isDark ? "dark" : "primary"}>{eyebrow}</Eyebrow>}
      <Heading
        className={cn(
          "max-w-4xl text-display-sm text-content-dark md:text-display-lg",
          isDark && "text-white",
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "max-w-2xl text-body-lg text-content-muted",
            isDark && "text-white/60",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "primary" | "dark" | "neutral"
  icon?: React.ReactNode
}

export function Eyebrow({
  tone = "primary",
  icon,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-overline uppercase",
        tone === "primary" &&
          "border-primary-200 bg-primary-50 text-primary-700",
        tone === "dark" &&
          "border-primary-400/20 bg-primary-400/10 text-primary-300 backdrop-blur-sm",
        tone === "neutral" &&
          "border-border bg-surface-muted text-content-muted",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  )
}
