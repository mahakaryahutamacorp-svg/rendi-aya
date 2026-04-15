"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { TextReveal } from "@/components/TextReveal";

export interface HeroProps {
  heroImageSrc: string;
}

export function Hero({ heroImageSrc }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const maskOpacity = useTransform(scrollYProgress, [0.04, 0.42], [0, 1]);
  const maskY = useTransform(scrollYProgress, [0, 1], [18, -28]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const bgX = useSpring(px, { stiffness: 120, damping: 18, mass: 0.55 });
  const bgY = useSpring(py, { stiffness: 120, damping: 18, mass: 0.55 });

  useEffect(() => {
    if (reduceMotion) return;
    const el = sectionRef.current;
    if (!el) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const rx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
      const ry = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
      px.set(rx * 16);
      py.set(ry * 14);
    };

    const onPointerLeave = () => {
      px.set(0);
      py.set(0);
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [px, py, reduceMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden px-5 pb-32 pt-14 sm:px-8 sm:pb-36 sm:pt-20"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroImageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <motion.div
          aria-hidden
          className="absolute inset-0"
          style={{
            x: reduceMotion ? 0 : bgX,
            y: reduceMotion ? 0 : bgY,
            scale: 1.04,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(229,255,68,0.14),transparent_45%),radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.06),transparent_55%)]" />
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.6 }}
            className="font-body text-xs font-medium uppercase tracking-[0.28em] text-[#E5FF44] sm:text-sm"
          >
            Asia Jaya Finishing &amp; Printing
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.6 }}
            className="font-display text-luxe mt-6 text-[clamp(2.65rem,9vw,5.4rem)] font-normal leading-[0.95] text-white"
          >
            <TextReveal text="Premium Printing." delay={0.02} />
            <br />
            <span className="text-white/90">
              <TextReveal text="Masterful Finishing." delay={0.28} />
            </span>
          </motion.h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 110,
              damping: 18,
              mass: 0.6,
              delay: reduceMotion ? 0 : 0.06,
            }}
            className="mt-10 space-y-6"
          >
            <p className="max-w-xl text-base leading-relaxed text-neutral-300/85 sm:text-lg">
              Studio finishing untuk brand yang mengejar detail: proof cepat,
              disiplin warna, dan tactile moments yang terasa mahal.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-neutral-200/80">
                Offset · Digital
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-neutral-200/80">
                UV · Foil · Emboss
              </span>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <motion.div
            aria-hidden
            className="select-none"
            style={{
              opacity: reduceMotion ? 1 : maskOpacity,
              y: reduceMotion ? 0 : maskY,
            }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(229,255,68,0.12),transparent_48%)]" />

              <p className="font-body text-[11px] font-medium uppercase tracking-[0.28em] text-neutral-400">
                Scroll mask
              </p>
              <div className="mt-3 space-y-2">
                <motion.p
                  className="font-display text-mask-image text-luxe text-[clamp(2.4rem,8vw,4.2rem)] leading-[0.9]"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80)",
                    backgroundSize: "cover",
                    backgroundPosition: "50% 50%",
                  }}
                >
                  PRESI.
                  <br />
                  SENI.
                </motion.p>
                <p className="text-sm leading-relaxed text-neutral-400">
                  Tipografi jadi jendela—tekstur visual muncul saat kamu scroll.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

