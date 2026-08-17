"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

/** Lightweight full-page loader for route transitions */
export default function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-deck/85 backdrop-blur-xl"
    >
      {/* Top progress bar */}
      <div className="absolute left-0 right-0 top-0 h-[2px] overflow-hidden bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-accent-violet via-cyan-400 to-accent-violet"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: "40%" }}
        />
      </div>

      <div className="relative flex h-28 w-28 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-white/15"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-2 border-transparent"
          style={{
            background:
              "linear-gradient(#08090D,#08090D) padding-box, conic-gradient(from 0deg, transparent, #a78bfa, #22d3ee, transparent) border-box",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5"
          animate={{
            boxShadow: [
              "0 0 16px rgba(167,139,250,0.25)",
              "0 0 28px rgba(34,211,238,0.35)",
              "0 0 16px rgba(167,139,250,0.25)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Shield className="h-7 w-7 text-accent-violet" />
        </motion.div>
      </div>

      <motion.p
        className="mt-8 font-display text-sm font-medium text-white/60"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {label}
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          ...
        </motion.span>
      </motion.p>
    </motion.div>
  );
}
