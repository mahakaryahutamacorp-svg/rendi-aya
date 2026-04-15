import Link from "next/link";
import { getWhatsAppOrderUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-5 py-16 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-syne)] text-lg font-bold text-white">
            Asia Jaya Finishing &amp; Printing
          </p>
          <p className="mt-2 max-w-md text-sm text-neutral-500">
            Premium printing &amp; finishing — konsultasi teknis, proof, dan
            produksi dengan standar visual tinggi.
          </p>
        </div>
        <Link
          href={getWhatsAppOrderUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center justify-center rounded-full bg-[#E5FF44] px-6 py-3 text-sm font-semibold text-black transition-[transform,box-shadow] hover:shadow-[0_0_28px_rgba(229,255,68,0.3)] active:scale-[0.98]"
        >
          Order via WhatsApp
        </Link>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-center text-xs text-neutral-600">
        © {new Date().getFullYear()} Asia Jaya Finishing &amp; Printing. All
        rights reserved.
      </p>
    </footer>
  );
}
