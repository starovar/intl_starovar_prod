"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { FaCog } from "react-icons/fa";

const faqs = [
  { key: "q1", question: "question_1", answer: "answer_1" },
  { key: "q2", question: "question_2", answer: "answer_2" },
  { key: "q3", question: "question_3", answer: "answer_3" },
];

export default function FaqSection() {
  const t = useTranslations("FAQ");
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <section className="bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] relative text-[#d6c4b2]">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center uppercase tracking-widest text-[#6faa4f] mb-12">
          {t("title")}
        </h2>

        <div className="flex flex-col gap-6">
          {faqs.map(({ key, question, answer }) => {
            const isOpen = openKey === key;
            return (
              <div
                key={key}
                className="relative border border-[#1a1a1a] rounded-xl bg-[#111]/90 backdrop-blur-sm overflow-hidden shadow-[inset_0_0_0.5px_rgba(255,255,255,0.05)]"
              >
                {/* 🧊 Алюминиевые уголки */}
                <div className="absolute inset-0 pointer-events-none z-10">
                  <div className="absolute top-0 left-0 w-2 h-2 rounded-tl-xl bg-gradient-to-br from-[#ddd] to-transparent opacity-90" />
                  <div className="absolute top-0 right-0 w-2 h-2 rounded-tr-xl bg-gradient-to-bl from-[#ddd] to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 w-2 h-2 rounded-bl-xl bg-gradient-to-tr from-[#ddd] to-transparent opacity-90" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 rounded-br-xl bg-gradient-to-tl from-[#ddd] to-transparent opacity-90" />
                </div>

                {/* 🔘 Заголовок */}
                <button
                  onClick={() => setOpenKey(isOpen ? null : key)}
                  className="relative z-20 w-full flex items-center justify-between px-5 py-4 text-[#d6c4b2] hover:text-[#6faa4f] transition-colors duration-200 font-medium uppercase tracking-wide"
                >
                  <span>{t(question)}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 120 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="text-[#888] group-hover:text-[#6faa4f]"
                  >
                    <FaCog size={18} />
                  </motion.span>
                </button>

                {/* 📄 Ответ */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                      variants={{
                        open: { opacity: 1, height: "auto" },
                        collapsed: { opacity: 0, height: 0 },
                      }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 pt-2 text-sm text-[#ccc] leading-relaxed">
                        {t(answer)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
