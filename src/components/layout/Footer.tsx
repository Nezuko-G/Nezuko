import { useTranslations } from "next-intl";
import Link from "next/link";
import { Twitter, Linkedin, Facebook } from "lucide-react";
import { Container } from "@/components/marketing/section";

export default function Footer() {
  const t = useTranslations("common.footer");

  const socials = [
    { icon: Twitter, label: "Twitter" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Facebook, label: "Facebook" },
  ];

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-secondary px-4 pb-8 pt-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/4 h-64 w-64 rounded-full bg-primary-500/10 blur-[120px]"
      />

      <Container size="lg" className="relative">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col items-start lg:col-span-2">
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-1.5 text-2xl font-extrabold tracking-tight text-white"
            >
              NEZUKO
              <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
            </Link>
            <p className="mb-8 max-w-sm text-sm leading-relaxed text-white/50">
              {t("desc")}
            </p>

            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all hover:border-primary-400/40 hover:bg-primary-400 hover:text-secondary"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <h4 className="mb-1 text-sm font-bold text-white">
              {t("sections.product")}
            </h4>
            <Link href="/blogs" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.blogs")}
            </Link>
            <Link href="/services" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.services")}
            </Link>
            <Link href="/pricing" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.pricing")}
            </Link>
          </div>

          <div className="flex flex-col gap-3.5">
            <h4 className="mb-1 text-sm font-bold text-white">
              {t("sections.company")}
            </h4>
            <Link href="#" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.about")}
            </Link>
            <Link href="#" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.careers")}
            </Link>
            <Link href="#" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.contact")}
            </Link>
          </div>

          <div className="flex flex-col gap-3.5">
            <h4 className="mb-1 text-sm font-bold text-white">
              {t("sections.legal")}
            </h4>
            <Link href="#" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.privacy")}
            </Link>
            <Link href="#" className="text-sm text-white/50 transition-colors hover:text-primary-300">
              {t("links.terms")}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/40">{t("rights")}</p>
        </div>
      </Container>
    </footer>
  );
}
