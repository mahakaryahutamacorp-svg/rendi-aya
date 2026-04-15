import { VisualUpdateForm } from "@/components/admin/visual-update-form";

export default function AdminVisualPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
      <header className="space-y-2">
        <p className="font-body text-xs font-medium uppercase tracking-[0.28em] text-[#E5FF44]">
          Admin
        </p>
        <h1 className="font-display text-3xl text-white sm:text-4xl">Update Visual</h1>
        <p className="text-sm leading-relaxed text-neutral-300/85">
          Generate hero visual baru dengan style tetap konsisten (dark/gold/lux).
        </p>
      </header>

      <section className="mt-8">
        <VisualUpdateForm />
      </section>
    </main>
  );
}

