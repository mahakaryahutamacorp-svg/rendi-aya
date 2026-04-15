"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { useMemo, useRef } from "react";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className, strength = 10 }: MagneticProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const transition = useMemo(
    () => ({
      type: "spring" as const,
      stiffness: 260,
      damping: 22,
      mass: 0.6,
    }),
    [],
  );

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ x: 0, y: 0 }}
      animate={{ x: 0, y: 0 }}
      transition={transition}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        const x = Math.max(-strength, Math.min(strength, relX / 6));
        const y = Math.max(-strength, Math.min(strength, relY / 6));
        // use motion values via animate prop for simplicity
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
      }}
      onPointerLeave={() => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty("--mx", "0px");
        el.style.setProperty("--my", "0px");
      }}
      style={{
        transform: "translate3d(var(--mx, 0px), var(--my, 0px), 0)",
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}

