"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MessageSquareText,
  Settings,
} from "lucide-react";

const cities = [
  { name: "Київ", number: "+380123456789" },
  { name: "Тернопіль", number: "+380987654321" },
  { name: "Черкаси", number: "+380501112233" },
];

export default function ContactActions() {
  const [openKey, setOpenKey] = useState<"call" | "viber" | "whatsapp" | null>(null);

  const toggle = (key: typeof openKey) =>
    setOpenKey((prev) => (prev === key ? null : key));

  const cityButton =
    "flex flex-col items-center justify-center px-4 py-2 rounded-md bg-[#111] border border-[#1a1a1a] hover:border-[#6faa4f] hover:shadow-[0_0_6px_#6faa4f55] transition-all duration-200 text-center text-sm text-[#ccc] hover:text-[#6faa4f]";

  const blockBase =
    "relative border border-[#1a1a1a] rounded-xl bg-[#111]/90 backdrop-blur-sm overflow-hidden shadow-[inset_0_0_0.5px_rgba(255,255,255,0.05)]";

  const buttonBase =
    "relative z-20 w-full flex items-center justify-between px-5 py-4 text-[#d6c4b2] hover:text-[#6faa4f] transition-colors duration-200 font-medium uppercase tracking-wide";

  const variants = {
    open: { opacity: 1, height: "auto" },
    collapsed: { opacity: 0, height: 0 },
  };


  return (
    <div className="border-t border-[#2a2a2a] mt-6 pt-6 px-6 text-[#d6c4b2]">
      <h2 className="text-xs uppercase tracking-wide font-semibold mb-4 text-[#999] text-center">
        Контакти
      </h2>

      <div className="flex flex-col gap-1">
        {/* 📞 Дзвінок */}
        <div className={blockBase}>
          <button onClick={() => toggle("call")} className={buttonBase}>
            <span className="flex items-center gap-2">
              <Phone size={16} className="text-[#6faa4f]" />
              Дзвінок
            </span>
            <motion.span
              animate={{ rotate: openKey === "call" ? 120 : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-[#888] group-hover:text-[#6faa4f]"
            >
              <Settings size={18} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {openKey === "call" && (
              <motion.div
                key="call"
                initial="collapsed"
                animate="open"
                exit="collapsed"
                variants={variants}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-2 grid grid-cols-1 gap-2">
                  {cities.map((city) => (
                    <Link key={city.name} href={`tel:${city.number}`} className={cityButton}>
                      <span className="font-semibold">{city.name}</span>
                      <span>{city.number}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 💬 Viber */}
        <div className={blockBase}>
          <button onClick={() => toggle("viber")} className={buttonBase}>
            <span className="flex items-center gap-2">
              <MessageCircle size={16} className="text-[#6faa4f]" />
              Viber
            </span>
            <motion.span
              animate={{ rotate: openKey === "viber" ? 120 : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-[#888] group-hover:text-[#6faa4f]"
            >
              <Settings size={18} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {openKey === "viber" && (
              <motion.div
                key="viber"
                initial="collapsed"
                animate="open"
                exit="collapsed"
                variants={variants}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-2 grid grid-cols-1 gap-2">
                  {cities.map((city) => (
                    <Link
                      key={city.name}
                      href={`viber://chat?number=%2B${city.number.replace("+", "")}`}
                      className={cityButton}
                    >
                      <span className="font-semibold">{city.name}</span>
                      <span>{city.number}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 🟢 WhatsApp */}
        <div className={blockBase}>
          <button onClick={() => toggle("whatsapp")} className={buttonBase}>
            <span className="flex items-center gap-2">
              <MessageSquareText size={16} className="text-[#6faa4f]" />
              WhatsApp
            </span>
            <motion.span
              animate={{ rotate: openKey === "whatsapp" ? 120 : 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-[#888] group-hover:text-[#6faa4f]"
            >
              <Settings size={18} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {openKey === "whatsapp" && (
              <motion.div
                key="whatsapp"
                initial="collapsed"
                animate="open"
                exit="collapsed"
                variants={variants}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-2 grid grid-cols-1 gap-2">
                  {cities.map((city) => (
                    <Link
                      key={city.name}
                      href={`https://wa.me/${city.number.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cityButton}
                    >
                      <span className="font-semibold">{city.name}</span>
                      <span>{city.number}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
