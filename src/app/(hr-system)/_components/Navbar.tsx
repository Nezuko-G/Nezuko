"use client"
import { useTranslations, useLocale } from "next-intl";
import { Bell, MessageSquare, X, Menu } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useState } from "react";

import { LanguageSwitcher } from "../../../components/i18n/LanguageSwitcher";
import { useAuthStore } from "@/hooks/useAuthStore";
import { useUnreadCount } from "@/app/(hr-system)/notifications/hooks/useNotifications";
import { Avatar } from "@/components/ui/avatar";

export default function Navbar() {
  const locale = useLocale();
  const t = useTranslations("dashboard.navbar");
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarBase64 = useAuthStore((s) => s.avatarBase64);
  const firstName = useAuthStore((s) => s.firstName);
  const lastName = useAuthStore((s) => s.lastName);
  const { data: unreadCount } = useUnreadCount();

  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  return (
    <header className="sticky top-0 z-10 w-full shrink-0 border-b border-white/5 bg-secondary/95 text-white shadow-sm backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 md:h-20 md:px-6">
        {/* Left: Title */}
        <div className="flex min-w-0 shrink-0 items-center gap-2 md:gap-4">
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300/60 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <h1 className="truncate text-base font-bold tracking-tight md:text-xl">
            {t("title")}
          </h1>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right: Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 md:gap-3">
          {/* AI Chat */}
          <Link
            href="/chatbot"
            className="hidden items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium transition-colors hover:bg-white/10 md:flex md:px-3"
          >
            <MessageSquare size={18} className="text-primary-400" />
            <span className="hidden lg:inline-block">{t("aiChat")}</span>
          </Link>

          {/* Language Switcher (Desktop) */}
          <div className="hidden items-center px-1 sm:flex">
            <LanguageSwitcher currentLocale={locale} tone="dark" />
          </div>

          {/* Notifications */}
          <Link
            href="/notifications"
            aria-label="Notifications"
            className="group relative rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300/60"
          >
            <Bell
              size={20}
              className="transition-colors group-hover:text-primary-300"
            />
            {unreadCount != null && unreadCount > 0 && (
              <span className="absolute -end-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-error-500 px-1 text-[10px] font-bold text-white ring-2 ring-secondary">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </Link>

          {/* Avatar */}
          <Link
            href="/profile"
            aria-label={t("profile")}
            className="rounded-full transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300/60"
          >
            <Avatar
              src={avatarBase64}
              name={fullName}
              size="sm"
              className="border-2 border-primary-400/20 bg-white/10 text-white transition-colors hover:border-primary-400/60"
            />
          </Link>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="flex flex-col gap-2 border-t border-white/10 bg-secondary px-4 py-3 shadow-lg md:hidden">
          <Link
            href="/chatbot"
            onClick={() => setMenuOpen(false)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <MessageSquare size={18} className="text-primary-400" />
            {t("aiChat")}
          </Link>

          {/* Language Switcher (Mobile) */}
          <div className="flex w-full items-center justify-between rounded-lg px-3 py-2.5">
            <span className="text-sm font-medium text-white">{t("language")}</span>
            <LanguageSwitcher currentLocale={locale} tone="dark" />
          </div>
        </div>
      )}
    </header>
  );
}
