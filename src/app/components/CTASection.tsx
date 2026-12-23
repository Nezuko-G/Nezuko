import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function CTASection() {
  const t = useTranslations("landing.cta");

  return (
    <section className="w-full bg-background px-4 py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] bg-secondary p-10 text-center shadow-2xl md:p-20">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-primary-500/25 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -start-24 h-64 w-64 rounded-full bg-primary-500/25 blur-[100px]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <h2 className="mb-6 text-display-sm font-bold leading-tight text-white md:text-display-lg">
            {t("title")}
          </h2>
          <p className="mb-10 max-w-2xl text-body-lg text-white/55 md:text-xl">
            {t("subtitle")}
          </p>
          <Link
            href="/book-demo"
            className={buttonVariants({
              size: "lg",
              shape: "pill",
              className: "group text-base",
            })}
          >
            {t("button")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
