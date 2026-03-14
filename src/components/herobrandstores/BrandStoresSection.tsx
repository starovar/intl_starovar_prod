"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";

const storeImages = [
  { src: "/image/store/beer-store-1.jpg", alt: "Store 1" },
  { src: "/image/store/beer-store-2.jpg", alt: "Store 2" },
  { src: "/image/store/beer-store-3.jpg", alt: "Store 3" },
];

export default function BrandStoresSection() {
  const t = useTranslations("Stores");

  return (
    <section className="bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] relative text-[#d6c4b2]">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />

      <div className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center uppercase tracking-widest text-[#6faa4f] mb-16">
          {t("title")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {storeImages.map((img, i) => (
            <div
              key={i}
              className="relative w-full h-[220px] rounded-xl overflow-hidden border border-[#1a1a1a] shadow-[inset_0_0_0.5px_rgba(255,255,255,0.05)] group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0c0c0c]/70" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/stores"
            className="group inline-flex items-center gap-3 px-6 py-3 border-2 border-[#2a2a2a] rounded-full bg-transparent hover:border-[#6faa4f] transition-all duration-200"
          >
            <span className="text-base uppercase tracking-wide text-[#d6c4b2] group-hover:text-[#6faa4f] transition-colors">
              {t("cta")}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
