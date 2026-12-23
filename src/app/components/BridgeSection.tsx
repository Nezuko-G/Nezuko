"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, UserCircle2, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { Section, SectionHeader } from "@/components/marketing/section";

export default function BridgeSection() {
  const t = useTranslations("landing.bridge");
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsConnected((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentStateKey = isConnected ? "connected" : "disconnected";
  const rows = [
    { id: 1, ...t.raw(`states.${currentStateKey}.row1`) },
    { id: 2, ...t.raw(`states.${currentStateKey}.row2`) },
    { id: 3, ...t.raw(`states.${currentStateKey}.row3`) },
  ];

  return (
    <Section tone="light" spacing="lg" container={false} className="overflow-hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 sm:px-6">
        <SectionHeader
          title={t("title")}
          className="mb-12 md:mb-20"
          titleClassName="text-display-sm md:text-display-lg"
        />

        <div className="relative mb-8 flex h-37.5 w-full items-center justify-center md:mb-16 md:h-70">
          <div className="relative flex h-full w-full origin-center scale-[0.55] items-center justify-center sm:scale-75 md:scale-100">
            <div className="absolute left-1/2 top-1/2 flex w-87.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center md:w-125">
              <motion.div
                className={cn(
                  "absolute w-full border-t-2 transition-colors duration-500",
                  isConnected
                    ? "border-status-success border-solid"
                    : "border-status-error border-dashed",
                )}
                initial={false}
                animate={{ opacity: isConnected ? 1 : 0.3 }}
              />

              <motion.div
                animate={{
                  rotate: isConnected ? 0 : 180,
                  scale: isConnected ? 1.1 : 1,
                  backgroundColor: isConnected
                    ? "var(--color-status-success)"
                    : "var(--color-status-error)",
                }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="z-20 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl"
              >
                {isConnected ? (
                  <Check size={28} strokeWidth={3.5} />
                ) : (
                  <X size={28} strokeWidth={3.5} />
                )}
              </motion.div>
            </div>

            <motion.div
              animate={{
                x: isConnected ? -125 : -220,
                rotate: isConnected ? 0 : -10,
                opacity: isConnected ? 1 : 0.4,
              }}
              transition={{ type: "spring", stiffness: 70, damping: 14 }}
              className="absolute z-10 flex flex-col items-center rounded-4xl border border-border bg-card p-4 shadow-xl"
            >
              <div className="mb-3 flex h-38 w-38 items-center justify-center overflow-hidden rounded-2xl bg-surface-muted">
                <UserCircle2 size={80} className="text-content-subtle" />
              </div>
              <span className="text-lg font-bold text-content-dark">{t("hr")}</span>
            </motion.div>

            <motion.div
              animate={{
                x: isConnected ? 125 : 220,
                rotate: isConnected ? 0 : 10,
                opacity: isConnected ? 1 : 0.4,
              }}
              transition={{ type: "spring", stiffness: 70, damping: 14 }}
              className="absolute z-10 flex flex-col items-center rounded-4xl border border-border bg-card p-4 shadow-xl"
            >
              <div className="mb-3 flex h-38 w-38 items-center justify-center overflow-hidden rounded-2xl bg-surface-muted">
                <Briefcase size={80} className="text-content-subtle" />
              </div>
              <span className="text-lg font-bold text-content-dark">{t("finance")}</span>
            </motion.div>
          </div>
        </div>

        <div className="flex w-full max-w-4xl flex-col gap-3 md:gap-5">
          <AnimatePresence mode="popLayout">
            {rows.map((row, index) => (
              <motion.div
                key={`${currentStateKey}-${row.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex w-full items-center justify-between"
              >
                <div
                  className={cn(
                    "flex-1 rounded-lg px-2 py-3 text-center text-[15px] font-bold transition-all duration-500 sm:px-4 md:rounded-xl md:px-8 md:py-5 md:text-start md:text-xl",
                    isConnected
                      ? "scale-100 border border-border bg-card text-content shadow-lg"
                      : "scale-95 border border-border/50 bg-transparent text-content-muted opacity-60",
                  )}
                >
                  {row.l}
                </div>

                <div className="mx-1 flex w-20 justify-center sm:mx-3 sm:w-24 md:mx-10 md:w-40">
                  <span
                    className={cn(
                      "rounded-md px-2 py-1 text-[10px] font-black tracking-wider transition-all duration-500 md:rounded-lg md:px-6 md:py-2 md:text-base md:tracking-widest",
                      isConnected
                        ? "border border-status-success/20 bg-status-success/10 text-status-success shadow-md"
                        : "border-b-2 border-dashed border-status-error/30 bg-transparent text-status-error",
                    )}
                  >
                    {row.c}
                  </span>
                </div>

                <div
                  className={cn(
                    "flex-1 rounded-lg px-2 py-3 text-center text-[15px] font-bold transition-all duration-500 sm:px-4 md:rounded-xl md:px-8 md:py-5 md:text-end md:text-xl",
                    isConnected
                      ? "scale-100 border border-border bg-card text-content shadow-lg"
                      : "scale-95 border border-border/50 bg-transparent text-content-muted opacity-60",
                  )}
                >
                  {row.r}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
