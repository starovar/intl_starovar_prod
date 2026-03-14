"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { getLocalizedMenu } from "../data/menuData";
import DesktopMenuItem from "./DesktopMenuItem";

export default function DesktopMenu({ locale }: { locale: string }) {
  const t = useTranslations("Navbar");
  const p = useTranslations("Navbar.productsList");

  const menu = useMemo(() => getLocalizedMenu(t, p), [t, p]);

  return (
    <nav className="hidden md:flex gap-6 items-center">
      {menu.map((section) => (
        <DesktopMenuItem key={section.key} section={section} locale={locale} />
      ))}
    </nav>
  );
}
