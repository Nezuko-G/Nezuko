'use client'

import { useRouter } from '@/i18n/navigation'
import { useCallback } from 'react'
import { setLocaleCookie } from '@/lib/cookie'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  currentLocale: string
  tone?: 'light' | 'dark'
}

export function LanguageSwitcher({ currentLocale, tone = 'dark' }: LanguageSwitcherProps) {
  const router = useRouter()

  const switchLocale = useCallback((newLocale: string) => {
    if (newLocale === currentLocale) return
    setLocaleCookie(newLocale)
    router.refresh()
  }, [router, currentLocale])

  const options = [
    { value: 'en', label: 'EN', aria: 'English' },
    { value: 'ar', label: 'AR', aria: 'العربية' },
  ]

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        'flex items-center gap-0.5 rounded-full border p-1',
        tone === 'dark'
          ? 'border-white/10 bg-white/5'
          : 'border-border bg-surface-muted',
      )}
    >
      {options.map((option) => {
        const active = currentLocale === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-label={option.aria}
            aria-pressed={active}
            onClick={() => switchLocale(option.value)}
            className={cn(
              'rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40',
              active
                ? 'bg-primary-500 text-secondary shadow-brand-sm'
                : tone === 'dark'
                  ? 'text-white/50 hover:text-white'
                  : 'text-content-muted hover:text-content-dark',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
