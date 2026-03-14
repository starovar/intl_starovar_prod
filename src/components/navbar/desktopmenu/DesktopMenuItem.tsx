"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { MenuSection } from "@/components/navbar/data/menuData";
import DropdownPanel from "./DropdownPanel";
import clsx from "clsx";
import Overlay from "./Overlay";

interface Props {
  section: MenuSection;
  locale: string;
}

export default function DesktopMenuItem({ section, locale }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  const isGrouped = section.type === "group";
  const item = section.groups[0].items[0];

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Trigger */}
      <div className="relative z-[110]">
        {isGrouped ? (
          <button
            className={clsx(
              "flex items-center gap-1 text-sm uppercase tracking-wide font-medium px-2 py-1 rounded transition-colors duration-150",
              isHovered
                ? "bg-[#1a1a1f] text-[#6faa4f]"
                : "text-[#d6c4b2] hover:text-[#6faa4f]"
            )}
          >
            {section.title}
            <motion.div
              animate={{ y: isHovered ? 2 : 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="text-[#999] group-hover:text-[#6faa4f] transition-colors"
            >
              <ChevronDown size={16} />
            </motion.div>
          </button>
        ) : (
          <Link
            href={`/${locale}${item.href}`}
            className="flex items-center gap-2 text-sm uppercase tracking-wide font-medium text-[#d6c4b2] hover:text-[#6faa4f] transition-colors"
          >
            {item.icon()}
            <span>{item.label}</span>
          </Link>
        )}
      </div>

      {/* Невидимый мост между триггером и меню */}
      <div className="absolute left-1/2 translate-x-[-50%] top-full w-[160px] h-[24px] z-10 pointer-events-auto" />

      <AnimatePresence>
        {isHovered && (
          <>
            <Overlay />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-1/2 translate-x-[-50%] mt-2 z-[100]"
            >
              <DropdownPanel section={section} locale={locale} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
