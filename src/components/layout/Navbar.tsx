"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X, LogOut, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { useAuthStore } from "@/hooks/useAuthStore";

export default function Navbar() {
  const t = useTranslations("common.navbar");
  const locale = useLocale();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  function getAuthSnapshot() {
    try {
      const raw = localStorage.getItem("auth");
      if (raw) {
        return (JSON.parse(raw) as { isAuthenticated?: boolean }).isAuthenticated === true;
      }
    } catch {}
    return false;
  }

  const token = useSyncExternalStore(
    () => () => {},
    getAuthSnapshot,
    () => false,
  );

  const clearAuth = useAuthStore((s) => s.clearAuth);

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/blogs", label: t("blogs") },
    { href: "/services", label: t("services") },
    { href: "/pricing", label: t("pricing") },
  ];

  const navLinkClass = (href: string) => {
    const active = pathname === href;
    if (isScrolled) {
      return cn(
        "rounded-full px-3 py-1.5 transition-colors",
        active
          ? "bg-primary-50 text-primary-700"
          : "text-content-dark/70 hover:text-primary-700",
      );
    }
    return cn(
      "rounded-full px-3 py-1.5 transition-colors",
      active
        ? "bg-white/10 text-primary-300"
        : "text-white/80 hover:text-primary-300",
    );
  };

  return (
    <div className="fixed left-1/2 top-4 z-50 w-[92%] max-w-7xl -translate-x-1/2">
      <nav
        className={cn(
          "flex items-center rounded-full px-4 py-2.5 transition-all duration-300 md:px-6 md:py-3",
          isScrolled
            ? "glass-surface text-content-dark shadow-lg"
            : "border border-transparent bg-transparent text-white",
        )}
      >
        <div className="flex flex-1 justify-start">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 text-xl font-extrabold tracking-tight md:text-2xl"
            aria-label="Nezuko home"
          >
            NEZUKO
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400 transition-transform duration-300 group-hover:scale-150" />
          </Link>
        </div>

        <div className="flex flex-1 justify-center">
          <div className="hidden items-center gap-1 text-xs font-bold uppercase tracking-wider lg:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass(link.href)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-1 justify-end">
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:block">
              <LanguageSwitcher currentLocale={locale} tone={isScrolled ? "light" : "dark"} />
            </div>

            {isHydrated ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className={token ? "hidden items-center lg:flex" : "hidden lg:block"}
              >
                {token ? (
                  <button
                    onClick={handleLogout}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase transition-colors",
                      isScrolled
                        ? "text-content-muted hover:text-primary-700"
                        : "text-white/70 hover:text-primary-300",
                    )}
                  >
                    <LogOut size={14} className="rtl:rotate-180" />
                    {t("logout")}
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className={cn(
                      "text-xs font-bold uppercase transition-colors",
                      isScrolled
                        ? "text-content-muted hover:text-primary-700"
                        : "text-white/70 hover:text-primary-300",
                    )}
                  >
                    {t("login")}
                  </Link>
                )}
              </motion.div>
            ) : (
              <div className="hidden items-center gap-1.5 lg:flex">
                <div className="h-3.5 w-3.5 animate-pulse rounded bg-current/20" />
                <div className="h-3.5 w-14 animate-pulse rounded bg-current/20" />
              </div>
            )}

            {isHydrated ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={token ? "/profile" : "/book-demo"}
                  className={buttonVariants({
                    size: "sm",
                    shape: "pill",
                    className: "text-xs font-bold",
                  })}
                >
                  {token ? t("hr_system") : t("demo")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            ) : (
              <div className="h-9 w-24 animate-pulse rounded-full bg-current/20 md:w-32" />
            )}

            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className={cn(
                "rounded-full p-1.5 transition-colors lg:hidden",
                isScrolled ? "hover:bg-surface-muted" : "hover:bg-white/10",
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={cn(
          "absolute left-0 top-[110%] w-full origin-top flex-col items-center gap-5 rounded-3xl border border-white/10 bg-secondary/90 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 lg:hidden",
          isMobileMenuOpen
            ? "flex translate-y-0 scale-100 opacity-100"
            : "pointer-events-none flex -translate-y-4 scale-95 opacity-0",
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm font-bold transition-colors",
              pathname === link.href
                ? "text-primary-300"
                : "text-white/80 hover:text-primary-300",
            )}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        {isHydrated ? (
          token ? (
            <button
              onClick={() => {
                handleLogout();
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 text-sm font-bold text-white/80 transition-colors hover:text-primary-300"
            >
              <LogOut size={14} className="rtl:rotate-180" />
              {t("logout")}
            </button>
          ) : (
            <Link
              href="/login"
              className="text-sm font-bold text-white/80 transition-colors hover:text-primary-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t("login")}
            </Link>
          )
        ) : null}

        {isHydrated ? (
          <Link
            href={token ? "/profile" : "/book-demo"}
            className={buttonVariants({ size: "sm", shape: "pill" })}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {token ? t("hr_system") : t("demo")}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        ) : null}

        <div className="flex w-full justify-center border-t border-white/10 pt-4">
          <LanguageSwitcher currentLocale={locale} tone="dark" />
        </div>
      </div>
    </div>
  );
}
