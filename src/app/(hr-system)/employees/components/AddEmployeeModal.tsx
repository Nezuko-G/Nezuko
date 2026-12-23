"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Info } from "lucide-react";
import { useCreateEmployee } from "../hooks/useEmployees";
import { useDepartments } from "@/app/(hr-system)/departments/hooks/useDepartments";
import type { CreateEmployeeRequest } from "../types/employees.dto";
import { Dialog } from "@/components/ui/dialog";
import { Alert } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface Props {
    open: boolean;
    onClose: () => void;
}

const today = new Date().toISOString().split("T")[0];

export default function AddEmployeeModal({ open, onClose }: Props) {
    const t = useTranslations("employees.addModal");
    const { mutateAsync: createEmployee, isPending } = useCreateEmployee();
    const { data: departmentsData } = useDepartments({});
    const departments = departmentsData?.data ?? [];

    const [emailError, setEmailError] = useState("");
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        jobTitle: "",
        departmentId: "",
        hireDate: "",
        gender: "" as "MALE" | "FEMALE" | "",
        dateOfBirth: "",
        phone: "",
    });

    const set = (k: string, v: string) => {
        setForm((f) => ({ ...f, [k]: v }));
        if (k === "email") setEmailError("");
    };

    const resetForm = () => setForm({
        firstName: "",
        lastName: "",
        email: "",
        jobTitle: "",
        departmentId: "",
        hireDate: "",
        gender: "",
        dateOfBirth: "",
        phone: "",
    });

    const handleSubmit = async () => {
        if (!form.email) {
            setEmailError(t("errors.emailRequired"));
            return;
        }
        if (!form.gender) return;
        if (!form.departmentId) return;

        const payload: CreateEmployeeRequest = {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            jobTitle: form.jobTitle,
            hireDate: form.hireDate,
            gender: form.gender,
            dateOfBirth: form.dateOfBirth,
            phone: form.phone,
            departmentId: form.departmentId,
        };
        await createEmployee(payload);
        resetForm();
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            title={t("title")}
            size="md"
            footer={
                <>
                    <Button variant="ghost" onClick={onClose}>
                        {t("cancel")}
                    </Button>
                    <Button onClick={handleSubmit} loading={isPending}>
                        {isPending ? t("saving") : t("save")}
                    </Button>
                </>
            }
        >
            <div className="flex flex-col gap-4">
                <Alert variant="info" icon={<Info className="h-4 w-4" />}>
                    {t("passwordBanner")}
                </Alert>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label={t("fields.firstName")}>
                        <Input value={form.firstName} onChange={(e) => set("firstName", e.target.value)} />
                    </Field>
                    <Field label={t("fields.lastName")}>
                        <Input value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
                    </Field>
                </div>

                <Field label={t("fields.email")} error={emailError}>
                    <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        error={Boolean(emailError)}
                    />
                </Field>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label={t("fields.jobTitle")}>
                        <Input value={form.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} />
                    </Field>
                    <Field label={t("fields.phone")}>
                        <Input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                    </Field>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label={t("fields.department")}>
                        <Select value={form.departmentId} onChange={(e) => set("departmentId", e.target.value)}>
                            <option value="" />
                            {departments.map((d) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </Select>
                    </Field>
                    <Field label={t("fields.gender")}>
                        <Select value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                            <option value="" />
                            <option value="MALE">{t("gender.male")}</option>
                            <option value="FEMALE">{t("gender.female")}</option>
                        </Select>
                    </Field>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label={t("fields.hireDate")}>
                        <Input type="date" max={today} value={form.hireDate} onChange={(e) => set("hireDate", e.target.value)} />
                    </Field>
                    <Field label={t("fields.dateOfBirth")}>
                        <Input type="date" max={today} value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
                    </Field>
                </div>
            </div>
        </Dialog>
    );
}
