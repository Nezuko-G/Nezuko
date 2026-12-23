"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/marketing/section";

export default function HeroSection() {
  const t = useTranslations("landing.hero");
  const router = useRouter();

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-secondary px-4 pb-20 pt-32 text-center">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 -top-24 h-96 w-96 rounded-full bg-primary-500/20 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 top-1/3 h-80 w-80 rounded-full bg-primary-400/10 blur-[140px]"
      />

      <Container size="md" className="relative z-10 flex flex-col items-center">
        <h1 className="mb-6 whitespace-pre-line text-display-sm text-white sm:text-display-lg md:text-display-xl">
          {t("title")}
        </h1>
        <p className="mb-10 max-w-2xl text-body-lg text-white/55 md:text-xl">
          {t("subtitle")}
        </p>

        <Button
          onClick={() => router.push("/book-demo")}
          size="lg"
          shape="pill"
          className="group text-base"
        >
          {t("cta")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </Button>
      </Container>

      <Container size="lg" className="relative z-10 mt-16 md:mt-20">
        <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-3">
          <div className="relative h-62.5 overflow-hidden rounded-2xl border border-white/10 bg-card shadow-xl">
            <Image
              src="/home/first.png"
              alt={t("placeholders.chart")}
              fill
              className="object-cover opacity-70 transition-opacity duration-500 hover:opacity-100"
            />
          </div>

          <div className="relative h-87.5 overflow-hidden rounded-t-[40px] border border-white/10 bg-content shadow-2xl">
            <Image
              src="/home/third.png"
              alt={t("placeholders.main_image")}
              fill
              priority
              className="object-cover object-top"
            />
          </div>

          <div className="relative h-62.5 overflow-hidden rounded-2xl border border-white/10 bg-card shadow-xl">
            <Image
              src="/home/second.png"
              alt={t("placeholders.icon_3d")}
              fill
              className="object-cover opacity-70 transition-opacity duration-500 hover:opacity-100"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
