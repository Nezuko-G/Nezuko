"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

type Props = {
  logoUrl: string | null;
  companyName: string;
  canEdit: boolean;
  isUploading: boolean;
  isRemoving: boolean;
  onUpload: (file: File) => void;
  onRemove: () => void;
};

export default function CompanyLogoSection({
  logoUrl,
  companyName,
  canEdit,
  isUploading,
  isRemoving,
  onUpload,
  onRemove,
}: Props) {
  const t = useTranslations("company.info");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);

  const isPending = isUploading || isRemoving;
  const hasLogo = !!logoUrl;
  const initials = getInitials(companyName) || "N";

  const validateFile = (file: File) => {
    setLogoError(null);
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setLogoError(t("logo.errors.fileType"));
      return false;
    }
    if (file.size > MAX_FILE_SIZE) {
      setLogoError(t("logo.errors.fileSize"));
      return false;
    }
    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) onUpload(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <Card className="p-5 sm:p-6">
      <h3 className="mb-4 text-title-sm font-semibold text-content-dark">
        {t("sections.logo")}
      </h3>
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div
          onDragOver={canEdit ? handleDragOver : undefined}
          onDragLeave={canEdit ? handleDragLeave : undefined}
          onDrop={canEdit ? handleDrop : undefined}
          onClick={() => canEdit && !isPending && fileInputRef.current?.click()}
          className={cn(
            "relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition-colors",
            dragOver
              ? "border-primary-500 bg-primary-50"
              : hasLogo
                ? "border-border bg-surface-muted"
                : "border-border-strong bg-surface-muted/50",
            canEdit ? "cursor-pointer" : "cursor-default",
          )}
        >
          {isPending ? (
            <div className="flex flex-col items-center gap-1">
              <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
              <span className="text-[10px] text-content-muted">
                {isUploading ? t("logo.uploading") : t("logo.removing")}
              </span>
            </div>
          ) : hasLogo ? (
            <>
              <Image
                src={logoUrl}
                alt="Company logo"
                width={96}
                height={96}
                className="h-full w-full object-contain"
              />
              {canEdit && (
                <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-secondary/60 opacity-0 transition-opacity hover:opacity-100">
                  <span className="text-xs font-medium text-white">{t("logo.changeOverlay")}</span>
                </div>
              )}
            </>
          ) : (
            <span className="select-none text-2xl font-bold text-content-subtle">{initials}</span>
          )}
          {dragOver && (
            <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-primary-50/90">
              <span className="text-sm font-medium text-primary-700">{t("logo.dropHere")}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!canEdit || isPending}
              onClick={() => fileInputRef.current?.click()}
            >
              {hasLogo ? t("logo.change") : t("logo.upload")}
            </Button>
            {hasLogo && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!canEdit || isRemoving}
                onClick={onRemove}
                className="hover:border-error-300 hover:bg-error-50 hover:text-error-700"
              >
                {t("logo.remove")}
              </Button>
            )}
          </div>
          {canEdit && (
            <p className="text-xs text-content-muted">{t("logo.acceptedFormats")}</p>
          )}
          {logoError && <p className="text-xs font-medium text-error-600">{logoError}</p>}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          className="hidden"
          onChange={handleInputChange}
        />
      </div>
    </Card>
  );
}
