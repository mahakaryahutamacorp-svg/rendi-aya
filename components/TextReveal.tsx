"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  /**
   * Delay before first character animates (seconds).
   */
  delay?: number;
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const characters = Array.from(text);

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      aria-label={text}
      role="text"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.018,
            delayChildren: delay,
          },
        },
      }}
    >
      {characters.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className={char === " " ? "inline-block w-[0.22em]" : "inline-block"}
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 170,
                damping: 22,
                mass: 0.55,
              },
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

