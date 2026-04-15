"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { getWhatsAppOrderUrl } from "@/lib/site";
import { gentleSpring } from "@/components/motion-config";
import { Magnetic } from "@/components/Magnetic";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

const items: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
];

export function FloatingBottomNav() {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0.2 } : gentleSpring;
  const [activeHref, setActiveHref] = useState<string>("#home");

  useEffect(() => {
    const ids = items.map((i) => i.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          );
        const top = visible[0];
        if (!top?.target) return;
        setActiveHref(`#${top.target.id}`);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-25% 0px -55% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={transition}
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2"
      aria-label="Navigasi utama"
    >
      <div
        className="pointer-events-auto flex w-full max-w-md items-center gap-1 rounded-full border border-white/10 bg-black/45 px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-black/35"
      >
        <div className="relative flex flex-1 items-center justify-around gap-0.5">
          {items.map((item) => (
            <Magnetic key={item.href} strength={8}>
              <Link
                href={item.href}
                aria-current={activeHref === item.href ? "page" : undefined}
                className="relative rounded-full px-2 py-2 text-center text-[10px] font-medium uppercase tracking-[0.1em] text-white/75 transition-colors hover:text-white sm:px-3 sm:text-xs sm:tracking-[0.12em]"
              >
                {activeHref === item.href ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={transition}
                    className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-inset ring-white/10"
                  />
                ) : null}
                <span className={activeHref === item.href ? "text-white" : ""}>
                  {item.label}
                </span>
              </Link>
            </Magnetic>
          ))}
        </div>
        <Magnetic strength={12}>
          <Link
            href={getWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap rounded-full bg-[#E5FF44] px-3 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wide text-black shadow-[0_0_24px_rgba(229,255,68,0.25)] transition-[transform,box-shadow] hover:shadow-[0_0_32px_rgba(229,255,68,0.35)] active:scale-[0.98] sm:px-4 sm:text-xs"
          >
            Order via WA
          </Link>
        </Magnetic>
      </div>
    </motion.nav>
  );
}
