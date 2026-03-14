"use client";

import { useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Globe } from "lucide-react";
import Image from "next/image";

type Locale = "uk" | "en";

const locales: Locale[] = ["uk", "en"];
const labels: Record<Locale, string> = {
  uk: "UA",
  en: "EN",
};

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pathname = usePathname();
  const { locale } = useParams() as { locale: Locale };

  const ITEM_H = 36;

  const toggle = () => setOpen((prev) => !prev);

  return (
    <div className="relative z-92">
      <button
        onClick={toggle}
        className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#ffffff0a] hover:cursor-pointer transition duration-150 text-[#d6c4b2]"
      >
        <Globe size={18} />
        <span className="uppercase text-sm font-medium">{labels[locale]}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-28 border border-[#2a2a2a] rounded-xl shadow-2xl overflow-hidden bg-[#0c0c0c] text-[#d6c4b2]"
          >
            {/* 📷 Фоновая текстура */}
            <Image
              src="/image/navbar/grunge.jpg"
              alt=""
              fill
              priority
              className="object-cover z-[1] pointer-events-none opacity-5"
            />

            {/* 🧊 Алюминиевые уголки */}
            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="absolute top-0 left-0 w-2 h-2 rounded-tl-xl bg-gradient-to-br from-[#ddd] to-transparent opacity-90" />
              <div className="absolute top-0 right-0 w-2 h-2 rounded-tr-xl bg-gradient-to-bl from-[#ddd] to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 w-2 h-2 rounded-bl-xl bg-gradient-to-tr from-[#ddd] to-transparent opacity-90" />
              <div className="absolute bottom-0 right-0 w-2 h-2 rounded-br-xl bg-gradient-to-tl from-[#ddd] to-transparent opacity-90" />
            </div>

            {/* 🚀 Ездящий фон-блок */}
            {hoveredIndex !== null && (
              <motion.div
                key="highlight"
                initial={{ opacity: 0, y: hoveredIndex * ITEM_H }}
                animate={{ opacity: 1, y: hoveredIndex * ITEM_H }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute left-0 right-0 h-[36px] bg-[#6faa4f]/10 backdrop-blur-sm z-0"
              />
            )}

            {/* 🌐 Языковые ссылки */}
            <div className="relative z-20">
              {locales.map((lng, i) => {
                const newPath = pathname.replace(`/${locale}`, `/${lng}`);
                const isActive = lng === locale;

                return (
                  <div
                    key={lng}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="relative z-10 h-[36px] flex items-center"
                  >
                    <Link
                      href={newPath}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between w-full px-4 text-sm transition-all duration-200 ${
                        isActive
                          ? "text-[#f5f5f5] font-semibold"
                          : "text-[#999] hover:text-[#6faa4f]"
                      }`}
                    >
                      <span>{labels[lng]}</span>
                      {isActive && <span className="text-xs text-[#6faa4f]">●</span>}
                    </Link>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
