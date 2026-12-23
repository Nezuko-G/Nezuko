"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  useAttendanceSettings,
  useUpdateAttendanceSettings,
} from "../hooks/useCompany";
import type { UpdateAttendanceSettingsRequest } from "../types/company.dto";
import { useAuthStore } from "@/hooks/useAuthStore";
import { Button } from "@/components/ui/button";
import Toggle from "@/components/ui/toggle";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

const EDIT_ROLES = ["HR_ADMIN"];

const DEFAULTS = {
  workDayStart: "09:00",
  workDayEnd: "17:00",
  workingDays: [0, 1, 2, 3, 4] as number[],
  lateGraceMinutes: 15,
  earlyLeaveGrace: 10,
  overtimeThreshold: 30,
  roundingEnabled: false,
  roundingMinutes: 15,
  requireBiometric: false,
  geofenceEnabled: false,
  locationAttendanceEnabled: false,
  requireLocation: false,
  geofenceLat: 0,
  geofenceLng: 0,
  geofenceRadiusM: 500,
};

type FormState = typeof DEFAULTS;
type FormKey = keyof FormState;

type NumberField = { key: FormKey; labelKey: string; min?: number; max?: number };
type GeoField = { key: FormKey; labelKey: string; min?: number; step?: string };

const graceFields: NumberField[] = [
  { key: "lateGraceMinutes", labelKey: "lateGraceMinutes", min: 0, max: 120 },
  { key: "earlyLeaveGrace", labelKey: "earlyLeaveGrace", min: 0, max: 120 },
  { key: "overtimeThreshold", labelKey: "overtimeThreshold", min: 0 },
];

const geofenceFields: GeoField[] = [
  { key: "geofenceLat", labelKey: "geofenceLat", step: "any" },
  { key: "geofenceLng", labelKey: "geofenceLng", step: "any" },
  { key: "geofenceRadiusM", labelKey: "geofenceRadiusM", min: 1 },
];

function mergeWithDefaults(api: { [K in FormKey]?: FormState[K] | null }): FormState {
  const out = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS) as FormKey[]) {
    if (api[key] != null) out[key] = api[key] as never;
  }
  return out;
}

