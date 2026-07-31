"use client";

import { cn } from "@/utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";

export function GlassCard({
  className,
  children,
  hover = true,
  ...props
}: HTMLMotionProps<"div"> & { hover?: boolean }) {
  return (
    <motion.div
      className={cn(
        "rounded-3xl border border-black/[0.06] bg-white/70 p-6 shadow-card backdrop-blur-xl transition-shadow duration-300",
        hover && "hover:shadow-glow",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
