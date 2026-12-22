"use client";

import Image from "next/image";
import LangSwitcher from "./LangSwitcher";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { useLogin } from "../hooks/useLogin";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";

export default function LoginForm() {
  const t = useTranslations("auth");
  const router = useRouter();

  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isAuth = useMemo(() => {
    if (!hydrated) return null;
    try {
      const raw = localStorage.getItem("auth");
      if (!raw) return false;
      return (JSON.parse(raw) as { isAuthenticated?: boolean }).isAuthenticated === true;
    } catch { return false; }
  }, [hydrated]);

  useEffect(() => {
    if (isAuth === true) router.replace("/profile");
  }, [isAuth, router]);

  const [form, setForm] = useState({
    companyEmail: "",
    userEmail: "",
    password: ""
  });

  const loginMutation = useLogin();

  if (!hydrated || isAuth) return null;

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <aside className="relative hidden min-h-75 flex-col justify-between overflow-hidden bg-secondary p-12 pb-0 text-white md:flex md:w-1/2">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-20 -top-20 h-80 w-80 rounded-full bg-primary-500/20 blur-[130px]"
        />

        <div className="relative z-10">
          <div className="mb-10 inline-flex items-center gap-1.5 text-2xl font-extrabold tracking-tight">
            NEZUKO
            <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
          </div>
          <div className="space-y-1">
            <h2 className="text-display-sm font-bold text-white">{t("features.payroll")}</h2>
            <h2 className="text-display-sm font-bold text-white">{t("features.attendance")}</h2>
            <h2 className="text-display-sm font-bold text-white">{t("features.hr")}</h2>
            <h2 className="text-display-sm font-bold text-primary-300">{t("features.more")}</h2>
          </div>
          <p className="mt-5 max-w-sm text-body-md text-white/50">{t("tagline")}</p>
        </div>

        <div className="relative flex h-105 items-end justify-center">
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full border border-white/10" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary-500/15 blur-3xl" />
          <div className="absolute left-12 top-16 h-2 w-2 rounded-full bg-white/30" />
          <div className="absolute right-10 top-24 h-3 w-3 rounded-full bg-primary-400/50" />
          <div className="absolute bottom-20 left-8 h-2 w-2 rounded-full bg-white/20" />
          <Image
            src="https://i.ibb.co/r2p3NPDQ/image-1776524184625-webp-image-removebg-preview.png"
            alt="hero"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-bottom"
            style={{
              filter: "drop-shadow(0px 0px 50px rgba(0, 196, 150, 0.35))",
            }}
            priority
          />
        </div>
      </aside>

      <main className="flex min-h-screen w-full flex-col md:w-1/2">
        <div className="flex items-center justify-between p-4 md:p-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-content-muted transition-colors hover:text-content-dark"
          >
            <ArrowLeft size={18} className="rtl:rotate-180" /> {t("home")}
          </Link>
          <LangSwitcher />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-16 md:px-16">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-overline uppercase text-primary-700">
              <Sparkles className="h-3.5 w-3.5" />
              HR Workspace
            </div>
            <h1 className="text-display-sm font-extrabold tracking-tight text-content-dark md:text-display-md">
              {t("brand")}
            </h1>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            {loginMutation.error && (
              <Alert variant="error" className="mb-5">
                {loginMutation.error?.message || "Login failed"}
              </Alert>
            )}

            <div className="space-y-5">
              <div>
                <Label htmlFor="companyEmail">{t("form.companyEmail")}</Label>
                <Input
                  id="companyEmail"
                  type="email"
                  value={form.companyEmail}
                  onChange={(e) =>
                    setForm({ ...form, companyEmail: e.target.value })
                  }
                  placeholder="admin@company.com"
                />
              </div>

              <div>
                <Label htmlFor="userEmail">{t("form.userEmail")}</Label>
                <Input
                  id="userEmail"
                  type="email"
                  value={form.userEmail}
                  onChange={(e) =>
                    setForm({ ...form, userEmail: e.target.value })
                  }
                  placeholder="hr@company.com"
                />
              </div>

              <div>
                <Label htmlFor="password">{t("form.password")}</Label>
                <Input
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button
              onClick={() => loginMutation.mutate(form)}
              loading={loginMutation.isPending}
              size="lg"
              fullWidth
              className="mt-8"
            >
              {loginMutation.isPending ? "..." : t("form.submit")}
            </Button>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-content-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-primary-600" />
              Secure, encrypted workspace
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
