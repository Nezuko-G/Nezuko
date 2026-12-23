"use client";

import { useTranslations } from "next-intl";
import type { TimesheetStatus } from "@/app/(hr-system)/timesheets/types/timesheet.dto";
import { StatusBadge, type StatusTone } from "@/components/ui/badge";

interface Props {
  status: TimesheetStatus;
}

const toneMap: Record<TimesheetStatus, StatusTone> = {
  DRAFT: "neutral",
  SUBMITTED: "info",
  APPROVED: "success",
  REJECTED: "error",
};

export function TimesheetStatusBadge({ status }: Props) {
  const t = useTranslations("timesheet.status");

  return (
    <StatusBadge tone={toneMap[status]} size="sm">
      {t(status)}
    </StatusBadge>
  );
}
