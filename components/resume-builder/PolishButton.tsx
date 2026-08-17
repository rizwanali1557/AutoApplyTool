"use client";

import { motion } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";

interface PolishButtonProps {
  onClick: () => void;
  loading?: boolean;
  label?: string;
  size?: "sm" | "md";
  className?: string;
}

export default function PolishButton({
  onClick,
  loading = false,
  label = "Polish with AI",
  size = "sm",
  className = "",
}: PolishButtonProps) {
  const isSm = size === "sm";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={loading}
      whileHover={loading ? {} : { scale: 1.03 }}
      whileTap={loading ? {} : { scale: 0.97 }}
      className={`
        inline-flex items-center gap-1.5 rounded-lg border border-accent-violet/30
        bg-gradient-to-r from-accent-violet/15 to-cyan-400/15 font-medium
        transition-all disabled:cursor-not-allowed disabled:opacity-60
        ${isSm ? "px-2.5 py-1 text-[11px]" : "px-4 py-2 text-sm"}
        ${className}
      `}
    >
      {loading ? (
        <Loader2 className="h-3 w-3 animate-spin text-accent-violet" />
      ) : (
        <motion.span
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <Sparkles className="h-3 w-3 text-accent-violet" />
        </motion.span>
      )}
      <span className="bg-gradient-to-r from-accent-violet to-cyan-400 bg-clip-text text-transparent">
        {loading ? "Polishing..." : label}
      </span>
    </motion.button>
  );
}
