import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function TableSkeleton({
  columns,
  rows = 5,
}: {
  columns: { key: string; label: string }[];
  rows?: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-muted/70">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-3.5 text-start text-overline uppercase text-content-muted"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-4">
                  <Skeleton
                    className="h-4"
                    style={{ width: col.key === "actions" ? "4rem" : "6rem" }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  retryLabel = "Try again",
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-2xl border border-error-200 bg-error-50 px-6 py-10 text-center"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-error-100">
        <AlertCircle className="h-5 w-5 text-error-600" />
      </span>
      <p className="max-w-md text-sm font-medium text-error-700">{message}</p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          leftIcon={<RefreshCw className="h-4 w-4" />}
          className="border-error-300 bg-card text-error-700 hover:border-error-400 hover:bg-error-50 hover:text-error-800"
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export function EmptyState({
  message,
  title,
  className,
}: {
  message: string;
  title?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 py-14 text-center",
        className,
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface-muted">
        <Inbox className="h-5 w-5 text-content-subtle" />
      </span>
      {title && (
        <p className="text-sm font-semibold text-content-dark">{title}</p>
      )}
      <p className="max-w-sm text-sm text-content-muted">{message}</p>
    </div>
  );
}

export function SpinnerIndicator({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span
      role="status"
      aria-label="Loading"
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-primary-200 border-t-primary-500"
    />
  );
}
