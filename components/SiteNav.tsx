"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function SiteNav() {
  const { t } = useLanguage();
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={t("nav.homeLabel")}>
        <span className="brand-mark">M<span>K</span></span>
        <span className="brand-copy"><strong>MKC</strong><small>DIGITAL PROFILE</small></span>
      </Link>
      <nav className="main-nav" aria-label={t("nav.aria")}>
        <Link href="/#projets">{t("nav.projects")}</Link>
        <Link href="/#competences">{t("nav.stack")}</Link>
        <Link href="/#parcours">{t("nav.experience")}</Link>
        <Link href="/recruteur">{t("nav.recruiter")}</Link>
      </nav>
      <Link className="header-contact" href="/#contact">{t("nav.contact")} <ArrowUpRight size={14} /></Link>
    </header>
  );
}
