"use server";

import { buildVisualPrompt } from "@/lib/ai/visual-prompt";
import { getImageProvider } from "@/lib/ai/image-provider";
import {
  getSecondsSinceLastGeneration,
  saveCurrentVisualAsset,
} from "@/lib/visual/visual-repository";

export interface GenerateVisualResult {
  ok: boolean;
  message: string;
  subject?: string;
  prompt?: string;
  publicPath?: string;
}

export async function generateVisualAction(
  _: GenerateVisualResult | null,
  formData: FormData
): Promise<GenerateVisualResult> {
  const adminSecret = String(formData.get("adminSecret") ?? "").trim();
  const configuredSecret = process.env.ADMIN_SECRET ?? "";
  if (configuredSecret.length === 0) {
    return {
      ok: false,
      message:
        "ADMIN_SECRET belum diset. Tambahkan env var ADMIN_SECRET untuk mengaktifkan admin generator.",
    };
  }
  if (adminSecret !== configuredSecret) {
    return { ok: false, message: "Admin secret salah." };
  }

  const rawSubject = String(formData.get("subject") ?? "");
  const { subject, prompt } = buildVisualPrompt({ subject: rawSubject });

  try {
    const secondsSince = await getSecondsSinceLastGeneration();
    const cooldownSeconds = Number(process.env.VISUAL_COOLDOWN_SECONDS ?? "10");
    if (
      Number.isFinite(cooldownSeconds) &&
      cooldownSeconds > 0 &&
      secondsSince !== null &&
      secondsSince < cooldownSeconds
    ) {
      return {
        ok: false,
        message: `Terlalu cepat. Coba lagi dalam ${Math.ceil(
          cooldownSeconds - secondsSince
        )} detik.`,
      };
    }

    const provider = getImageProvider();
    const generated = await provider.generateImage({ prompt });
    const record = await saveCurrentVisualAsset({
      bytes: generated.bytes,
      fileExtension: generated.fileExtension,
      mimeType: generated.mimeType,
      subject,
      prompt,
    });

    return {
      ok: true,
      message: "Visual berhasil di-update.",
      subject,
      prompt,
      publicPath: record.publicPath,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, message };
  }
}

