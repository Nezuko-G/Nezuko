"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Eye, Pencil, UserX, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEmployees } from "../hooks/useEmployees";
import { useDepartments } from "@/app/(hr-system)/departments/hooks/useDepartments";
import { Pagination } from "@/app/(hr-system)/_components/Pagination";
import type { EmployeeSummary } from "../types/employees.dto";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge, StatusBadge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/ui/data-states";

interface Props {
  onAddClick: () => void;
  onTerminate: (employee: EmployeeSummary) => void;
}

export default function EmployeeTable({ onAddClick, onTerminate }: Props) {
  const t = useTranslations("employees");
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { data: employeesData, isLoading } = useEmployees({
    page,
    limit,
    search,
    departmentId,
    status,
  });

  const { data: departmentsData } = useDepartments({});

  const employees = employeesData?.data?.employees ?? [];
  const departments = departmentsData?.data ?? [];
  const totalPages = employeesData?.data?.meta?.totalPages ?? 1;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDepartmentId(e.target.value);
    setPage(1);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(e.target.value);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-title-xl font-extrabold tracking-tight text-content-dark">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-content-muted">{t("subtitle")}</p>
        </div>

        <Button onClick={onAddClick} leftIcon={<Plus className="h-4 w-4" />}>
          {t("addEmployee")}
        </Button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <Input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={handleSearchChange}
            leadingIcon={<Search />}
            aria-label={t("searchPlaceholder")}
          />
        </div>
        <div className="sm:w-52">
          <Select
            value={departmentId}
            onChange={handleDepartmentChange}
            aria-label={t("table.department")}
          >
            <option value="">{t("allDepartments")}</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:w-44">
          <Select
            value={status}
            onChange={handleStatusChange}
            aria-label={t("table.status")}
          >
            <option value="">{t("allStatuses")}</option>
            <option value="ACTIVE">{t("status.active")}</option>
            <option value="TERMINATED">{t("status.terminated")}</option>
          </Select>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton
          rows={limit}
          columns={[
            { key: "employee", label: t("table.employee") },
            { key: "code", label: t("table.code") },
            { key: "department", label: t("table.department") },
            { key: "hireDate", label: t("table.hireDate") },
            { key: "status", label: t("table.status") },
            { key: "actions", label: t("table.actions") },
          ]}
        />
      ) : (
        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>{t("table.employee")}</TableHead>
                <TableHead>{t("table.code")}</TableHead>
                <TableHead>{t("table.department")}</TableHead>
                <TableHead>{t("table.hireDate")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
                <TableHead className="text-end">{t("table.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-16 text-center text-content-muted">
                    {t("noResults")}
                  </TableCell>
                </TableRow>
              ) : (
                employees.map((emp) => {
                  const isTerminated = emp.status === "TERMINATED";
                  return (
                    <TableRow
                      key={emp.id}
                      className={cn(isTerminated && "opacity-55")}
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar
                            name={`${emp.firstName} ${emp.lastName}`}
                            size="sm"
                          />
                          <div>
                            <p className="font-semibold text-content-dark">
                              {emp.firstName} {emp.lastName}
                            </p>
                            <p className="text-xs text-content-muted">
                              {emp.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-xs text-content-muted">
                          {emp.employeeCode}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="primary" pill={false}>
                          {emp.department?.name ?? "—"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-content-muted">
                        {emp.hireDate && !isNaN(new Date(emp.hireDate).getTime())
                          ? mounted
                            ? new Date(emp.hireDate).toLocaleDateString()
                            : new Date(emp.hireDate).toISOString().split("T")[0]
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge
                          tone={isTerminated ? "error" : "success"}
                          size="sm"
                        >
                          {t(`status.${emp.status.toLowerCase()}`)}
                        </StatusBadge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => router.push(`/employees/${emp.id}`)}
                            title={t("actions.view")}
                            aria-label={t("actions.view")}
                          >
                            <Eye size={15} />
                          </Button>
                          {!isTerminated && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => router.push(`/employees/${emp.id}`)}
                                title={t("actions.edit")}
                                aria-label={t("actions.edit")}
                              >
                                <Pencil size={15} />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => onTerminate(emp)}
                                title={t("actions.terminate")}
                                aria-label={t("actions.terminate")}
                                className="hover:bg-error-50 hover:text-error-600"
                              >
                                <UserX size={15} />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!isLoading && employees.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          label={t("pagination", { current: page, total: totalPages })}
        />
      )}
    </div>
  );
}
