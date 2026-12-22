"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

export default function Toggle({
  checked,
  onChange,
  disabled,
  size = "md",
  label,
  className,
}: ToggleProps) {
  const isSmall = size === "sm";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        isSmall ? "h-5 w-9" : "h-6 w-11",
        checked ? "bg-primary-500" : "bg-neutral-300",
        className,
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full bg-white shadow-sm transition-transform duration-200 ease-standard",
          isSmall ? "h-4 w-4" : "h-5 w-5",
          isSmall
            ? checked
              ? "translate-x-4.5 rtl:-translate-x-4.5"
              : "translate-x-0.5 rtl:-translate-x-0.5"
            : checked
              ? "translate-x-5.5 rtl:-translate-x-5.5"
              : "translate-x-0.5 rtl:-translate-x-0.5",
        )}
      />
    </button>
  );
}

export { Toggle as Switch };
