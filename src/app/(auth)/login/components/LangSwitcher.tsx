'use client'

import { useLocale } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { Globe } from "lucide-react";
import { setLocaleCookie } from '@/lib/cookie';

export default function LangSwitcher() {
    const locale = useLocale()
    const router = useRouter()

    const toggle = () => {
        const newLocale = locale === 'ar' ? 'en' : 'ar'
        setLocaleCookie(newLocale)
        router.refresh()
    }

    return (
        <button
            type="button"
            onClick={toggle}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-content-muted transition-colors hover:border-primary-300 hover:text-primary-700"
        >
            <Globe size={14} />
            <span>{locale === 'ar' ? 'English' : 'عربي'}</span>
        </button>
    )
}
