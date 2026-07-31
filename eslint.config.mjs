"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useEffect, useState } from "react";

export function CursorGlow() {
  const { x, y } = useMousePosition();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    const hide = () => setVisible(false);
    window.addEventListener("mousemove", show);
    document.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", show);
      document.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden transition-opacity duration-300 md:block"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="absolute h-[420px] w-[420px] rounded-full bg-grad-primary opacity-[0.07] blur-[90px] transition-transform duration-150 ease-out"
        style={{
          transform: `translate(${x - 210}px, ${y - 210}px)`,
        }}
      />
    </div>
  );
}
