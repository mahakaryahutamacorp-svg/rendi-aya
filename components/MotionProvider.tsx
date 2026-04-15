"use client";

import { AnimatePresence, LayoutGroup, MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="app">
        <AnimatePresence mode="popLayout" initial={false}>
          <div key={pathname} className="min-h-dvh">
            {children}
          </div>
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}

