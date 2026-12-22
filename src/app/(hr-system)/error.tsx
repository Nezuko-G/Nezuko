"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("dashboard.error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <div className="flex max-w-md flex-col items-center gap-5 rounded-2xl border border-border bg-card p-8 text-center shadow-card">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-error-50">
          <AlertTriangle className="h-7 w-7 text-error-600" />
        </div>
        <div className="space-y-2">
          <h2 className="text-title-lg font-bold text-content-dark">{t("title")}</h2>
          <p className="text-sm leading-relaxed text-content-muted">
            {t("description")}
          </p>
        </div>
        <Button onClick={reset} shape="pill" className="px-6">
          {t("tryAgain")}
        </Button>
      </div>
    </div>
  );
}
