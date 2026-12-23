'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Lock } from 'lucide-react';
import type { PayrollStatus, IncentiveType } from '../types/payroll.types';
import { StatusBadge, type StatusTone } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Drawer as UIDrawer } from '@/components/ui/drawer';
import { EmptyState as UIEmptyState } from '@/components/ui/data-states';
import { Skeleton } from '@/components/ui/skeleton';

const payrollTone: Record<PayrollStatus, StatusTone> = {
    DRAFT: 'neutral',
    APPROVED: 'info',
    PAID: 'success',
};

export const PayrollStatusBadge = ({ status }: { status: PayrollStatus }) => {
    const t = useTranslations('payroll');
    return <StatusBadge tone={payrollTone[status]}>{t(`status.${status}`)}</StatusBadge>;
};

const incentiveTone: Record<IncentiveType, StatusTone> = {
    BONUS: 'success',
    COMMISSION: 'info',
    OVERTIME: 'warning',
    DEDUCTION: 'error',
    OTHER: 'neutral',
};

export const IncentiveTypeBadge = ({ type }: { type: IncentiveType }) => {
    const t = useTranslations('payroll');
    return <StatusBadge tone={incentiveTone[type]}>{t(`incentiveType.${type}`)}</StatusBadge>;
};

export const PayrollLockBanner = ({ status }: { status: PayrollStatus }) => {
    const t = useTranslations('payroll');
    if (status === 'DRAFT') return null;
    return (
        <Alert
            variant="warning"
            icon={<Lock className="h-4 w-4" />}
            className="mb-6 font-medium"
        >
            {t('shared.lockBanner')}
        </Alert>
    );
};

interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => Promise<void> | void;
    title: string;
    description: string;
    confirmLabel?: string;
    confirmVariant?: 'primary' | 'danger';
}

export const ConfirmModal = ({
    open,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel,
    confirmVariant = 'primary',
}: ConfirmModalProps) => {
    const t = useTranslations('payroll');
    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        setLoading(true);
        try {
            await onConfirm();
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={() => {
                if (!loading) onClose();
            }}
            title={title}
            description={description}
            size="sm"
            footer={
                <>
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        {t('shared.confirmModal.cancel')}
                    </Button>
                    <Button
                        variant={confirmVariant === 'danger' ? 'danger' : 'primary'}
                        onClick={handleConfirm}
                        loading={loading}
                    >
                        {loading
                            ? t('shared.confirmModal.processing')
                            : confirmLabel || t('shared.confirmModal.confirm')}
                    </Button>
                </>
            }
        />
    );
};

interface PayrollDrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Drawer = ({ open, onClose, title, children }: PayrollDrawerProps) => (
    <UIDrawer open={open} onClose={onClose} title={title}>
        {children}
    </UIDrawer>
);

export const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(amount);

export const MONTH_NAMES = [
    '', 'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const formatMonthYear = (month: number, year: number, t?: any) => {
    if (t) {
        return `${t(`months.${month}`)} ${year}`;
    }
    return `${MONTH_NAMES[month]} ${year}`;
};

export const PageHeader = ({
    title,
    subtitle,
    action,
}: {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
}) => (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
            <h1 className="text-title-xl font-bold tracking-tight text-content-dark">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-content-muted">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
    </div>
);

export const EmptyState = ({ message }: { message: string }) => (
    <UIEmptyState message={message} />
);

export const TableSkeleton = ({ rows = 5, cols = 6 }: { rows?: number; cols?: number }) => (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className="flex gap-4 border-b border-border px-5 py-4 last:border-b-0">
                {Array.from({ length: cols }).map((_, j) => (
                    <Skeleton key={j} className="h-4 flex-1" />
                ))}
            </div>
        ))}
    </div>
);

export const NetSalaryCell = ({ amount }: { amount: number }) => (
    <span className="font-bold text-primary-700">{formatCurrency(amount)}</span>
);
