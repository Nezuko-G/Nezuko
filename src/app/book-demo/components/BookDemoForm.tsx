"use client";

import { useTranslations } from "next-intl";
import { CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert } from "@/components/ui/alert";
import { Dialog } from "@/components/ui/dialog";
import { Container } from "@/components/marketing/section";
import { InterestKey } from "../types/book-demo.types";
import { useBookDemoForm } from "../hooks/useBookDemoForm";

export default function BookDemoForm() {
    const t = useTranslations("bookDemo");

    const EMPLOYEE_RANGES: { value: string; label: string }[] = [
        { value: "1-25", label: t("form.employees.range1") },
        { value: "26-100", label: t("form.employees.range2") },
        { value: "101-250", label: t("form.employees.range3") },
        { value: "250+", label: t("form.employees.range4") },
    ];

    const INTERESTS: { key: InterestKey | "all"; label: string }[] = [
        { key: "all", label: t("form.interests.all") },
        { key: "coreHR", label: t("form.interests.coreHR") },
        { key: "talent", label: t("form.interests.talent") },
        { key: "spend", label: t("form.interests.spend") },
    ];

    const {
        fullName,
        setFullName,
        email,
        setEmail,
        companyName,
        setCompanyName,
        jobTitle,
        setJobTitle,
        phone,
        setPhone,
        selectedRange,
        setSelectedRange,
        selectedInterests,
        toggleInterest,
        isLoading,
        error,
        success,
        setSuccess,
        handleSubmit,
    } = useBookDemoForm();

    return (
        <>
            <Dialog
                open={success}
                onClose={() => setSuccess(false)}
                size="sm"
                className="border-0"
            >
                <div className="flex flex-col items-center gap-4 py-2 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-50">
                        <CheckCircle className="h-8 w-8 text-success-600" />
                    </div>
                    <div className="space-y-1.5">
                        <h3 className="text-title-lg font-bold text-content-dark">
                            {t("success.title")}
                        </h3>
                        <p className="text-sm leading-relaxed text-content-muted">
                            {t("success.message")}
                        </p>
                    </div>
                    <Button
                        onClick={() => setSuccess(false)}
                        fullWidth
                        shape="pill"
                        className="mt-2"
                    >
                        {t("success.cta")}
                    </Button>
                </div>
            </Dialog>

            <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-secondary px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
                <div
                    aria-hidden="true"
                    className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -start-24 top-1/4 h-96 w-96 rounded-full bg-primary-500/15 blur-[140px]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-24 bottom-0 h-80 w-80 rounded-full bg-primary-500/10 blur-[130px]"
                />

                <Container size="lg" className="relative z-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
                        {/* Hero — desktop */}
                        <div className="hidden flex-col space-y-6 text-white lg:flex">
                            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-400/20 bg-primary-400/10 px-3 py-1 text-overline uppercase text-primary-300">
                                Book a demo
                            </span>
                            <h1 className="text-display-md font-extrabold leading-tight tracking-tight xl:text-display-lg">
                                {t("hero.titleLine1")} <br />
                                {t("hero.titleLine2")} <br />
                                <span className="text-gradient-primary">{t("hero.titleLine3")}</span>
                            </h1>
                            <p className="max-w-sm text-body-lg text-white/55">{t("hero.subtitle")}</p>
                            <ul className="space-y-3 pt-2">
                                {(["feature1", "feature2", "feature3"] as const).map((f) => (
                                    <li key={f} className="flex items-center gap-3 text-sm font-medium text-white/80">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary-400/40 bg-primary-400/10">
                                            <svg className="h-3 w-3 text-primary-300" fill="none" viewBox="0 0 12 12">
                                                <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                        {t(`hero.features.${f}`)}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Hero — mobile */}
                        <div className="space-y-3 text-center text-white lg:hidden">
                            <h1 className="text-display-sm font-extrabold leading-tight tracking-tight sm:text-display-md">
                                {t("hero.titleLine1")} {t("hero.titleLine2")}{" "}
                                <span className="text-primary-300">{t("hero.titleLine3")}</span>
                            </h1>
                            <p className="mx-auto max-w-sm text-sm text-white/55 sm:text-base">{t("hero.subtitle")}</p>
                        </div>

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="w-full space-y-5 rounded-2xl border border-white/10 bg-card p-5 shadow-2xl sm:space-y-6 sm:rounded-3xl sm:p-7 lg:p-8"
                        >
                            <div>
                                <h2 className="text-title-lg font-bold text-content-dark">{t("form.title")}</h2>
                                <p className="mt-1 text-xs text-content-muted sm:text-sm">
                                    {t("form.careersPrompt")}{" "}
                                    <a
                                        href="https://nezuko-portal.vercel.app"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-primary-700 underline underline-offset-2 transition-colors hover:text-primary-800"
                                    >
                                        {t("form.careersLink")}
                                    </a>{" "}
                                    {t("form.careersInstead")}
                                </p>
                            </div>

                            {error && <Alert variant="error">{error}</Alert>}

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                                <Input
                                    aria-label={t("form.fields.fullName")}
                                    placeholder={t("form.fields.fullName")}
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                                <Input
                                    aria-label={t("form.fields.email")}
                                    placeholder={t("form.fields.email")}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                />
                                <Input
                                    aria-label={t("form.fields.companyName")}
                                    placeholder={t("form.fields.companyName")}
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                />
                                <Input
                                    aria-label={t("form.fields.jobTitle")}
                                    placeholder={t("form.fields.jobTitle")}
                                    value={jobTitle}
                                    onChange={(e) => setJobTitle(e.target.value)}
                                />
                            </div>

                            <Input
                                aria-label={t("form.fields.phone")}
                                type="tel"
                                placeholder={t("form.fields.phone")}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />

                            <div className="space-y-2">
                                <Label className="mb-0 text-content-muted">
                                    {t("form.employees.label")}
                                </Label>
                                <div className="flex flex-wrap gap-2">
                                    {EMPLOYEE_RANGES.map(({ value, label }) => (
                                        <button
                                            type="button"
                                            key={value}
                                            onClick={() => setSelectedRange(value)}
                                            aria-pressed={selectedRange === value}
                                            className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                                selectedRange === value
                                                    ? "border-primary-500 bg-primary-500 text-secondary shadow-brand-sm"
                                                    : "border-border bg-surface-muted text-content-muted hover:border-primary-300 hover:text-content-dark"
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="mb-0 text-content-muted">
                                    {t("form.interests.label")}
                                </Label>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:flex sm:flex-wrap">
                                    {INTERESTS.map(({ key, label }) => (
                                        <Checkbox
                                            key={key}
                                            checked={selectedInterests.has(key)}
                                            onChange={() => toggleInterest(key)}
                                            label={<span className="text-sm text-content">{label}</span>}
                                        />
                                    ))}
                                </div>
                            </div>

                            <Button
                                type="submit"
                                loading={isLoading}
                                fullWidth
                                shape="pill"
                                size="lg"
                                className="font-bold uppercase tracking-wide"
                            >
                                {isLoading ? t("form.submitting") : t("form.submit")}
                            </Button>

                            <p className="text-center text-xs text-content-subtle">
                                {t("form.privacyText")}{" "}
                                <a href="#" className="underline underline-offset-2 transition-colors hover:text-primary-700">
                                    {t("form.termsLink")}
                                </a>
                            </p>
                        </form>
                    </div>
                </Container>
            </section>
        </>
    );
}
