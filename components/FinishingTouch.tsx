"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Reveal, RevealItem } from "@/components/Reveal";

interface Technique {
  name: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const techniques: Technique[] = [
  {
    name: "UV Spot",
    subtitle: "Gloss precision",
    description:
      "Bidang mengkilap selektif yang menonjolkan logo, pola, atau tipografi tanpa mengganggu matte area lain.",
    imageSrc:
      "https://images.unsplash.com/photo-1611532736597-de2d4265037d?w=900&q=80",
    imageAlt: "Detail cetakan dengan efek gloss selektif pada kertas",
  },
  {
    name: "Emboss",
    subtitle: "Dimensional depth",
    description:
      "Tekanan presisi membentuk relief taktil — memberi kedalaman visual dan sentuhan premium pada kartu nama atau kemasan.",
    imageSrc:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=900&q=80",
    imageAlt: "Tekstur kertas dan efek timbul pada kemasan",
  },
  {
    name: "Hot Print",
    subtitle: "Foil heat transfer",
    description:
      "Hot stamping foil metalik atau pigmen khusus untuk highlight mewah yang konsisten dan tajam di setiap sheet.",
    imageSrc:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=80",
    imageAlt: "Detail foil stamping pada materi cetak",
  },
];

export function FinishingTouch() {
  const reduceMotion = useReducedMotion();
  const viewport = { once: true, margin: "-10% 0px" as const };

  return (
    <section
      id="finishing"
      className="scroll-mt-8 border-t border-white/10 bg-neutral-950 px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="finishing-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl space-y-4">
          <RevealItem>
            <p className="font-body text-xs font-medium uppercase tracking-[0.28em] text-[#E5FF44]">
              Finishing touch
            </p>
          </RevealItem>
          <RevealItem>
            <h2
              id="finishing-heading"
              className="font-display text-luxe text-3xl font-normal leading-[0.98] text-white sm:text-4xl md:text-5xl"
            >
              Teknik khusus yang membuat cetakan terasa mahal.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="text-neutral-400 sm:text-lg">
              Mesin dan maklon finishing kami dirancang untuk hasil yang kris,
              rapi, dan repeatable — bukan sekadar “tambahan opsional”.
            </p>
          </RevealItem>
        </Reveal>

        <motion.ul
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={viewport}
          variants={
            reduceMotion
              ? undefined
              : {
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08, delayChildren: 0.03 },
                },
              }
          }
          className="flex flex-col gap-10 lg:gap-14"
        >
          {techniques.map((item, index) => (
            <motion.li
              key={item.name}
              variants={
                reduceMotion
                  ? undefined
                  : {
                    hidden: { opacity: 0, y: 28 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        type: "spring",
                        stiffness: 110,
                        damping: 18,
                        mass: 0.6,
                        delay: index * 0.02,
                      },
                    },
                  }
              }
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E5FF44]/90">
                  {item.subtitle}
                </p>
                <h3 className="font-display text-luxe text-2xl font-normal text-white sm:text-3xl">
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400 sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