export default function AttendanceSettingsForm() {
  const t = useTranslations("company.attendanceSettings");
  const { data, isLoading } = useAttendanceSettings();
  const updateMutation = useUpdateAttendanceSettings();
  const { role } = useAuthStore();
  const canEdit = EDIT_ROLES.includes(role);

  const [form, setForm] = useState<FormState>(DEFAULTS);
  const [initialized, setInitialized] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  if (data && !initialized) {
    setForm(mergeWithDefaults(data.data));
    setInitialized(true);
  }

  const update = <K extends FormKey>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleDay = (day: number) => {
    const next = form.workingDays.includes(day)
      ? form.workingDays.filter((d) => d !== day)
      : [...form.workingDays, day];
    update("workingDays", next as FormState["workingDays"]);
  };

  const getCurrentPosition = () => {
    if (!navigator.geolocation) {
      setGeoError(t("geoErrors.unsupported"));
      return;
    }
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        update("geofenceLat", pos.coords.latitude);
        update("geofenceLng", pos.coords.longitude);
        setGeoLoading(false);
      },
      (err) => {
        setGeoLoading(false);
        const map: Record<number, string> = {
          [err.PERMISSION_DENIED]: t("geoErrors.denied"),
          [err.POSITION_UNAVAILABLE]: t("geoErrors.unavailable"),
          [err.TIMEOUT]: t("geoErrors.timeout"),
        };
        setGeoError(map[err.code] ?? t("geoErrors.unavailable"));
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    );
  };

  const resetToDefaults = () => setForm({ ...DEFAULTS });

  const handleSave = () => {
    const payload: UpdateAttendanceSettingsRequest = {
      workDayStart: form.workDayStart,
      workDayEnd: form.workDayEnd,
      workingDays: form.workingDays,
      lateGraceMinutes: form.lateGraceMinutes,
      earlyLeaveGrace: form.earlyLeaveGrace,
      overtimeThreshold: form.overtimeThreshold,
      roundingEnabled: form.roundingEnabled,
      requireBiometric: form.requireBiometric,
      geofenceEnabled: form.geofenceEnabled,
    };

    if (form.roundingEnabled) {
      payload.roundingMinutes = form.roundingMinutes;
    }

    payload.locationAttendanceEnabled = form.locationAttendanceEnabled;
    payload.requireLocation = form.requireLocation;

    if (form.geofenceEnabled) {
      payload.geofenceLat = form.geofenceLat;
      payload.geofenceLng = form.geofenceLng;
      payload.geofenceRadiusM = form.geofenceRadiusM;
    }

    updateMutation.mutate(payload);
  };

  if (isLoading) {
    return <div className="p-6 text-content-muted">{t("states.loading")}</div>;
  }

  return (
    <div className="space-y-8">
      {/* ── Work Schedule ── */}
      <Card className="p-5 sm:p-6">
        <h3 className="mb-4 text-title-sm font-semibold text-content-dark">
          {t("sections.workSchedule")}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field label={t("fields.workDayStart")}>
            <Input
              type="time"
              value={form.workDayStart}
              onChange={(e) => update("workDayStart", e.target.value)}
              disabled={!canEdit}
            />
          </Field>
          <Field label={t("fields.workDayEnd")}>
            <Input
              type="time"
              value={form.workDayEnd}
              onChange={(e) => update("workDayEnd", e.target.value)}
              disabled={!canEdit}
            />
          </Field>
        </div>
      </Card>

      {/* ── Working Days ── */}
      <Card className="p-5 sm:p-6">
        <h3 className="mb-4 text-title-sm font-semibold text-content-dark">
          {t("sections.workingDays")}
        </h3>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const active = form.workingDays.includes(i);
            return (
              <button
                key={i}
                type="button"
                disabled={!canEdit}
                aria-pressed={active}
                onClick={() => toggleDay(i)}
                className={cn(
                  "h-10 w-10 rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40",
                  active
                    ? "bg-primary-500 text-secondary shadow-brand-sm"
                    : "bg-surface-muted text-content-muted hover:bg-neutral-200 hover:text-content-dark",
                  "disabled:cursor-not-allowed disabled:opacity-50",
                )}
              >
                {t(`days.${i}`)}
              </button>
            );
          })}
        </div>
      </Card>

      {/* ── Grace Periods ── */}
      <Card className="p-5 sm:p-6">
        <h3 className="mb-4 text-title-sm font-semibold text-content-dark">
          {t("sections.gracePeriods")}
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {graceFields.map(({ key, labelKey, min, max }) => (
            <Field key={key} label={t(`fields.${labelKey}`)}>
              <Input
                type="number"
                min={min}
                max={max}
                value={form[key] as number}
                onChange={(e) => update(key, Number(e.target.value))}
                disabled={!canEdit}
              />
            </Field>
          ))}
        </div>
      </Card>

      {/* ── Rounding ── */}
      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-title-sm font-semibold text-content-dark">
            {t("sections.rounding")}
          </h3>
          <Toggle
            checked={form.roundingEnabled}
            onChange={(v) => update("roundingEnabled", v)}
            disabled={!canEdit}
            label={t("sections.rounding")}
          />
        </div>
        {form.roundingEnabled && (
          <Field label={t("fields.roundingInterval")} className="max-w-xs">
            <Select
              value={form.roundingMinutes}
              onChange={(e) => update("roundingMinutes", Number(e.target.value) as FormState["roundingMinutes"])}
              disabled={!canEdit}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={30}>30</option>
            </Select>
          </Field>
        )}
      </Card>

      {/* ── Biometric ── */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-title-sm font-semibold text-content-dark">
            {t("sections.biometric")}
          </h3>
          <Toggle
            checked={form.requireBiometric}
            onChange={(v) => update("requireBiometric", v)}
            disabled={!canEdit}
            label={t("sections.biometric")}
          />
        </div>
      </Card>

      {/* ── Location Attendance ── */}
      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-title-sm font-semibold text-content-dark">
            {t("sections.locationAttendance")}
          </h3>
          <Toggle
            checked={form.locationAttendanceEnabled}
            onChange={(v) => update("locationAttendanceEnabled", v)}
            disabled={!canEdit}
            label={t("sections.locationAttendance")}
          />
        </div>
        {form.locationAttendanceEnabled && (
          <div className="flex items-center justify-between border-t border-border pt-3">
            <label className="text-sm text-content">{t("fields.requireLocation")}</label>
            <Toggle
              checked={form.requireLocation}
              onChange={(v) => update("requireLocation", v)}
              disabled={!canEdit}
              label={t("fields.requireLocation")}
            />
          </div>
        )}
      </Card>

      {/* ── Geofence ── */}
      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-title-sm font-semibold text-content-dark">
            {t("sections.geofence")}
          </h3>
          <Toggle
            checked={form.geofenceEnabled}
            onChange={(v) => update("geofenceEnabled", v)}
            disabled={!canEdit}
            label={t("sections.geofence")}
          />
        </div>
        {form.geofenceEnabled && (
          <>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!canEdit || geoLoading}
                loading={geoLoading}
                onClick={getCurrentPosition}
                leftIcon={<MapPin size={14} />}
              >
                {t("buttons.getLocation")}
              </Button>
            </div>
            {geoError && (
              <Alert variant="error" className="mb-4">
                {geoError}
              </Alert>
            )}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {geofenceFields.map(({ key, labelKey, min, step }) => (
                <Field key={key} label={t(`fields.${labelKey}`)}>
                  <Input
                    type="number"
                    step={step}
                    min={min}
                    value={form[key] as number}
                    onChange={(e) => update(key, Number(e.target.value))}
                    disabled={!canEdit}
                  />
                </Field>
              ))}
            </div>
          </>
        )}
      </Card>

      {canEdit && (
        <div className="flex items-center justify-between">
          <Button type="button" variant="outline" onClick={resetToDefaults}>
            {t("buttons.reset")}
          </Button>
          <Button onClick={handleSave} loading={updateMutation.isPending}>
            {updateMutation.isPending ? t("buttons.saving") : t("buttons.save")}
          </Button>
        </div>
      )}
    </div>
  );
}
