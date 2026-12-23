"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useCompanyInfo, useUpdateCompanyInfo, useUploadLogo, useDeleteLogo } from "../hooks/useCompany";
import { useAuthStore } from "@/hooks/useAuthStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import CompanyLogoSection from "./CompanyLogoSection";

const EDIT_ROLES = ["HR_ADMIN"];

type FieldConfig = {
  key: string;
  required?: boolean;
  spanFull?: boolean;
};

const generalFields: FieldConfig[] = [
  { key: "name", required: true },
  { key: "industry" },
  { key: "phone" },
  { key: "website" },
];

const locationFields: FieldConfig[] = [
  { key: "country" },
  { key: "city" },
  { key: "address", spanFull: true },
];

const legalFields: FieldConfig[] = [
  { key: "taxNumber" },
  { key: "commercialReg" },
  { key: "currency" },
  { key: "timezone" },
];

const sections: { titleKey: string; fields: FieldConfig[] }[] = [
  { titleKey: "general", fields: generalFields },
  { titleKey: "location", fields: locationFields },
  { titleKey: "legal", fields: legalFields },
];

export default function CompanyInfoForm() {
  const t = useTranslations("company.info");
  const { data, isLoading } = useCompanyInfo();
  const updateMutation = useUpdateCompanyInfo();
  const uploadLogoMutation = useUploadLogo();
  const deleteLogoMutation = useDeleteLogo();
  const { role } = useAuthStore();
  const canEdit = EDIT_ROLES.includes(role);

  const [form, setForm] = useState<Record<string, string>>({});
  const [initialized, setInitialized] = useState(false);

  if (data && !initialized) {
    const info = data.data;
    setForm({
      name: info.name ?? "",
      industry: info.industry ?? "",
      country: info.country ?? "",
      city: info.city ?? "",
      address: info.address ?? "",
      phone: info.phone ?? "",
      website: info.website ?? "",
      taxNumber: info.taxNumber ?? "",
      commercialReg: info.commercialReg ?? "",
      currency: info.currency ?? "",
      timezone: info.timezone ?? "",
    });
    setInitialized(true);
  }

  const changed = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const patch: Record<string, string> = {};
    if (data) {
      const original = data.data;
      for (const key of Object.keys(form)) {
        const k = key as keyof typeof form;
        if (form[k] !== (original[k as keyof typeof original] ?? "")) {
          patch[k] = form[k];
        }
      }
    }
    if (Object.keys(patch).length > 0) {
      updateMutation.mutate(patch);
    }
  };

  if (isLoading) {
    return <div className="p-6 text-content-muted">{t("states.loading")}</div>;
  }

  return (
    <div className="space-y-8">
      <CompanyLogoSection
        logoUrl={data?.data.logoUrl ?? null}
        companyName={data?.data.name ?? ""}
        canEdit={canEdit}
        isUploading={uploadLogoMutation.isPending}
        isRemoving={deleteLogoMutation.isPending}
        onUpload={(file) => uploadLogoMutation.mutate(file)}
        onRemove={() => deleteLogoMutation.mutate()}
      />

      {sections.map(({ titleKey, fields }) => (
        <Card key={titleKey} className="p-5 sm:p-6">
          <h3 className="mb-4 text-title-sm font-semibold text-content-dark">
            {t(`sections.${titleKey}`)}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {fields.map(({ key, required, spanFull }) => (
              <Field
                key={key}
                label={t(`fields.${key}`)}
                required={required}
                className={spanFull ? "md:col-span-2" : undefined}
              >
                <Input
                  value={form[key] ?? ""}
                  onChange={(e) => changed(key, e.target.value)}
                  disabled={!canEdit}
                />
              </Field>
            ))}
          </div>
        </Card>
      ))}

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
