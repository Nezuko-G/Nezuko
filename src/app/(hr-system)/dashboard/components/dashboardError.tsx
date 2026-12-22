"use client";

import { ErrorState } from "@/components/ui/data-states";

export default function DashboardError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <ErrorState message={message} onRetry={onRetry} />
    </div>
  );
}
