// components/navbar/desktopmenu/Overlay.tsx
"use client";

import { motion } from "framer-motion";
import { createPortal } from "react-dom";

export default function Overlay() {
  if (typeof window === "undefined") return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.5 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 bg-black z-[80] pointer-events-none"
    />,
    document.body
  );
}
