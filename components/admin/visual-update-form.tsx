"use client";

import { useActionState, useMemo } from "react";
import { generateVisualAction } from "@/app/admin/visual/actions";
import { VISUAL_SUBJECT_PRESETS } from "@/lib/ai/visual-prompt";

export function VisualUpdateForm() {
  const [state, action, pending] = useActionState(generateVisualAction, null);

  const presets = useMemo(() => VISUAL_SUBJECT_PRESETS, []);

  return (
    <form action={action} className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-300/80">
              Admin Secret
            </span>
            <input
              name="adminSecret"
              type="password"
              required
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-neutral-500 focus:border-[#E5FF44]/40"
              placeholder="Masukkan ADMIN_SECRET"
              autoComplete="current-password"
            />
          </label>

          <label className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-300/80">
              Subject (Keyword)
            </span>
            <input
              name="subject"
              type="text"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-neutral-500 focus:border-[#E5FF44]/40"
              placeholder='Contoh: "Agrikultur Digital"'
            />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.key}
              type="button"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-neutral-200/80 hover:border-[#E5FF44]/30"
              onClick={() => {
                const input = document.querySelector<HTMLInputElement>('input[name="subject"]');
                if (!input) return;
                input.value = p.subject;
                input.focus();
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center rounded-xl bg-[#E5FF44] px-5 py-3 text-sm font-semibold text-black transition-opacity disabled:opacity-60"
          >
            {pending ? "Generating..." : "Update Visual"}
          </button>

          {state?.message ? (
            <p
              className={[
                "text-sm",
                state.ok ? "text-[#E5FF44]" : "text-red-300",
              ].join(" ")}
            >
              {state.message}
            </p>
          ) : null}
        </div>
      </div>

      {state?.prompt ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400">
            Generated Prompt (preview)
          </p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-neutral-200/85">
            {state.prompt}
          </p>
        </div>
      ) : null}

      {state?.publicPath ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400">
            Current Hero Asset
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={state.publicPath}
              alt=""
              className="h-auto w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-neutral-400">{state.publicPath}</p>
        </div>
      ) : null}
    </form>
  );
}

