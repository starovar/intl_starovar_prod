"use client";

import { useTranslations } from "next-intl";
import { Truck, ShieldCheck, MapPin } from "lucide-react";

export default function DeliverySection() {
  const t = useTranslations("Delivery");

  return (
    <section className="bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] text-center relative">
      {/* Фоновая текстура */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Заголовок */}
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest text-[#6faa4f] mb-8">
  {t("title")}
</h2>


        {/* Основной текст */}
        <p className="text-base md:text-lg text-[#b0a89c] leading-relaxed mb-10 font-light">
          {t("description")}
        </p>

        {/* Визуальные акценты */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-[#d6c4b2] text-sm">
          <div className="flex items-center gap-3 group">
            <Truck size={20} className="text-[#6faa4f] group-hover:scale-105 transition-transform" />
            <span className="group-hover:text-[#6faa4f] transition-colors">{t("point_delivery")}</span>
          </div>
          <div className="flex items-center gap-3 group">
            <ShieldCheck size={20} className="text-[#6faa4f] group-hover:scale-105 transition-transform" />
            <span className="group-hover:text-[#6faa4f] transition-colors">{t("point_support")}</span>
          </div>
          <div className="flex items-center gap-3 group">
            <MapPin size={20} className="text-[#6faa4f] group-hover:scale-105 transition-transform" />
            <span className="group-hover:text-[#6faa4f] transition-colors">{t("point_coverage")}</span>
          </div>
        </div>

        {/* Плашка */}
        <div className="mt-12">
          <span className="inline-block bg-[#6faa4f]/10 text-[#6faa4f] px-5 py-2 rounded-full uppercase tracking-wide text-xs shadow-inner border border-[#6faa4f]/30">
  {t("badge")}
</span>

        </div>
      </div>
    </section>
  );
}
