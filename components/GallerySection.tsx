"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { useMemo, useRef } from "react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  tall?: boolean;
}

const images: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=900&q=80",
    alt: "Tumpukan brosur percetakan berkualitas tinggi",
    caption: "Editorial & collateral",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80",
    alt: "Kartu nama dan materi branding",
    caption: "Identity systems",
  },
  {
    src: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=900&q=80",
    alt: "Kemasan produk premium",
    caption: "Packaging craft",
  },
  {
    src: "https://images.unsplash.com/photo-1586953208278-256c6d155fa2?w=900&q=80",
    alt: "Mesin cetak dan warna",
    caption: "Color discipline",
  },
  {
    src: "https://images.unsplash.com/photo-1513475382583-d06e58bcb0e0?w=900&q=80",
    alt: "Detail kertas dan tekstur",
    caption: "Substrate library",
  },
];

function GalleryCard({ image, index }: { image: GalleryImage; index: number }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  const x = useSpring(mx, { stiffness: 180, damping: 20, mass: 0.55 });
  const y = useSpring(my, { stiffness: 180, damping: 20, mass: 0.55 });
  const rotX = useSpring(rx, { stiffness: 160, damping: 22, mass: 0.6 });
  const rotY = useSpring(ry, { stiffness: 160, damping: 22, mass: 0.6 });

  const transition = useMemo(
    () => ({
      type: "spring" as const,
      stiffness: 110,
      damping: 18,
      mass: 0.6,
      delay: reduceMotion ? 0 : index * 0.03,
    }),
    [index, reduceMotion],
  );

  return (
    <motion.article
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={transition}
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
        const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
        mx.set(dx * 10);
        my.set(dy * 10);
        rx.set(-dy * 6);
        ry.set(dx * 8);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
        rx.set(0);
        ry.set(0);
      }}
      style={{
        transformStyle: "preserve-3d",
        x: reduceMotion ? 0 : x,
        y: reduceMotion ? 0 : y,
        rotateX: reduceMotion ? 0 : rotX,
        rotateY: reduceMotion ? 0 : rotY,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(229,255,68,0.16),transparent_55%)]" />
      </div>

      <div className={`relative w-full ${image.tall ? "aspect-[3/4]" : "aspect-[4/3]"} [transform:translateZ(14px)]`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 [transform:translateZ(20px)]">
        <p className="font-body text-[11px] font-medium uppercase tracking-[0.28em] text-neutral-400">
          {image.caption}
        </p>
        <span className="font-body text-[11px] font-medium uppercase tracking-[0.28em] text-[#E5FF44]/80 opacity-0 transition-opacity group-hover:opacity-100">
          View
        </span>
      </div>
    </motion.article>
  );
}

export function GallerySection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ type: "spring", stiffness: 110, damping: 18, mass: 0.6 }}
          className="mb-12 max-w-2xl space-y-4"
        >
          <p className="font-body text-xs font-medium uppercase tracking-[0.28em] text-[#E5FF44]">
            Gallery
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-luxe text-3xl font-normal leading-[0.98] text-white sm:text-4xl md:text-5xl"
          >
            Visual yang terasa hidup — bukan sekadar foto statis.
          </h2>
          <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
            Gerakkan kursor/touch untuk depth. Fokus pada tekstur: kertas, kilau,
            dan kontur finishing.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {images.map((img, index) => (
            <GalleryCard key={img.src} image={img} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
