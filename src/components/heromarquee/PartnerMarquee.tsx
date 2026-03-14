"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

const brands = [
  { name: "Микулинецький Бровар", image: "/image/partners/mikulin-brovar.png" },
  { name: "Уманьпиво", image: "/image/partners/umanpivo.jpg" },
  { name: "Полтавпиво", image: "/image/partners/poltavpivo.png" },
  { name: "Бердичівський пивоварний завод", image: "/image/partners/berdichivske.png" },
  { name: "Опілля", image: "/image/partners/opillia.png" },
  { name: "Нові Продукти Україна", image: "/image/partners/noviprodukti.png" },
  { name: "Роял Фрут Гарден", image: "/image/partners/royalfruitgarden.png" },
  { name: "Вінницька харчосмакова фабрика", image: "/image/partners/vhs.png" },
];

export default function BrandSection() {
  const t = useTranslations("Brands");

  return (
    <section className="bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] relative">
      {/* Фоновая текстура */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />

      <div className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center uppercase tracking-widest text-[#6faa4f] mb-16">
  {t("title")}
</h2>


        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 justify-items-center">
          {brands.map((brand, i) => (
            <div
              key={i}
              className="w-full max-w-[160px] aspect-square bg-[#111]/90 rounded-full flex flex-col items-center justify-center p-4 border border-[#1a1a1a] shadow-[inset_0_0_0.5px_rgba(255,255,255,0.05)] hover:shadow-[0_0_12px_#6faa4f55] hover:border-[#6faa4f] transition-all duration-200"
            >
              <div className="relative w-full h-[64px] mb-3">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-xs text-[#ccc] font-medium leading-tight text-center tracking-wide">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
