"use client";

import { useTranslations } from "next-intl";
import type { LeaveRequest } from "@/app/(hr-system)/leave/types/leave.dto";
import { StatusBadge, type StatusTone } from "@/components/ui/badge";

interface Props {
  status: LeaveRequest["status"];
}

const toneMap: Record<LeaveRequest["status"], StatusTone> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "error",
  CANCELLED: "neutral",
};

export function LeaveStatusBadge({ status }: Props) {
  const t = useTranslations("leave.statusBadge");

  const labels = {
    PENDING: t("pending"),
    APPROVED: t("approved"),
    REJECTED: t("rejected"),
    CANCELLED: t("cancelled"),
  };

  return (
    <StatusBadge tone={toneMap[status]} size="sm">
      {labels[status]}
    </StatusBadge>
  );
}
