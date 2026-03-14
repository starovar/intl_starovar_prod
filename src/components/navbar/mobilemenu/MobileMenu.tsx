"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Settings, X } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../LanguageSwitcher";
import SwipeIndicator from "../SwipeIndicator";
import MobileMenuList from "./MobileMenuList";
import { getLocalizedMenu } from "@/components/navbar/data/menuData";
import type { SectionKey } from "@/components/navbar/data/menuData";
import ContactActions from "../ContactActions";

export default function MobileMenu({ locale }: { locale: string }) {
  const t = useTranslations("Navbar");
  const p = useTranslations("Navbar.productsList");

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<SectionKey | null>(null);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let isTouching = false;

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      isTouching = startX > window.innerWidth - 24;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isTouching) return;
      const touch = e.touches[0];
      const deltaX = touch.clientX - startX;
      const deltaY = touch.clientY - startY;

      if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < -30) {
        setOpen(true);
        isTouching = false;
      }
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchmove", handleTouchMove);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  const menu = useMemo(() => getLocalizedMenu(t, p), [t, p]);
  const quick = { duration: 0.18, ease: "easeOut" as const };

  return (
    <>
      <div className="md:hidden flex items-center gap-4 z-[91]">
        <LanguageSwitcher />
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="w-8 h-8 relative flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu-panel"
        >
          <motion.span
            animate={{ rotate: open ? 120 : 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute"
          >
            <Settings size={22} strokeWidth={1.5} className="text-[#f5f5f5]" />
          </motion.span>
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.85 }}
            transition={quick}
            className="absolute"
          >
            <X size={24} strokeWidth={1.5} className="text-[#f5f5f5]" />
          </motion.div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="mobile-menu-panel"
            key="sheet"
            role="dialog"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragMomentum={false}
            onDragEnd={(_, info) => {
              const offsetX = info.offset.x;
              const velocityX = info.velocity.x;
              const shouldClose = offsetX > 120 || velocityX > 600;
              if (shouldClose) setOpen(false);
            }}
            className="fixed top-[64px] right-0 w-full h-[calc(100vh-64px)] min-h-[calc(100vh-64px)] z-50 touch-pan-y overflow-y-auto overscroll-contain backdrop-blur-xl bg-[rgba(11,11,15,0.94)] pb-32"
          >
            {/* 📷 Зернистая текстура */}
            <div className="absolute inset-0 z-[-1] bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay pointer-events-none" />

            <SwipeIndicator />
            <MobileMenuList
              locale={locale}
              menu={menu}
              expanded={expanded}
              setExpanded={setExpanded}
              setOpen={setOpen}
            />
            <ContactActions />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
