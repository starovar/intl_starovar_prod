"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import Logo from "../brand/Logo";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const t = useTranslations("Hero");

  return (
    <section className="relative w-full min-h-[680px] lg:min-h-[880px] py-24 px-6 md:px-12 xl:px-24 text-[#d6c4b2] overflow-hidden bg-[#0c0c0c]">
      {/* 📷 Фоновая текстура */}
      <Image
        src="/image/hero/beer-factory.jpg"
        alt={t("alt")}
        fill
        priority
        className="absolute inset-0 object-cover z-[0] pointer-events-none"
      />

      {/* 🔲 Затемнение */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050508]/20 to-[#050508]/96" />
      <div className="absolute inset-0 pointer-events-none z-[2] bg-[url('/image/hero/grad-blur.jpg')] opacity-30 mix-blend-darken" />

      {/* 🧊 Контент */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <Logo className="mx-auto mb-8 w-auto h-20" />

        <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-widest text-[#f5f5f5] uppercase">
          {t("title")}
        </h1>

        <p className="mt-6 text-lg md:text-xl text-[#b0a89c] font-light leading-relaxed">
          {t("subtitle")}
        </p>

        <Link
          href="/business"
          className="group mt-10 inline-flex items-center gap-3 px-6 py-3 border-2 border-[#2a2a2a] rounded-full bg-transparent hover:border-[#6faa4f] transition-all duration-200"
        >
          <span className="text-base uppercase tracking-wide text-[#d6c4b2] group-hover:text-[#6faa4f] transition-colors">
            {t("cta")}
          </span>
          <ArrowRight
            size={18}
            className="text-[#d6c4b2] group-hover:text-[#6faa4f] transition-colors"
          />
        </Link>
      </div>
    </section>
  );
}
