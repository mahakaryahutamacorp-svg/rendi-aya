"use client";

import { motion, useReducedMotion } from "framer-motion";
import { gentleSpring } from "@/components/motion-config";
import { Reveal, RevealItem } from "@/components/Reveal";

interface Service {
  title: string;
  description: string;
  tag: string;
}

const services: Service[] = [
  {
    title: "Offset",
    description:
      "Volume besar, konsistensi warna, dan substrate premium untuk katalog, buku, dan materi korporat.",
    tag: "High-run",
  },
  {
    title: "Digital Printing",
    description:
      "Personalization, proof cepat, dan variasi data — ideal untuk kampanye, event, dan short-run premium.",
    tag: "On-demand",
  },
  {
    title: "Finishing",
    description:
      "Laminasi, die-cut, binding, foil, spot UV, emboss — detail yang membedakan cetakan biasa dan cetakan ikonik.",
    tag: "Craft",
  },
  {
    title: "Packaging",
    description:
      "Dus, sleeve, rigid box, dan struktur khusus dengan finishing yang tahan display dan pengiriman.",
    tag: "Brand-ready",
  },
];

export function ServiceCards() {
  const reduceMotion = useReducedMotion();
  const viewport = { once: true, margin: "-12% 0px -8% 0px" as const };

  return (
    <section
      id="services"
      className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl space-y-4">
          <RevealItem>
            <p className="font-body text-xs font-medium uppercase tracking-[0.28em] text-[#E5FF44]">
              What we run
            </p>
          </RevealItem>
          <RevealItem>
            <h2
              id="services-heading"
              className="font-display text-luxe text-3xl font-normal leading-[0.98] text-white sm:text-4xl md:text-5xl"
            >
              Layanan inti untuk brand yang tidak main-main.
            </h2>
          </RevealItem>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={reduceMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{
                ...gentleSpring,
                delay: reduceMotion ? 0 : index * 0.05,
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -4, transition: { type: "spring", stiffness: 400, damping: 25 } }
              }
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-transparent p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#E5FF44]/35"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#E5FF44]/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <p className="mb-3 inline-flex rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E5FF44]">
                {service.tag}
              </p>
              <h3 className="font-display text-luxe text-xl font-normal text-white sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
