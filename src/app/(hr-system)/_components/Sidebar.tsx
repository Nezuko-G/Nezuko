"use client";
import { useTranslations } from "next-intl";
import {
  Users,
  Package,
  ShieldAlert,
  Folder,
  Clock,
  CalendarDays,
  FilePieChart,
  Network,
  Building2,
  FileText,
  Briefcase,
  Wallet,
  Gift,
  CheckSquare,
  AlertTriangle,
  LucideIcon
} from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useAuthStore, UserRole } from "@/hooks/useAuthStore";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const t = useTranslations("dashboard.sidebar");
  const pathname = usePathname();
  const { role } = useAuthStore();

  const menuItems: {
    icon: LucideIcon;
    label: string;
    href: string;
    allowedRoles?: UserRole[];
  }[] = [
    { icon: Users,        label: t("employees"),    href: "/employees",         allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: Briefcase,    label: t("jobs"),         href: "/jobs",              allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: Package,      label: t("assets"),       href: "/asset",             allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: ShieldAlert,  label: t("insurance"),    href: "/insurance",         allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: Folder,       label: t("projects"),     href: "/projects",          allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: CheckSquare,  label: t("myTasks"),      href: "/tasks/me",          allowedRoles: ["HR_ADMIN","EMPLOYEE"] },
    { icon: AlertTriangle,label: t("overdueReport"),href: "/tasks/report/overdue",allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: Clock,        label: t("attendance"),   href: "/attendance",        allowedRoles: ["EMPLOYEE"] },
    { icon: FileText,     label: t("timesheets"),   href: "/timesheets" ,       allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: CalendarDays, label: t("leave"),        href: "/leave" },
    { icon: Wallet,       label: t("payroll"),      href: "/payroll/runs",      allowedRoles: ["HR_ADMIN", "TENANT_OWNER"] },
    { icon: Gift,         label: t("incentives"),   href: "/payroll/incentives",allowedRoles: ["HR_ADMIN", "TENANT_OWNER"] },
    { icon: FilePieChart, label: t("reports"),      href: "/reports",           allowedRoles: ["HR_ADMIN", "MANAGER", "TENANT_OWNER"] },
    { icon: Network,      label: t("departments"),  href: "/departments" },
    { icon: Building2,    label: t("company"),      href: "/company" },
  ];

  const visibleItems = menuItems.filter(
    (item) => !item.allowedRoles || item.allowedRoles.includes(role),
  );

  return (
    <aside className="sticky top-0 z-20 flex min-h-screen w-16 shrink-0 flex-col items-center gap-5 border-e border-white/5 bg-secondary py-5 md:w-20 md:py-6">
      <Link
        href={role === "EMPLOYEE" ? "/profile" : "/dashboard"}
        aria-label="Nezuko home"
        className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 shadow-brand-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
      >
        <span className="text-xl font-black text-secondary">N</span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="flex w-full flex-1 flex-col gap-2 overflow-y-auto px-2.5 md:px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Tooltip key={item.href} content={item.label} side="end">
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex w-full items-center justify-center rounded-xl p-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300/60",
                  isActive
                    ? "bg-primary-500 text-secondary shadow-brand-sm"
                    : "text-white/50 hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon size={21} strokeWidth={1.75} />
              </Link>
            </Tooltip>
          );
        })}
      </nav>
    </aside>
  );
}
