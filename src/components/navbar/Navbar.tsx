"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import MobileMenu from "./mobilemenu/MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import DesktopMenuItem from "./desktopmenu/DesktopMenuItem";
import { getLocalizedMenu } from "@/components/navbar/data/menuData";
import type { MenuSection } from "@/components/navbar/data/menuData";
import Image from "next/image";

export default function Navbar() {
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const p = useTranslations("Navbar.productsList");

  const menu = getLocalizedMenu(t, p);

  const getFirstHref = (section?: MenuSection) =>
    section?.groups[0]?.items[0]?.href ?? "/";

  return (
    <nav className="fixed top-0 left-0 right-0 z-[90] border-b border-[#2a2a2a] text-[#d6c4b2] bg-[#0c0c0c] backdrop-blur-md">
      {/* 📷 Фоновая текстура */}
      <Image
        src="/image/navbar/grunge-nav.jpg"
        alt=""
        fill
        priority
        className="absolute inset-0 object-cover z-[-2] pointer-events-none"
      />

      {/* 🔲 Затемнение */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-b from-[#0c0c0c]/95 to-[#0c0c0c]/92 pointer-events-none" />
      <div className="absolute inset-0 z-[-1] bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay pointer-events-none" />

      {/* 🧭 Контент */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Логотип */}
        <Link
          href={`/${locale}`}
          className="text-xl font-bold tracking-widest uppercase text-[#f5f5f5] hover:text-[#6faa4f] transition-colors"
        >
          {t("beerCompany")}
        </Link>

        {/* Мобильное меню */}
        <div className="md:hidden">
          <MobileMenu locale={locale} />
        </div>

        {/* Десктопное меню */}
        <div className="hidden md:flex items-center gap-6">
          {menu.map((section) =>
            section.type === "group" ? (
              <DesktopMenuItem
                key={section.key}
                section={section}
                locale={locale}
              />
            ) : (
              <Link
                key={section.key}
                href={`/${locale}${getFirstHref(section)}`}
                className="text-sm uppercase tracking-wide font-medium text-[#d6c4b2] hover:text-[#6faa4f] transition-colors"
              >
                {section.title}
              </Link>
            )
          )}

          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
}
