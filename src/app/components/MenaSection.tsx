"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Wallet, CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/marketing/section";

export default function MenaSection() {
  const t = useTranslations("landing.mena");

  return (
    <Section tone="light" spacing="lg">
      <div className="flex flex-col items-center gap-12">
        <SectionHeader
          title={t("title")}
          className="mb-2"
          titleClassName="whitespace-pre-line text-display-sm md:text-display-lg"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-150 w-full flex-col overflow-hidden rounded-[2.5rem] rounded-br-[120px] bg-secondary md:flex-row md:rounded-br-[250px] rtl:rounded-br-[2.5rem] rtl:rounded-bl-[250px]"
        >
          <div
            aria-hidden="true"
            className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative flex flex-1 flex-col justify-center p-10 md:p-20">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-400/20 bg-primary-400/10">
              <Wallet className="text-primary-300" size={28} />
            </div>
            <h3 className="mb-6 text-display-sm font-bold leading-tight text-white md:text-display-md">
              {t("f1_title")}
            </h3>
            <p className="text-body-lg leading-relaxed text-white/55">
              {t("f1_desc")}
            </p>
          </div>
          <div className="relative h-100 w-full flex-1 md:h-150">
            <Image
              src="/home/second.png"
              alt="Salary Data"
              fill
              className="object-cover object-left"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex min-h-150 w-full flex-col-reverse overflow-hidden rounded-[2.5rem] rounded-tl-[120px] bg-surface-muted md:flex-row md:rounded-tl-[250px] rtl:rounded-tl-[2.5rem] rtl:rounded-tr-[250px]"
        >
          <div className="relative flex h-100 w-full flex-1 items-center justify-center bg-white/40 p-10 md:h-150">
            <Image
              src="/home/fourth.png"
              alt="Compliance Integrations"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-10 md:p-20">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-200 bg-primary-50">
              <CheckCircle2 className="text-primary-700" size={28} />
            </div>
            <h3 className="mb-6 text-display-sm font-bold leading-tight text-content-dark md:text-display-md">
              {t("f2_title")}
            </h3>
            <p className="text-body-lg leading-relaxed text-content-muted">
              {t("f2_desc")}
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
