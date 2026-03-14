"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  Beer,
  Apple,
  BottleWine,
  Sparkles,
  CupSoda,
  Package,
} from "lucide-react";

const categories = [
  {
    labelKey: "beer",
    href: "/products/packaged/beer",
    icon: <Beer size={20} />,
    image: "/image/catalog/beer.jpg",
  },
  {
    labelKey: "cider",
    href: "/products/packaged/cider",
    icon: <Apple size={20} />,
    image: "/image/catalog/cider3.jpg",
  },
  {
    labelKey: "wine",
    href: "/products/packaged/wine",
    icon: <BottleWine size={20} />,
    image: "/image/catalog/wine2.jpg",
  },
  {
    labelKey: "energy",
    href: "/products/packaged/energy",
    icon: <Sparkles size={20} />,
    image: "/image/catalog/energy.jpg",
  },
  {
    labelKey: "shake",
    href: "/products/packaged/shake",
    icon: <CupSoda size={20} />,
    image: "/image/catalog/shake.jpg",
  },
  {
    labelKey: "distribution",
    href: "/distribution",
    icon: <Package size={20} />,
    image: "/image/catalog/equipment.jpg",
  },
];

export default function ProductCatalogSection() {
  const t = useTranslations("Catalog");

  return (
    <section className="relative text-[#d6c4b2] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] overflow-hidden z-10 bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c]">
      {/* 📷 Фоновая текстура */}
      <Image
        src="/image/navbar/grunge.jpg"
        alt="Background texture"
        fill
        priority
        className="absolute inset-0 object-cover z-[-2] pointer-events-none"
      />

      {/* 🔲 Затемнение поверх текстуры */}
      <div className="absolute inset-0 bg-[#0c0c0c]/95 z-[-1]" />

      <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center uppercase tracking-widest text-[#6faa4f]">
        {t("title")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className="group relative rounded-xl overflow-hidden border border-[#1a1a1a] hover:border-[#6faa4f] transition-all duration-200 shadow-[inset_0_0_0.5px_rgba(255,255,255,0.05)]"
          >
            <div className="relative w-full h-[180px] z-10">
              <Image
                src={cat.image}
                alt={t(cat.labelKey)}
                fill
                priority
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0c0c0c]/80 z-0" />
            </div>

            <div className="relative z-10 p-4 flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[#6faa4f] group-hover:text-[#c8a25f] transition-colors">
                {cat.icon}
                <span className="text-base font-semibold uppercase tracking-wide">
                  {t(cat.labelKey)}
                </span>
              </div>
              <span className="text-sm text-[#ccc] group-hover:text-[#f5f5f5] transition-colors leading-snug">
                {t(`${cat.labelKey}_desc`)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
