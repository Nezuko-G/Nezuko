"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useGeneralSettings, useUpdateGeneralSettings } from "../hooks/useCompany";
import type { UpdateGeneralSettingsRequest } from "../types/company.dto";
import { useAuthStore } from "@/hooks/useAuthStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { SegmentedControl } from "@/components/ui/tabs";

const EDIT_ROLES = ["HR_ADMIN"];

export default function GeneralSettingsForm() {
  const t = useTranslations("company.generalSettings");
  const { data, isLoading } = useGeneralSettings();
  const updateMutation = useUpdateGeneralSettings();
  const { role } = useAuthStore();
  const canEdit = EDIT_ROLES.includes(role);

  const [language, setLanguage] = useState<"ar" | "en">("ar");
  const [dateFormat, setDateFormat] = useState<"DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD">("DD/MM/YYYY");
  const [fiscalYearStart, setFiscalYearStart] = useState(1);
  const [initialized, setInitialized] = useState(false);

  if (data && !initialized) {
    setLanguage(data.data.language);
    setDateFormat(data.data.dateFormat);
    setFiscalYearStart(data.data.fiscalYearStart);
    setInitialized(true);
  }

  const handleSave = () => {
    updateMutation.mutate({ language, dateFormat, fiscalYearStart } satisfies UpdateGeneralSettingsRequest);
  };

  if (isLoading) {
    return <div className="p-6 text-content-muted">{t("states.loading")}</div>;
  }

  const fyStart = new Date(2024, fiscalYearStart - 1, 1);
  const fyEnd = new Date(2025, fiscalYearStart - 1, 0);
  const fyStartLabel = fyStart.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const fyEndLabel = fyEnd.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="space-y-8">
      <Card className="space-y-6 p-5 sm:p-6">
        <h3 className="text-title-sm font-semibold text-content-dark">{t("sectionTitle")}</h3>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-content-dark">{t("fields.language")}</p>
          <SegmentedControl
            options={[
              { value: "ar", label: t("languages.ar") },
              { value: "en", label: t("languages.en") },
            ]}
            value={language}
            onChange={setLanguage}
            disabled={!canEdit}
            ariaLabel={t("fields.language")}
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-content-dark">{t("fields.dateFormat")}</p>
          <SegmentedControl
            options={[
              { value: "DD/MM/YYYY", label: t("dateFormats.DD/MM/YYYY") },
              { value: "MM/DD/YYYY", label: t("dateFormats.MM/DD/YYYY") },
              { value: "YYYY-MM-DD", label: t("dateFormats.YYYY-MM-DD") },
            ]}
            value={dateFormat}
            onChange={setDateFormat}
            disabled={!canEdit}
            ariaLabel={t("fields.dateFormat")}
          />
        </div>

        <Field
          label={t("fields.fiscalYearStart")}
          hint={t("fiscalYearHint", { start: fyStartLabel, end: fyEndLabel })}
          className="max-w-xs"
        >
          <Select
            value={fiscalYearStart}
            onChange={(e) => setFiscalYearStart(Number(e.target.value))}
            disabled={!canEdit}
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{t(`months.${n}`)}</option>
            ))}
          </Select>
        </Field>
      </Card>

      {canEdit && (
        <div className="flex justify-end">
          <Button onClick={handleSave} loading={updateMutation.isPending}>
            {updateMutation.isPending ? t("buttons.saving") : t("buttons.save")}
          </Button>
        </div>
      )}
    </div>
  );
}
