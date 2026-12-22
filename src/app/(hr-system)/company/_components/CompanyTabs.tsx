"use client";

import { useTranslations } from "next-intl";
import { Tabs } from "@/components/ui/tabs";

type Tab = "info" | "general" | "attendance";

const TAB_KEYS: Tab[] = ["info", "general", "attendance"];

export default function CompanyTabs({
  activeTab,
  onChange,
}: {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}) {
  const t = useTranslations("company.tabs");

  return (
    <Tabs<Tab>
      items={TAB_KEYS.map((key) => ({ value: key, label: t(key) }))}
      value={activeTab}
      onChange={onChange}
      variant="underline"
      ariaLabel={t("info")}
      className="mb-6"
    />
  );
}
