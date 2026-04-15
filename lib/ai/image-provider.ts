import crypto from "node:crypto";

export interface GenerateImageInput {
  prompt: string;
}

export interface GenerateImageOutput {
  bytes: Uint8Array;
  mimeType: "image/png" | "image/jpeg" | "image/webp" | "image/svg+xml";
  fileExtension: "png" | "jpg" | "webp" | "svg";
}

export interface ImageProvider {
  generateImage(input: GenerateImageInput): Promise<GenerateImageOutput>;
}

function hexFromPrompt(prompt: string): string {
  return crypto.createHash("sha256").update(prompt).digest("hex").slice(0, 10);
}

class MockImageProvider implements ImageProvider {
  async generateImage(input: GenerateImageInput): Promise<GenerateImageOutput> {
    const accent = "#E5FF44";
    const bg = "#121212";
    const seed = hexFromPrompt(input.prompt);

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <radialGradient id="g" cx="20%" cy="15%" r="70%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.18"/>
      <stop offset="55%" stop-color="${accent}" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
    </radialGradient>
    <linearGradient id="l" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="#000000"/>
    </linearGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect width="1920" height="1080" fill="url(#l)"/>
  <rect width="1920" height="1080" fill="url(#g)"/>

  <!-- abstract circuitry -->
  <g fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2" filter="url(#softGlow)">
    <path d="M120 860 C 420 760, 520 560, 740 540 S 1240 620, 1420 410 S 1700 220, 1840 260" />
    <path d="M80 260 C 340 300, 520 220, 760 280 S 1120 480, 1300 380 S 1620 240, 1880 330" />
    <path d="M280 1020 C 520 900, 620 760, 900 740 S 1320 820, 1540 660 S 1780 520, 1920 560" />
  </g>

  <!-- nodes -->
  <g>
    <circle cx="740" cy="540" r="6" fill="${accent}" fill-opacity="0.85"/>
    <circle cx="1300" cy="380" r="6" fill="${accent}" fill-opacity="0.7"/>
    <circle cx="900" cy="740" r="6" fill="${accent}" fill-opacity="0.78"/>
    <circle cx="1420" cy="410" r="6" fill="${accent}" fill-opacity="0.62"/>
  </g>

  <!-- subtle tag for debug (no visible text) -->
  <metadata>mock-seed:${seed}</metadata>
</svg>`;

    return {
      bytes: new TextEncoder().encode(svg),
      mimeType: "image/svg+xml",
      fileExtension: "svg",
    };
  }
}

class OpenAIImageProvider implements ImageProvider {
  async generateImage(input: GenerateImageInput): Promise<GenerateImageOutput> {
    const apiKey = process.env.OPENAI_API_KEY ?? "";
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set.");
    }

    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_IMAGE_MODEL ?? "gpt-image-1",
        prompt: input.prompt,
        size: process.env.OPENAI_IMAGE_SIZE ?? "1792x1024",
        response_format: "b64_json",
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`OpenAI image generation failed: ${res.status} ${text}`);
    }

    const json = (await res.json()) as {
      data?: Array<{ b64_json?: string }>;
    };

    const b64 = json.data?.[0]?.b64_json;
    if (!b64) {
      throw new Error("OpenAI response missing image payload.");
    }

    const buf = Buffer.from(b64, "base64");
    return {
      bytes: new Uint8Array(buf),
      mimeType: "image/png",
      fileExtension: "png",
    };
  }
}

export function getImageProvider(): ImageProvider {
  const provider = (process.env.IMAGE_PROVIDER ?? "mock").toLowerCase();
  if (provider === "openai") return new OpenAIImageProvider();
  return new MockImageProvider();
}

