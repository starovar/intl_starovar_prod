"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { sectionIcons } from "@/components/navbar/data/icons";
import type { SectionKey, MenuSection } from "@/components/navbar/data/menuData";

interface Props {
  locale: string;
  menu: MenuSection[];
  expanded: SectionKey | null;
  setExpanded: (v: SectionKey | null) => void;
  setOpen: (v: boolean) => void;
}

const quick = { duration: 0.18, ease: "easeOut" as const };

export default function MobileMenuList({
  locale,
  menu,
  expanded,
  setExpanded,
  setOpen,
}: Props) {
  return (
    <ul className="flex flex-col gap-4 p-6">
      {menu.map(({ key, title, type, groups }) => {
        const isExpanded = expanded === key;

        if (type === "single") {
          const item = groups[0].items[0];
          return (
            <li key={key}>
              <Link
                href={`/${locale}${item.href}`}
                className="flex items-center gap-4 px-2 py-2 rounded-md hover:bg-[#121216] transition"
                onClick={() => {
                  setOpen(false);
                  setExpanded(null);
                }}
              >
                {sectionIcons[key]?.()}
                <span className="text-base">{item.label}</span>
              </Link>
            </li>
          );
        }

        return (
          <li key={key}>
            <button
              onClick={() => setExpanded(expanded === key ? null : key)}

              className={`flex items-center justify-between w-full px-2 py-2 rounded-md transition-colors ${
                isExpanded ? "bg-[#1a1a1f]" : "hover:bg-[#121216]"
              }`}
              aria-expanded={isExpanded}
              aria-controls={`section-${key}`}
            >
              <div className="flex items-center gap-4">
                {sectionIcons[key]?.()}
                <span className="text-base">{title}</span>
              </div>
              <motion.span
                initial={false}
                animate={{ rotate: isExpanded ? 45 : -90 }}
                transition={quick}
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.ul
                  id={`section-${key}`}
                  key={`${key}-content`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pl-12 mt-2 flex flex-col gap-4"
                >
                  {groups.map((group) => (
                    <li key={group.title ?? `${key}-group`}>
                      {group.title && (
                        <span className="text-sm font-light text-[#ccc] mb-2 block">
                          {group.title}
                        </span>
                      )}
                      <ul className="flex flex-col gap-2">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={`/${locale}${item.href}`}
                              className="flex items-center gap-3 text-lg hover:text-[#cccccc] transition"
                              onClick={() => {
                                setOpen(false);
                                setExpanded(null);
                              }}
                            >
                              {item.icon?.()}
                              <span>{item.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
