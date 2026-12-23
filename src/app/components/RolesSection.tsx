"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/marketing/section";

export default function RolesSection() {
  const t = useTranslations("landing.roles");

  const roles = [
    {
      id: "admin",
      ...t.raw("items.admin"),
      img: "/team/nagy.png",
    },
    {
      id: "manager",
      ...t.raw("items.manager"),
      img: "/team/abdo.png",
    },
    {
      id: "chro",
      ...t.raw("items.chro"),
      img: "/team/selim.png",
    },
    {
      id: "payroll",
      ...t.raw("items.payroll"),
      img: "/team/naguib.png",
    },
  ];

  const duplicatedRoles = [...roles, ...roles, ...roles];

  return (
    <Section tone="light" spacing="lg" container={false} className="overflow-hidden">
      <SectionHeader
        title={t("title")}
        className="mb-12 px-6 md:mb-16"
        titleClassName="text-display-sm md:text-display-lg"
      />

      <div className="group relative flex w-full overflow-x-hidden py-10">
        <div className="pointer-events-none absolute bottom-0 start-0 top-0 z-20 w-24 bg-linear-to-r from-background to-transparent md:w-48 rtl:bg-linear-to-l" />
        <div className="pointer-events-none absolute bottom-0 end-0 top-0 z-20 w-24 bg-linear-to-l from-background to-transparent md:w-48 rtl:bg-linear-to-r" />

        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 40,
            repeat: Infinity,
          }}
        >
          {duplicatedRoles.map((role, index) => (
            <div
              key={`${role.id}-${index}`}
              className="relative flex h-125 w-87.5 shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[40px] border border-border/70 bg-surface-muted transition-all duration-300 hover:shadow-2xl md:w-100"
            >
              <div className="absolute left-0 right-0 top-0 h-[90%] bg-neutral-200">
                <Image
                  src={role.img}
                  alt={role.title}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-linear-to-t from-surface-muted via-surface-muted/40 to-transparent" />
              </div>

              <div className="relative z-10 p-10 pt-0">
                <h3 className="mb-4 text-2xl font-black leading-tight text-content-dark md:text-3xl">
                  {role.title}
                </h3>
                <p className="text-lg font-semibold leading-relaxed text-content">
                  {role.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
