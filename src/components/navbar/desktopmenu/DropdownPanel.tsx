"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { MenuSection } from "../data/menuData";

interface Props {
  section: MenuSection;
  locale: string;
}

export default function DropdownPanel({ section, locale }: Props) {
  const ITEM_H = 36;
  const GAP = 4;

  const [hoveredMap, setHoveredMap] = useState<Record<number, number | null>>({});
  const [initialHighlight, setInitialHighlight] = useState(true);

  const handleItemHover = (gIdx: number, i: number) => {
    setInitialHighlight(false);
    setHoveredMap((prev) => ({ ...prev, [gIdx]: i }));
  };

  const handleGroupLeave = (gIdx: number) =>
    setHoveredMap((prev) => ({ ...prev, [gIdx]: null }));

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute left-1/2 translate-x-[-50%] mt-3
                 border border-[#2a2a2a] rounded-xl shadow-2xl z-30
                 w-fit min-w-[480px] max-w-[calc(100vw-64px)] overflow-hidden
                 bg-[#0c0c0c] text-[#d6c4b2]"
    >
      {/* 📷 Фоновая текстура */}
      <Image
        src="/image/navbar/grunge.jpg"
        alt=""
        fill
        priority
        className="object-cover z-[-2] pointer-events-none"
      />

      {/* 🔲 Затемнение */}
      <div className="absolute inset-0 z-[-1] pointer-events-none bg-gradient-to-b from-[#0c0c0c]/95 to-[#0c0c0c]/92" />
      <div className="absolute inset-0 pointer-events-none z-[-1] bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />

      {/* 🧊 Алюминиевые уголки */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-0 left-0 w-2 h-2 rounded-tl-xl bg-gradient-to-br from-[#ddd] to-transparent opacity-90" />
        <div className="absolute top-0 right-0 w-2 h-2 rounded-tr-xl bg-gradient-to-bl from-[#ddd] to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 w-2 h-2 rounded-bl-xl bg-gradient-to-tr from-[#ddd] to-transparent opacity-90" />
        <div className="absolute bottom-0 right-0 w-2 h-2 rounded-br-xl bg-gradient-to-tl from-[#ddd] to-transparent opacity-90" />
      </div>

      {/* 📦 Контент */}
      <div className="relative z-20 px-4 py-5 flex gap-8 justify-center">
        {section.groups.map((group, gIdx) => {
          const hoveredIndex = hoveredMap[gIdx] ?? null;

          return (
            <div
              key={gIdx}
              className="min-w-[180px] max-w-[220px] flex-shrink-0 relative"
              onMouseLeave={() => handleGroupLeave(gIdx)}
            >
              {group.title && (
                <div className="text-xs uppercase text-[#999] mb-2 tracking-wide">
                  {group.title}
                </div>
              )}

              <ul className="relative flex flex-col gap-[4px]">
                {hoveredIndex !== null && (
                  <motion.div
                    key="highlight"
                    initial={
                      initialHighlight
                        ? { opacity: 0, y: hoveredIndex * (ITEM_H + GAP) }
                        : false
                    }
                    animate={{
                      opacity: 1,
                      y: hoveredIndex * (ITEM_H + GAP),
                    }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute left-0 right-0 h-[36px]
                               bg-[#6faa4f]/10 backdrop-blur-sm
                               border-l-4 rounded-sm border-[#6faa4f]
                               z-0"
                  />
                )}

                {group.items.map((item, index) => (
                  <li
                    key={item.href}
                    onMouseEnter={() => handleItemHover(gIdx, index)}
                    className="relative z-10 h-[36px] flex items-center"
                  >
                    <Link
                      href={`/${locale}${item.href}`}
                      className="group flex items-center gap-2 w-full px-3 py-2 rounded text-sm text-[#d6c4b2] transition-all duration-200 hover:text-[#6faa4f]"
                    >
                      <span className="text-[#999] group-hover:text-[#6faa4f] transition-colors">
                        {item.icon()}
                      </span>
                      <span className="uppercase tracking-wide">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
