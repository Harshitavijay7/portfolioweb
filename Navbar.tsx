"use client";

import { cn } from "@/utils/cn";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { forwardRef, useState, type MouseEvent } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface ButtonBaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

function useRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y, size }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 650);
  };

  const rippleNodes = ripples.map((r) => (
    <span
      key={r.id}
      className="pointer-events-none absolute rounded-full bg-white/40 animate-[ripple_0.65s_ease-out]"
      style={{
        left: r.x,
        top: r.y,
        width: r.size,
        height: r.size,
      }}
    />
  ));

  return { addRipple, rippleNodes };
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-grad-primary text-white shadow-soft hover:shadow-glow border border-transparent",
  secondary:
    "bg-white text-ink border border-black/10 hover:border-indigo-300 hover:bg-indigo-50/60",
  ghost: "bg-transparent text-ink hover:bg-black/5 border border-transparent",
};

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonBaseProps & Omit<HTMLMotionProps<"button">, "children">
>(({ variant = "primary", className, children, onClick, ...props }, ref) => {
  const { addRipple, rippleNodes } = useRipple();
  return (
    <motion.button
      ref={ref}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={(e) => {
        addRipple(e);
        onClick?.(e);
      }}
      className={cn(
        "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
      {rippleNodes}
    </motion.button>
  );
});
Button.displayName = "Button";

export function LinkButton({
  href,
  variant = "primary",
  className,
  children,
  external,
}: ButtonBaseProps & { href: string; external?: boolean }) {
  const { addRipple, rippleNodes } = useRipple();
  const content = (
    <motion.span
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={addRipple}
      className={cn(
        "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300",
        variantStyles[variant],
        className
      )}
    >
      {children}
      {rippleNodes}
    </motion.span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link href={href}>{content}</Link>;
}
